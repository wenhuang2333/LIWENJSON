// M1 api — the public facade: `repair`, `parse` and `PartialParser`.
//
// The facade is the only place that turns engine state into user visible
// results, and the only place that owns the public result types.

///|
/// How complete a value is.
pub(all) enum Completeness {
  Empty
  Partial
  Complete
}

///|
/// Explicit `Eq` implementation for `Completeness`.
pub impl Eq for Completeness with fn equal(
  self : Completeness,
  other : Completeness,
) -> Bool {
  (self is Empty && other is Empty) ||
  (self is Partial && other is Partial) ||
  (self is Complete && other is Complete)
}

///|
/// Explicit `Eq` extension for `Completeness`.
pub extend Completeness with Eq::{not_equal, equal}

///|
/// One step of `Snapshot::open_path`.
pub(all) enum PathSegment {
  Key(String)
  Index(Int32)
}

///|
/// Explicit `Eq` implementation for `PathSegment`.
pub impl Eq for PathSegment with fn equal(
  self : PathSegment,
  other : PathSegment,
) -> Bool {
  match (self, other) {
    (Key(a), Key(b)) => a == b
    (Index(a), Index(b)) => a == b
    _ => false
  }
}

///|
/// Explicit `Eq` extension for `PathSegment`.
pub extend PathSegment with Eq::{not_equal, equal}

///|
/// Result of `repair`.
pub(all) struct RepairResult {
  text : String
  repairs : Array[Repair]
  completeness : Completeness
  repairs_truncated : Bool
  exactness : Exactness
  /// Whether any recorded repair admits a second reading (FR-27).
  ambiguous : Bool
}

///|
/// Result of `parse`.
pub(all) struct ParseResult {
  value : Json
  repairs : Array[Repair]
  completeness : Completeness
  repairs_truncated : Bool
  exactness : Exactness
  /// Whether any recorded repair admits a second reading (FR-27).
  ambiguous : Bool
}

///|
/// A non-destructive view of the value parsed so far.
pub(all) struct Snapshot {
  value : Json?
  completeness : Completeness
  open_path : Array[PathSegment]
  /// Exactness of everything consumed so far. A snapshot is a display channel,
  /// so this is informational; the execution channel is `finish`.
  exactness : Exactness
  /// Whether anything consumed so far was repaired ambiguously (FR-27).
  ambiguous : Bool
}

///|
/// Result of `PartialParser::finish`.
pub(all) struct FinalResult {
  text : String
  value : Json
  repairs : Array[Repair]
  completeness : Completeness
  repairs_truncated : Bool
  exactness : Exactness
  /// Whether any recorded repair admits a second reading (FR-27).
  ambiguous : Bool
}

///|
/// Operation of one `Delta` (FR-18). The names follow JSON Patch (RFC 6902)
/// where an equivalent exists; `AppendText` has no RFC 6902 counterpart.
pub(all) enum DeltaOp {
  /// The value at `path` was created or replaced; `value` is its content.
  Set
  /// `text` was appended to the string at `path`.
  AppendText
  /// The container at `path` is complete; `value` is its final content. A
  /// later `Set` on the same path is still legal: `duplicate_keys KeepLast`
  /// overwrites a member after its container was closed.
  Close
}

///|
/// One incremental change to the value built so far.
pub(all) struct Delta {
  /// JSON Pointer style path (RFC 6901): `Key` segments are object members,
  /// `Index` segments are array positions, the root is the empty path.
  path : Array[PathSegment]
  op : DeltaOp
  value : Json?
  text : String
  /// How much input had been consumed when this delta was produced, counted in
  /// UTF-16 code units — the same unit as `Position.offset`, so there is only
  /// one notion of position in the library.
  ///
  /// It is the offset of the code unit whose processing produced the delta,
  /// plus one; a delta produced at `finish` (a container the input never
  /// closed) reports the total length. The value is therefore independent of
  /// how the caller split the stream into chunks: feeding `"{\"a\":1}"` whole
  /// and one code unit at a time produces the same `at` for every delta.
  ///
  /// A caller that needs to know *when* it could have acted reads this instead
  /// of the number of code units it has fed so far, which is a different
  /// number and depends on the chunking.
  ///
  /// **`AppendText` is the exception, and it is a real one.** Text is flushed
  /// by `drain_deltas`, not while the string is scanned, because a long string
  /// otherwise costs one path computation per code unit (see `delta.mbt`). So
  /// for an `AppendText` delta `at` records where the parser stood when the
  /// caller drained — the *drain* point, not the text's position — and the
  /// count and timing of `AppendText` deltas depend on how the caller split the
  /// stream. `Set` and `Close` are produced while the triggering code unit is
  /// processed and are chunk-invariant. A caller building a timeline must use
  /// the structural deltas; reading `at` off `AppendText` and expecting it to
  /// be stable is a mistake this comment exists to prevent.
  at : Int32
}

///|
/// `DeltaOp` as a stable lowercase word, e.g. `append_text`.
pub fn DeltaOp::name(self : DeltaOp) -> String {
  match self {
    Set => "set"
    AppendText => "append_text"
    Close => "close"
  }
}

///|
/// Explicit `Eq` implementation for `DeltaOp`.
pub impl Eq for DeltaOp with fn equal(self : DeltaOp, other : DeltaOp) -> Bool {
  self.name() == other.name()
}

///|
/// Explicit `Eq` extension for `DeltaOp`.
pub extend DeltaOp with Eq::{not_equal, equal}

///|
/// Render a path as an RFC 6901 JSON Pointer, e.g. `/items/0/name`.
pub fn Delta::pointer(self : Delta) -> String {
  pointer_of_path(self.path)
}

///|
/// Render a segment list as an RFC 6901 JSON Pointer.
fn pointer_of_path(segs : Array[PathSegment]) -> String {
  let sb = StringBuilder()
  for seg in segs {
    sb.write_char('/')
    match seg {
      Key(k) =>
        sb.write_string(
          k.replace_all(old="~", new="~0").replace_all(old="/", new="~1"),
        )
      Index(i) => sb.write_string(i.to_string())
    }
  }
  sb.to_string()
}

///|
/// One delta as the log records it (FR-18).
///
/// This is the shape that does not pay for a path: a change is a few words in
/// the engine's log, and the path is an index into the log's arena until the
/// caller asks for it. Decode it with `PartialParser::delta_path` or
/// `PartialParser::delta_pointer`, which is where the arena lives. Everything
/// else — the operation, the moment, the value, the appended text — is exactly
/// what the equivalent `Delta` carries.
///
/// A view stays valid for as long as the parser it came from: the arena is
/// append-only, so a later drain cannot invalidate an earlier path.
pub(all) struct DeltaView {
  op : DeltaOp
  /// See `Delta::at`; the same number, produced the same way.
  at : Int32
  value : Json?
  text : String
  /// Arena index of this delta's path. Opaque: decode it through the parser.
  priv path_id : Int32
}

///|
/// Streaming partial parser. `feed` any number of chunks, then `finish`; the
/// one-shot functions are built on exactly this type.
pub struct PartialParser {
  priv engine : Engine
}

///|
/// Create a parser. Invalid options raise `E050`.
pub fn PartialParser::new(
  options? : Options,
) -> PartialParser raise LIWENJSONError {
  let opts = match options {
    Some(o) => o
    None => Options::default()
  }
  opts.validate()
  { engine: Engine::make(opts), }
}

///|
/// Feed one chunk. A chunk may split any token, including a surrogate pair.
pub fn PartialParser::feed(
  self : PartialParser,
  chunk : String,
) -> Unit raise LIWENJSONError {
  errdefer {
    self.engine.phase = PFailed
  }
  self.engine.feed_str(chunk)
}

///|
/// Feed raw UTF-8 bytes. Invalid or truncated UTF-8 raises `E040`.
pub fn PartialParser::feed_bytes(
  self : PartialParser,
  bytes : Bytes,
) -> Unit raise LIWENJSONError {
  errdefer {
    self.engine.phase = PFailed
  }
  self.engine.feed_bytes(bytes)
}

///|
/// Snapshot the value parsed so far. Never raises, never mutates the parser.
///
/// The returned value may share structure with the parser's cache, so it must
/// be treated as immutable; use `snapshot_copy` when the caller needs to
/// mutate it (FR-13).
pub fn PartialParser::snapshot(self : PartialParser) -> Snapshot {
  self.engine.snapshot()
}

///|
/// A deep copy of the snapshot: safe to mutate without disturbing the parser
/// or any earlier snapshot (FR-13).
pub fn PartialParser::snapshot_copy(self : PartialParser) -> Snapshot {
  let s = self.engine.snapshot()
  {
    value: match s.value {
      Some(v) => Some(copy_json(v))
      None => None
    },
    completeness: s.completeness,
    open_path: s.open_path.copy(),
    exactness: s.exactness,
    ambiguous: s.ambiguous,
  }
}

///|
/// Deep copy of a `Json` value.
///
/// The copy is **iterative**. It used to recurse once per level, which meant
/// the depth it could handle was a property of the native stack rather than of
/// the machine, and the wasm backend gave up somewhere between 896 and 1024
/// frames. That is what forced `Options::max_depth` to have a low ceiling:
/// the option had to be capped at a depth the *copier* could survive, so a
/// caller could tighten the limit but never loosen it.
///
/// With an explicit work list the depth is bounded by the heap, so the option
/// can mean what it says. `Array` and `Map` are reference types, so a child
/// container can be linked into its parent before it is filled and the
/// mutation is visible through the parent.
pub fn copy_json(v : Json) -> Json {
  let root = copy_json_shell(v)
  let work : Array[(Json, Json)] = [(v, root)]
  while work.length() > 0 {
    let (src, dst) = work.remove(work.length() - 1)
    copy_json_step(src, dst, work)
  }
  root
}

///|
/// Everything the copy still has to do for one container.
fn copy_json_step(src : Json, dst : Json, work : Array[(Json, Json)]) -> Unit {
  match (src, dst) {
    (Json::Array(items), Json::Array(out)) =>
      for item in items {
        let child = copy_json_shell(item)
        out.push(child)
        work.push((item, child))
      }
    (Json::Object(map), Json::Object(out)) =>
      for k, item in map {
        let child = copy_json_shell(item)
        out[k] = child
        work.push((item, child))
      }
    _ => ()
  }
}

///|
/// The container a copy of `v` needs, or `v` itself when it is a scalar: a
/// scalar has no children, so it is already its own copy.
fn copy_json_shell(v : Json) -> Json {
  match v {
    Json::Array(_) => Json::array([])
    Json::Object(_) => Json::object(Map([]))
    _ => v
  }
}

///|
/// Take the deltas recorded since the previous call (FR-18).
///
/// Requires `Options::for_llm()` (or any options with `collect_deltas: true`);
/// otherwise this raises `E050`. Applying the returned operations in order to
/// the value obtained from the previous drain yields the current
/// `snapshot().value`.

///|
/// FR-16, the event interface, as a thin wrapper over `drain_deltas`.
///
/// `on_delta` is called once per change, in the order `drain_deltas` would
/// return them, immediately after the change happened. This is deliberately not
/// a separate engine: it is the same log, consumed as it is produced, because
/// the callback is what a caller integrating with an event loop needs and a
/// second implementation would be a second place for the two to diverge.
///
/// The callback runs while the parser is inside `feed`, so it must not feed the
/// parser again; callbacks that need to do so should collect the deltas and act
/// after `feed` returns.
pub fn PartialParser::feed_with(
  self : PartialParser,
  chunk : String,
  on_delta : (Delta) -> Unit,
) -> Unit raise LIWENJSONError {
  self.feed(chunk)
  for d in self.drain_deltas() {
    on_delta(d)
  }
}

///|
/// The same, for byte input (FR-12, FR-16).
pub fn PartialParser::feed_bytes_with(
  self : PartialParser,
  bytes : Bytes,
  on_delta : (Delta) -> Unit,
) -> Unit raise LIWENJSONError {
  self.feed_bytes(bytes)
  for d in self.drain_deltas() {
    on_delta(d)
  }
}

///|
/// `drain_deltas` on the parser that the stream produced, keeping the existing
/// documentation in one place.
pub fn PartialParser::drain_deltas(
  self : PartialParser,
) -> Array[Delta] raise LIWENJSONError {
  self.require_deltas()
  self.engine.drain_deltas()
}

///|
/// The deltas recorded since the previous drain, as `DeltaView`s (FR-18).
///
/// Same operations in the same order as `drain_deltas`, without building a
/// `Delta` and a path array per change: each view is a few words, and its path
/// stays in the log's arena until `delta_path` / `delta_pointer` decodes it.
/// This is the shape to use when the consumer does not need the path at all (an
/// event loop driving a view), and the shape to use when it does and can decode
/// it once per delta.
pub fn PartialParser::drain_views(
  self : PartialParser,
) -> Array[DeltaView] raise LIWENJSONError {
  self.require_deltas()
  self.engine.drain_views()
}

///|
/// Visit every delta recorded since the previous drain, in order, without
/// building an array of them (FR-16). The same stream as `drain_views`, so the
/// callback sees exactly what a `Delta`-based loop would.
///
/// The callback runs while the parser is inside `feed`; it must not feed the
/// parser again.
pub fn PartialParser::for_each_delta(
  self : PartialParser,
  on : (DeltaView) -> Unit,
) -> Unit raise LIWENJSONError {
  self.require_deltas()
  self.engine.for_each_delta(on)
}

///|
/// Decode the path of a view, outermost segment first. The only allocation is
/// the returned array, so a caller that does not need the path pays nothing.
pub fn PartialParser::delta_path(
  self : PartialParser,
  view : DeltaView,
) -> Array[PathSegment] {
  self.engine.dlog.segments(view.path_id)
}

///|
/// Decode the path of a view as an RFC 6901 JSON Pointer.
pub fn PartialParser::delta_pointer(
  self : PartialParser,
  view : DeltaView,
) -> String {
  self.engine.dlog.pointer_of(view.path_id)
}

///|
/// Raise `E050` unless the parser records deltas.
fn PartialParser::require_deltas(
  self : PartialParser,
) -> Unit raise LIWENJSONError {
  if !self.engine.opts.collect_deltas {
    raise InvalidOption(
      "delta collection requires collect_deltas: use Options::for_llm()",
    )
  }
}

///|
/// Finish parsing: close open containers, produce the repaired text and the
/// value. Calling it twice, or after a fatal error, raises `E030`.
pub fn PartialParser::finish(
  self : PartialParser,
) -> FinalResult raise LIWENJSONError {
  errdefer {
    self.engine.phase = PFailed
  }
  self.engine.finish_engine()
}

///|
/// Whether the skipped prelude outgrew `max_prose_buffer` while this parser was
/// reading, so the `finish` retry that recovers a scalar root could not run.
///
/// `skip_prose` recognises only `{` and `[`, so a document whose root is a
/// scalar (`true`, `42`, `"ok"`) looks like prose until the input ends. The
/// engine keeps what the prelude saw — bounded by `max_prose_buffer` — and
/// replays it as JSON at `finish`. When the buffer was too small, the replay is
/// impossible and the document is refused with `E002` exactly as before; this
/// getter is how a caller tells the two refusals apart: "where the prose ends
/// is undecidable" (no overflow) versus "the buffer was too small, raise
/// `max_prose_buffer` or drop `skip_prose`" (overflow). It never raises, and it
/// may be read after a failed `finish`.
pub fn PartialParser::prose_overflow(self : PartialParser) -> Bool {
  self.engine.prose_overflow
}

///|
/// Repair `input` in one shot. Returns the repaired text, the repair records
/// and `Complete`.
pub fn repair(
  input : String,
  options? : Options,
) -> RepairResult raise LIWENJSONError {
  let opts = match options {
    Some(o) => o
    None => Options::default()
  }
  opts.validate()
  repair_once(input, opts) catch {
    NoJsonFound(off) =>
      // See `analyze`: `skip_prose` has no container to find in a scalar-root
      // document, so a valid document is refused as prose. Undo the skip when
      // the input is valid JSON as written. The offset is re-raised unchanged,
      // because `prop_wbtest.mbt` TC-P-03 requires the one-shot and the chunked
      // path to agree on it.
      if opts.skip_prose && is_valid_json(input) {
        repair_once(input, { ..opts, skip_prose: false, })
      } else {
        raise NoJsonFound(off)
      }
    e => raise e
  }
}

///|
/// One attempt at repairing `input` with `opts`.
fn repair_once(
  input : String,
  opts : Options,
) -> RepairResult raise LIWENJSONError {
  let engine = Engine::make(opts)
  engine.feed_str(input)
  let fin = engine.finish_engine()
  {
    text: fin.text,
    repairs: fin.repairs,
    completeness: fin.completeness,
    repairs_truncated: fin.repairs_truncated,
    exactness: fin.exactness,
    ambiguous: fin.ambiguous,
  }
}

///|
/// Repair `input` and return the resulting `Json` value.
pub fn parse(
  input : String,
  options? : Options,
) -> ParseResult raise LIWENJSONError {
  let opts = match options {
    Some(o) => o
    None => Options::default()
  }
  opts.validate()
  let engine = Engine::make(opts)
  engine.feed_str(input)
  let fin = engine.finish_engine()
  {
    value: fin.value,
    repairs: fin.repairs,
    completeness: fin.completeness,
    repairs_truncated: fin.repairs_truncated,
    exactness: fin.exactness,
    ambiguous: fin.ambiguous,
  }
}

///|
/// Whether `text` is valid JSON according to the strict core parser. This is
/// the validation used by the test suite to prove that every repaired output
/// is legal JSON; it performs no repair of its own.
pub fn is_valid_json(text : String) -> Bool {
  if !is_well_formed_unicode(text) {
    return false
  }
  try {
    ignore(@json.parse(text))
    true
  } catch {
    _ => false
  }
}
