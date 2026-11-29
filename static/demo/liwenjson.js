var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP211zhanshishan9liwenjson8Position(param0, param1, param2) {
  this.offset = param0;
  this.line = param1;
  this.column = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP211zhanshishan9liwenjson11PathSegment3Key(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson11PathSegment3Key.prototype.$tag = 0;
function _M0DTP211zhanshishan9liwenjson11PathSegment5Index(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson11PathSegment5Index.prototype.$tag = 1;
function _M0DTP211zhanshishan9liwenjson3Tok5TIdle() {}
_M0DTP211zhanshishan9liwenjson3Tok5TIdle.prototype.$tag = 0;
var _M0DTP211zhanshishan9liwenjson3Tok5TIdle__ = new _M0DTP211zhanshishan9liwenjson3Tok5TIdle();
function _M0DTP211zhanshishan9liwenjson3Tok4TStr(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson3Tok4TStr.prototype.$tag = 1;
function _M0DTP211zhanshishan9liwenjson3Tok11TStrPending(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson3Tok11TStrPending.prototype.$tag = 2;
function _M0DTP211zhanshishan9liwenjson3Tok5TBare(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson3Tok5TBare.prototype.$tag = 3;
function _M0DTP211zhanshishan9liwenjson3Tok6TSlash() {}
_M0DTP211zhanshishan9liwenjson3Tok6TSlash.prototype.$tag = 4;
var _M0DTP211zhanshishan9liwenjson3Tok6TSlash__ = new _M0DTP211zhanshishan9liwenjson3Tok6TSlash();
function _M0DTP211zhanshishan9liwenjson3Tok12TLineComment() {}
_M0DTP211zhanshishan9liwenjson3Tok12TLineComment.prototype.$tag = 5;
var _M0DTP211zhanshishan9liwenjson3Tok12TLineComment__ = new _M0DTP211zhanshishan9liwenjson3Tok12TLineComment();
function _M0DTP211zhanshishan9liwenjson3Tok13TBlockComment() {}
_M0DTP211zhanshishan9liwenjson3Tok13TBlockComment.prototype.$tag = 6;
var _M0DTP211zhanshishan9liwenjson3Tok13TBlockComment__ = new _M0DTP211zhanshishan9liwenjson3Tok13TBlockComment();
function _M0DTP211zhanshishan9liwenjson3Tok6TFence(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson3Tok6TFence.prototype.$tag = 7;
function _M0DTP211zhanshishan9liwenjson3Tok10TFenceLine() {}
_M0DTP211zhanshishan9liwenjson3Tok10TFenceLine.prototype.$tag = 8;
var _M0DTP211zhanshishan9liwenjson3Tok10TFenceLine__ = new _M0DTP211zhanshishan9liwenjson3Tok10TFenceLine();
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsbEE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eEmptyInput() {}
_M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eEmptyInput.prototype.$tag = 19;
var _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eEmptyInput__ = new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eEmptyInput();
function _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound.prototype.$tag = 18;
function _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation.prototype.$tag = 17;
function _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eAmbiguousRepair(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eAmbiguousRepair.prototype.$tag = 16;
function _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eDepthLimit(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eDepthLimit.prototype.$tag = 15;
function _M0DTPC15error5Error52zhanshishan_2fliwenjson_2eLIWENJSONError_2eSizeLimit(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52zhanshishan_2fliwenjson_2eLIWENJSONError_2eSizeLimit.prototype.$tag = 14;
function _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit.prototype.$tag = 13;
function _M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidState(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidState.prototype.$tag = 12;
function _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidUtf8(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidUtf8.prototype.$tag = 11;
function _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption.prototype.$tag = 10;
function _M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidEvent(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidEvent.prototype.$tag = 9;
function _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError.prototype.$tag = 8;
function _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eOutputLimit(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eOutputLimit.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGURPC14json4JsonRPC14json4JsonEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson11PathSegmentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson7RuleSet(param0) {
  this.flags = param0;
}
function _M0TP211zhanshishan9liwenjson7Options(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this.mode = param0;
  this.max_depth = param1;
  this.max_input_len = param2;
  this.max_token_len = param3;
  this.max_prose_buffer = param4;
  this.duplicate_keys = param5;
  this.incomplete_number = param6;
  this.pending_key = param7;
  this.non_finite = param8;
  this.strip_fence = param9;
  this.collect_repairs = param10;
  this.want_text = param11;
  this.skip_prose = param12;
  this.quote_lookahead = param13;
  this.multi_root = param14;
  this.rules = param15;
  this.indent = param16;
  this.max_repairs = param17;
  this.max_loss = param18;
  this.collect_deltas = param19;
  this.reject_ambiguous = param20;
  this.max_output_len = param21;
}
function _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson5Frame(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.kind = param0;
  this.ctx = param1;
  this.items = param2;
  this.map = param3;
  this.last_key = param4;
  this.last_assigned_key = param5;
  this.key_pos = param6;
  this.after_comma = param7;
  this.last_comma = param8;
  this.synthetic = param9;
  this.dirty = param10;
  this.path_id = param11;
  this.announced = param12;
}
function _M0TP211zhanshishan9liwenjson8DeltaLog(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.node_parent = param0;
  this.node_key = param1;
  this.node_index = param2;
  this.cache_parent = param3;
  this.cache_index = param4;
  this.cache_key = param5;
  this.cache_id = param6;
  this.cache_valid = param7;
  this.ops = param8;
  this.ats = param9;
  this.path_ids = param10;
  this.values = param11;
  this.texts = param12;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGOsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGORPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson6Engine(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36, param37, param38, param39, param40, param41, param42, param43, param44, param45, param46, param47, param48, param49, param50, param51, param52) {
  this.opts = param0;
  this.phase = param1;
  this.stack = param2;
  this.parts = param3;
  this.parts_len = param4;
  this.esc = param5;
  this.esc_val = param6;
  this.esc_digits = param7;
  this.esc_pos = param8;
  this.pending_high = param9;
  this.pending_high_pos = param10;
  this.bare = param11;
  this.bare_len = param12;
  this.pending_ws = param13;
  this.pending_ws_len = param14;
  this.pending_quote = param15;
  this.pending_quote_pos = param16;
  this.fence_start = param17;
  this.fence_body = param18;
  this.pos_offset = param19;
  this.pos_line = param20;
  this.pos_column = param21;
  this.tok = param22;
  this.tok_start = param23;
  this.root = param24;
  this.reps = param25;
  this.repairs_truncated = param26;
  this.concat_pending = param27;
  this.concat_pos = param28;
  this.snap_stamp = param29;
  this.snap_cache = param30;
  this.snap_cache_stamp = param31;
  this.prose_start = param32;
  this.prose_skipped = param33;
  this.prose_buf = param34;
  this.prose_overflow = param35;
  this.finishing = param36;
  this.saw_content = param37;
  this.nojson_pos = param38;
  this.epilogue_reported = param39;
  this.block_star = param40;
  this.utf8_need = param41;
  this.utf8_cp = param42;
  this.utf8_min = param43;
  this.utf8_start = param44;
  this.fed_bytes = param45;
  this.exactness = param46;
  this.ambiguous = param47;
  this.saw_dropped_content = param48;
  this.dlog = param49;
  this.delta_str_reported = param50;
  this.delta_part_idx = param51;
  this.delta_part_off = param52;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson5FrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson6RepairE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGkE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson13PartialParserRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson13PartialParserRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson13PartialParserRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson13PartialParserRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson13PartialParser(param0) {
  this.engine = param0;
}
function _M0TP211zhanshishan9liwenjson8Snapshot(param0, param1, param2, param3, param4) {
  this.value = param0;
  this.completeness = param1;
  this.open_path = param2;
  this.exactness = param3;
  this.ambiguous = param4;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson6SchemaE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson12RequiredStepE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211zhanshishan9liwenjson12RequiredStep12RequiredNode(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211zhanshishan9liwenjson12RequiredStep12RequiredNode.prototype.$tag = 0;
function _M0DTP211zhanshishan9liwenjson12RequiredStep13RequiredLeave() {}
_M0DTP211zhanshishan9liwenjson12RequiredStep13RequiredLeave.prototype.$tag = 1;
var _M0DTP211zhanshishan9liwenjson12RequiredStep13RequiredLeave__ = new _M0DTP211zhanshishan9liwenjson12RequiredStep13RequiredLeave();
function _M0TPB5ArrayGRPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211zhanshishan9liwenjson11WatchedPathE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP211zhanshishan9liwenjson6Schema3Any() {}
_M0DTP211zhanshishan9liwenjson6Schema3Any.prototype.$tag = 0;
var _M0DTP211zhanshishan9liwenjson6Schema3Any__ = new _M0DTP211zhanshishan9liwenjson6Schema3Any();
function _M0DTP211zhanshishan9liwenjson6Schema4Null() {}
_M0DTP211zhanshishan9liwenjson6Schema4Null.prototype.$tag = 1;
var _M0DTP211zhanshishan9liwenjson6Schema4Null__ = new _M0DTP211zhanshishan9liwenjson6Schema4Null();
function _M0DTP211zhanshishan9liwenjson6Schema4Bool() {}
_M0DTP211zhanshishan9liwenjson6Schema4Bool.prototype.$tag = 2;
var _M0DTP211zhanshishan9liwenjson6Schema4Bool__ = new _M0DTP211zhanshishan9liwenjson6Schema4Bool();
function _M0DTP211zhanshishan9liwenjson6Schema3Num() {}
_M0DTP211zhanshishan9liwenjson6Schema3Num.prototype.$tag = 3;
var _M0DTP211zhanshishan9liwenjson6Schema3Num__ = new _M0DTP211zhanshishan9liwenjson6Schema3Num();
function _M0DTP211zhanshishan9liwenjson6Schema3Int() {}
_M0DTP211zhanshishan9liwenjson6Schema3Int.prototype.$tag = 4;
var _M0DTP211zhanshishan9liwenjson6Schema3Int__ = new _M0DTP211zhanshishan9liwenjson6Schema3Int();
function _M0DTP211zhanshishan9liwenjson6Schema3Str() {}
_M0DTP211zhanshishan9liwenjson6Schema3Str.prototype.$tag = 5;
var _M0DTP211zhanshishan9liwenjson6Schema3Str__ = new _M0DTP211zhanshishan9liwenjson6Schema3Str();
function _M0DTP211zhanshishan9liwenjson6Schema3Arr(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson6Schema3Arr.prototype.$tag = 6;
function _M0DTP211zhanshishan9liwenjson6Schema3Obj(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson6Schema3Obj.prototype.$tag = 7;
function _M0DTP211zhanshishan9liwenjson6Schema11Constrained(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson6Schema11Constrained.prototype.$tag = 8;
function _M0TP211zhanshishan9liwenjson11WatchedPath(param0, param1, param2, param3) {
  this.path = param0;
  this.expect = param1;
  this.decl = param2;
  this.segs = param3;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson14ReadinessEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson15SemanticWatcherRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson15SemanticWatcherRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson15SemanticWatcherRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson15SemanticWatcherRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson15SemanticWatcher(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this.parser = param0;
  this.value = param1;
  this.schema = param2;
  this.watched = param3;
  this.needs_root_close = param4;
  this.index = param5;
  this.settled = param6;
  this.settled_count = param7;
  this.concluded = param8;
  this.ready_standing = param9;
  this.conflict = param10;
  this.checked = param11;
  this.events = param12;
  this.events_at = param13;
  this.cur_at = param14;
  this.in_finish = param15;
  this.verdict_at = param16;
  this.bytes = param17;
  this.settled_at = param18;
  this.syntax_at = param19;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson5DeltaE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson5Delta(param0, param1, param2, param3, param4) {
  this.path = param0;
  this.op = param1;
  this.value = param2;
  this.text = param3;
  this.at = param4;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson5DeltaERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson5DeltaERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson5DeltaERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson5DeltaERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson6Repair(param0, param1, param2, param3, param4) {
  this.code = param0;
  this.position = param1;
  this.severity = param2;
  this.message = param3;
  this.ambiguity = param4;
}
function _M0TP211zhanshishan9liwenjson3Dec(param0, param1, param2) {
  this.negative = param0;
  this.digits = param1;
  this.exp = param2;
}
function _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None() {}
_M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__ = new _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None();
function _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4Some.prototype.$tag = 1;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent10FieldReady(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent10FieldReady.prototype.$tag = 0;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldInvalid(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldInvalid.prototype.$tag = 1;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent13FieldRejected(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent13FieldRejected.prototype.$tag = 2;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent15FieldIncomplete(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent15FieldIncomplete.prototype.$tag = 3;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent9RootReady() {}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent9RootReady.prototype.$tag = 4;
var _M0DTP211zhanshishan9liwenjson14ReadinessEvent9RootReady__ = new _M0DTP211zhanshishan9liwenjson14ReadinessEvent9RootReady();
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent11RootInvalid(param0) {
  this._0 = param0;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent11RootInvalid.prototype.$tag = 5;
function _M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldMissing(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldMissing.prototype.$tag = 6;
function _M0TPB5ArrayGURP211zhanshishan9liwenjson6SchemaRPC14json4JsonsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson14SchemaMismatch(param0, param1, param2) {
  this.path = param0;
  this.expected = param1;
  this.got = param2;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson14SchemaMismatchE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson13SchemaVerdict(param0, param1, param2, param3, param4) {
  this.total = param0;
  this.satisfied = param1;
  this.missing = param2;
  this.mismatched = param3;
  this.ok = param4;
}
function _M0TPB5ArrayGURP211zhanshishan9liwenjson14ReadinessEventiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211zhanshishan9liwenjson10RenderStep5Value(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211zhanshishan9liwenjson10RenderStep5Value.prototype.$tag = 0;
function _M0DTP211zhanshishan9liwenjson10RenderStep7ArrayAt(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP211zhanshishan9liwenjson10RenderStep7ArrayAt.prototype.$tag = 1;
function _M0DTP211zhanshishan9liwenjson10RenderStep8ObjectAt(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP211zhanshishan9liwenjson10RenderStep8ObjectAt.prototype.$tag = 2;
function _M0TPB5ArrayGUsRPC14json4JsonEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson9RenderBuf(param0, param1, param2, param3) {
  this.sb = param0;
  this.limit = param1;
  this.used = param2;
  this.overflow = param3;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson10RenderStepE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson11FinalResult(param0, param1, param2, param3, param4, param5, param6) {
  this.text = param0;
  this.value = param1;
  this.repairs = param2;
  this.completeness = param3;
  this.repairs_truncated = param4;
  this.exactness = param5;
  this.ambiguous = param6;
}
function _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson16ReadinessEventAt(param0, param1) {
  this.event = param0;
  this.permille = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson11Constraints(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.minimum = param0;
  this.exclusive_minimum = param1;
  this.maximum = param2;
  this.exclusive_maximum = param3;
  this.min_length = param4;
  this.max_length = param5;
  this.enum_values = param6;
  this.pattern = param7;
  this.additional_properties_closed = param8;
}
function _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson12SchemaMember(param0, param1, param2) {
  this.key = param0;
  this.required = param1;
  this.schema = param2;
}
function _M0TP211zhanshishan9liwenjson12SchemaParser(param0, param1, param2) {
  this.text = param0;
  this.i = param1;
  this.depth = param2;
}
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ParseResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ParseResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ParseResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ParseResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson11ParseResult(param0, param1, param2, param3, param4, param5) {
  this.value = param0;
  this.repairs = param1;
  this.completeness = param2;
  this.repairs_truncated = param3;
  this.exactness = param4;
  this.ambiguous = param5;
}
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson17SemanticReadinessRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson17SemanticReadinessRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson17SemanticReadinessRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson17SemanticReadinessRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson17SemanticReadiness(param0, param1, param2, param3, param4) {
  this.syntax_permille = param0;
  this.schema_permille = param1;
  this.settled_permille = param2;
  this.step = param3;
  this.verdict = param4;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP211zhanshishan9liwenjson10FieldReady(param0, param1) {
  this.key = param0;
  this.permille = param1;
}
function _M0TP211zhanshishan9liwenjson12FieldTracker(param0, param1, param2) {
  this.watched = param0;
  this.seen = param1;
  this.ready = param2;
}
function _M0TP211zhanshishan9liwenjson12SafetyPolicy(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.profile = param0;
  this.mode = param1;
  this.max_loss = param2;
  this.reject_ambiguous = param3;
  this.duplicate_keys = param4;
  this.incomplete_number = param5;
  this.pending_key = param6;
  this.multi_root = param7;
  this.max_depth = param8;
  this.max_input_len = param9;
  this.rules = param10;
}
function _M0TP211zhanshishan9liwenjson6PlanOp(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.rule = param0;
  this.name = param1;
  this.action = param2;
  this.position = param3;
  this.severity = param4;
  this.ambiguity = param5;
  this.confidence_class = param6;
  this.confidence = param7;
  this.message = param8;
}
function _M0TP211zhanshishan9liwenjson11SchemaCheck(param0, param1, param2, param3, param4) {
  this.total = param0;
  this.satisfied = param1;
  this.missing = param2;
  this.ok = param3;
  this.message = param4;
}
function _M0TPB5ArrayGRP211zhanshishan9liwenjson6PlanOpE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211zhanshishan9liwenjson10RepairPlan(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
  this.text = param0;
  this.value = param1;
  this.repairs = param2;
  this.repairs_truncated = param3;
  this.exactness = param4;
  this.valid_json = param5;
  this.ambiguous = param6;
  this.completeness = param7;
  this.decision = param8;
  this.retry_hint = param9;
  this.error_code = param10;
  this.error_message = param11;
  this.readiness_permille = param12;
  this.schema_total = param13;
  this.schema_satisfied = param14;
  this.schema_missing = param15;
  this.refusal_kind = param16;
}
function _M0TP211zhanshishan9liwenjson9RetryHint(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.error_code = param0;
  this.repair_code = param1;
  this.repair_name = param2;
  this.position = param3;
  this.ambiguity = param4;
  this.reason = param5;
  this.context = param6;
  this.caret = param7;
}
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson10RepairPlanRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson10RepairPlanRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson10RepairPlanRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson10RepairPlanRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson11PatternSpec(param0, param1, param2) {
  this.class_text = param0;
  this.min_len = param1;
  this.max_len = param2;
}
function _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok.prototype.$tag = 1;
function _M0TP211zhanshishan9liwenjson12RepairResult(param0, param1, param2, param3, param4, param5) {
  this.text = param0;
  this.repairs = param1;
  this.completeness = param2;
  this.repairs_truncated = param3;
  this.exactness = param4;
  this.ambiguous = param5;
}
var _M0FP411zhanshishan9liwenjson8examples3web13js__register1 = globalThis.liwenjsonRegister1;
var _M0FP411zhanshishan9liwenjson8examples3web13js__register3 = globalThis.liwenjsonRegister3;
var _M0FP411zhanshishan9liwenjson8examples3web13js__register2 = globalThis.liwenjsonRegister2;
var _M0FP411zhanshishan9liwenjson8examples3web14js__register2s = globalThis.liwenjsonRegister2;
var _M0FP411zhanshishan9liwenjson8examples3web14js__register3s = globalThis.liwenjsonRegister3;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS920GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS921GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS936GcE = 0;
var _M0MPB4Iter4nextN6constrS937GcE = 0;
var _M0MPB4Iter4IterN6constrS956GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS968GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2254 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2255 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2256 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2257 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2258 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2259 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2260 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2261 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2262 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2263 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2264 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2265 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2266 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2267 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2268 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2269 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2270 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2271 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2272 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2273 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2274 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2275 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2276 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2277 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2278 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2279 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2280 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2281 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2282 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2283 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2284 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2285 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2286 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2287 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2288 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2289 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2290 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2291 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2292 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2293 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2294 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2295 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2296 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2297 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2298 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2299 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2300 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2301 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2302 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2303 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2304 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2305 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2306 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2307 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2308 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2309 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2310 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2311 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2312 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2313 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2314 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2254, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2255, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2256, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2257, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2258, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2259, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2260, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2261, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2262, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2263, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2264, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2265, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2266, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2267, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2268, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2269, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2270, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2271, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2272, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2273, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2274, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2275, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2276, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2277, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2278, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2279, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2280, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2281, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2282, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2283, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2284, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2285, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2286, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2287, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2288, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2289, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2290, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2291, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2292, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2293, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2294, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2295, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2296, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2297, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2298, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2299, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2300, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2301, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2302, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2303, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2304, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2305, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2306, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2307, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2308, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2309, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2310, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2311, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2312, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2313, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2314];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2480 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS2761 = 0n;
var _M0FP211zhanshishan9liwenjson4pos0N6recordS3451 = new _M0TP211zhanshishan9liwenjson8Position(0, 1, 1);
var _M0MPC16string10StringView4findN6constrS1160 = 0;
var _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3411 = new _M0TPC16string10StringView("~1", 0, 2);
var _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3412 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3413 = new _M0TPC16string10StringView("~0", 0, 2);
var _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3414 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP211zhanshishan9liwenjson20path__pointer__stepsN6recordS3416 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP211zhanshishan9liwenjson11path__textsN6recordS3425 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP211zhanshishan9liwenjson20enum__literals__textN6recordS3619 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP211zhanshishan9liwenjson11Constraints4textN6recordS3627 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2352 = 0n;
var _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3690 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3691 = new _M0TPC16string10StringView("~0", 0, 2);
var _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3692 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3693 = new _M0TPC16string10StringView("~1", 0, 2);
var _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3681 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3682 = new _M0TPC16string10StringView("~0", 0, 2);
var _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3683 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3684 = new _M0TPC16string10StringView("~1", 0, 2);
var _M0FP211zhanshishan9liwenjson12path__appendN6recordS3705 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP211zhanshishan9liwenjson12decimal__keyN5tupleS3965 = { _0: false, _1: "0", _2: 0 };
var _M0FP211zhanshishan9liwenjson12decimal__keyN6constrS3966 = _M0FP211zhanshishan9liwenjson12decimal__keyN5tupleS3965;
var _M0MP211zhanshishan9liwenjson8DeltaLog8segmentsN6constrS3808 = new _M0DTP211zhanshishan9liwenjson11PathSegment5Index(0);
var _M0MP211zhanshishan9liwenjson9RenderBuf3padN5chunkS4817 = "                                                                ";
var _M0MP211zhanshishan9liwenjson6Engine11value__doneN6constrS4114 = 3;
var _M0MP211zhanshishan9liwenjson6Engine16emit__bare__wordN6constrS4141 = 1;
var _M0MP211zhanshishan9liwenjson6Engine16emit__bare__wordN6constrS4142 = 1;
var _M0MP211zhanshishan9liwenjson6Engine14epilogue__dropN6constrS4306 = 4;
var _M0MP211zhanshishan9liwenjson6Engine14step__epilogueN6constrS4309 = new _M0DTP211zhanshishan9liwenjson3Tok6TFence(1);
var _M0MP211zhanshishan9liwenjson6Engine13step__preludeN6constrS4314 = new _M0DTP211zhanshishan9liwenjson3Tok6TFence(1);
var _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5034 = "`minLength` exceeds `maxLength`; the declaration can never be satisfied";
var _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5035 = "`minimum` exceeds `maximum`; the declaration can never be satisfied";
var _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5036 = "`minimum` is not below `exclusiveMaximum`; the declaration can never be satisfied";
var _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5037 = "`exclusiveMinimum` is not below `maximum`; the declaration can never be satisfied";
var _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5038 = "`exclusiveMinimum` is not below `exclusiveMaximum`; the declaration can never be satisfied";
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5666 = new _M0TPC16string10StringView("\\", 0, 1);
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5667 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5668 = 1;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5669 = 1;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5670 = 0;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5671 = 1;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5672 = 0;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5673 = 1;
var _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5674 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP211zhanshishan9liwenjson9RetryHint9of__errorN5tupleS5487 = { _0: "", _1: 0 };
var _M0FP411zhanshishan9liwenjson8examples3web10live__textN6constrS5977 = 1;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGkEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGbEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGOsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP211zhanshishan9liwenjson14SchemaMismatchE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGOsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGOsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGkE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGkEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGbE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGbEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP211zhanshishan9liwenjson10RenderStepE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP211zhanshishan9liwenjson14SchemaMismatchE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGOsE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGOsE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGkE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGkE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGbE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGbE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP211zhanshishan9liwenjson10RenderStepE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP211zhanshishan9liwenjson10RenderStepE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGOsE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGOsE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGkE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGkE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGbE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGbE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS881(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS881((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS881((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16uint166UInt168to__char(self) {
  _L: {
    if (self >= 0 && self <= 55295) {
      break _L;
    } else {
      if (self >= 57344) {
        break _L;
      } else {
        return -1;
      }
    }
  }
  return self;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS921GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS920GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS937GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS936GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS956GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS968GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS1160;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP211zhanshishan9liwenjson10RenderStepE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGOsE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGkE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGbE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP211zhanshishan9liwenjson10RenderStepE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP211zhanshishan9liwenjson10RenderStepE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGOsE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGOsE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGkE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGkE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGbE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGbE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP211zhanshishan9liwenjson10RenderStepE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP211zhanshishan9liwenjson10RenderStepE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP211zhanshishan9liwenjson10RenderStepE(self, new_cap);
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGOsE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGOsE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGOsE(self, new_cap);
}
function _M0MPC15array5Array7reallocGkE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGkE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGkE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGbE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGbE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGbE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP211zhanshishan9liwenjson10RenderStepE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGOsE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGOsE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGkE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGkE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGbE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGbE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string6String12replace__all(self, old, new$$) {
  const len = self.length;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  } else {
    const first_end = _M0MPC16string6String4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = new _M0TPC16string10StringView(self, 0, self.length);
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGbE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC14json4JsonRPC14json4JsonE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGiEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsbE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsbEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map5iter2GsbE(self) {
  return _M0MPB3Map4iterGsbE(self);
}
function _M0MPB3Map4copyGsRPC14json4JsonE(self) {
  const _bind = self.capacity;
  const _bind$2 = $make_array_len_and_init(self.capacity, undefined);
  const _bind$3 = self.size;
  const _bind$4 = self.capacity_mask;
  const _bind$5 = self.grow_at;
  const _bind$6 = undefined;
  const _bind$7 = self.tail;
  const other = new _M0TPB3MapGsRPC14json4JsonE(_bind$2, _bind$3, _bind, _bind$4, _bind$5, _bind$6, _bind$7);
  if (self.size === 0) {
    return other;
  }
  const _tmp = self.entries;
  const _tmp$2 = self.tail;
  const _bind$8 = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
  if (_bind$8 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$8;
    const _last = _Some;
    let _tmp$3 = _last;
    let _tmp$4 = self.tail;
    let _tmp$5 = undefined;
    while (true) {
      const entry = _tmp$3;
      const idx = _tmp$4;
      const next = _tmp$5;
      const _prev = entry.prev;
      const _psl = entry.psl;
      const _hash = entry.hash;
      const _key = entry.key;
      const _value = entry.value;
      const new_entry = new _M0TPB5EntryGsRPC14json4JsonE(_prev, next, _psl, _hash, _key, _value);
      const _tmp$6 = other.entries;
      if (idx >>> 0 < _tmp$6.length) {
        _tmp$6[idx] = new_entry;
      } else {
        $oob();
      }
      if (_prev !== -1) {
        const _tmp$7 = self.entries;
        const _p = _prev >>> 0 < _tmp$7.length ? _tmp$7[_prev] : $oob();
        if (_p === undefined) {
          _tmp$3 = $panic();
        } else {
          const _p$2 = _p;
          _tmp$3 = _p$2;
        }
        _tmp$4 = _prev;
        _tmp$5 = new_entry;
        continue;
      } else {
        other.head = new_entry;
        break;
      }
    }
    return other;
  }
}
function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0MPB5Iter24nextGsbE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0MPC13int3Int8to__char(self) {
  _L: {
    if (self >= 0 && self <= 55295) {
      break _L;
    } else {
      if (self >= 57344 && self <= 1114111) {
        break _L;
      } else {
        return -1;
      }
    }
  }
  return self;
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(self, index) {
  if (index >= 0 && index < self.len) {
    const value = self.buf[index];
    _M0MPB18UninitializedArray12unsafe__blitGRP211zhanshishan9liwenjson14SchemaMismatchE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
    const _p = self.len - 1 | 0;
    if (_p <= self.len) {
      self.len = _p;
    } else {
      $panic();
    }
    return value;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "index out of bounds: the len is from 0 to ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    const _p$2 = " but the index is ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    return $panic(_string_builder.val);
  }
}
function _M0MPC15array5Array12unsafe__blitGRPC14json4JsonE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGRPC14json4JsonE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRPC14json4JsonE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len);
  _M0MPC15array5Array12unsafe__blitGRPC14json4JsonE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array5clearGyE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array5clearGORPC14json4JsonE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array5clearGsE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array5clearGiE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2352, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2480;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_223 = 0;
      const _input_end_225 = rest.end - rest.start | 0;
      let _accept_state_226 = -1;
      let _match_end_227 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_223 + 1 | 0) < _input_end_225) {
          if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
            _cursor_223 = _cursor_223 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                  _cursor_223 = _cursor_223 + 1 | 0;
                  if (_next_char_229 < 89) {
                    if (_next_char_229 < 79) {
                      if (_next_char_229 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_229 > 79) {
                        if (_next_char_229 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_229 > 97) {
                      if (_next_char_229 < 112) {
                        if (_next_char_229 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_229 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_229 > 119) {
                          if (_next_char_229 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_226 = 2;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 1;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_226 = 0;
            _match_end_227 = _cursor_223;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_226;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS2761;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$3;
      if (negative) {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$3;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_461 = ctx.input;
          const _scanner_data_start_462 = _scanner_data_461.start;
          const _scan_cursor_467 = ctx.offset;
          if (_scan_cursor_467 >>> 0 > (_scanner_data_461.end - _scanner_data_461.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_458 = _scanner_data_start_462 + _scan_cursor_467 | 0;
          const _input_end_460 = _scanner_data_start_462 + (_scanner_data_461.end - _scanner_data_461.start | 0) | 0;
          const _start_459 = _cursor_458;
          let _accept_state_463 = -1;
          let _match_end_464 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_458 < _input_end_460) {
              const _next_char_466 = _scanner_data_461.str.charCodeAt(_cursor_458);
              _cursor_458 = _cursor_458 + 1 | 0;
              if (_next_char_466 < 93) {
                if (_next_char_466 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_458 < _input_end_460) {
                    if (_scanner_data_461.str.charCodeAt(_cursor_458) === 117) {
                      _cursor_458 = _cursor_458 + 1 | 0;
                      _accept_state_463 = 1;
                      _match_end_464 = _cursor_458;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_466 > 56319) {
                  if (_next_char_466 < 57344) {
                    _accept_state_463 = 0;
                    _match_end_464 = _cursor_458;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_463;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_464 - _scanner_data_start_462 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_459 - _scanner_data_start_462 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_280 = ctx.input;
  const _scanner_data_start_281 = _scanner_data_280.start;
  const _scan_cursor_315 = ctx.offset;
  if (_scan_cursor_315 >>> 0 > (_scanner_data_280.end - _scanner_data_280.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_277 = _scanner_data_start_281 + _scan_cursor_315 | 0;
  const _input_end_279 = _scanner_data_start_281 + (_scanner_data_280.end - _scanner_data_280.start | 0) | 0;
  const _start_278 = _cursor_277;
  let _accept_state_282 = -1;
  let _match_end_283 = -1;
  let _match_tag_saver_0_284 = -1;
  let _tag_0_297 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_297 = _cursor_277;
                          if (_cursor_277 < _input_end_279) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_301 = _scanner_data_280.str.charCodeAt(_cursor_277);
                              _cursor_277 = _cursor_277 + 1 | 0;
                              if (_next_char_301 < 58) {
                                if (_next_char_301 < 33) {
                                  if (_next_char_301 < 13) {
                                    if (_next_char_301 >= 9 && _next_char_301 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_301 > 13) {
                                      if (_next_char_301 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_301 > 33) {
                                    if (_next_char_301 < 46) {
                                      if (_next_char_301 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_301 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_301 > 47) {
                                        if (_next_char_301 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_301 > 90) {
                                  if (_next_char_301 < 116) {
                                    if (_next_char_301 < 103) {
                                      if (_next_char_301 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_301 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_301 > 109) {
                                        if (_next_char_301 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_301 > 116) {
                                      if (_next_char_301 < 124) {
                                        if (_next_char_301 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_301 > 56319) {
                                          if (_next_char_301 < 57344) {
                                            _accept_state_282 = 0;
                                            _match_end_283 = _cursor_277;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_297 = _cursor_277;
                              if (_cursor_277 < _input_end_279) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_299 = _scanner_data_280.str.charCodeAt(_cursor_277);
                                  _cursor_277 = _cursor_277 + 1 | 0;
                                  if (_next_char_299 < 49) {
                                    if (_next_char_299 < 33) {
                                      if (_next_char_299 < 13) {
                                        if (_next_char_299 >= 9 && _next_char_299 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_299 > 13) {
                                          if (_next_char_299 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_299 > 33) {
                                        if (_next_char_299 < 45) {
                                          if (_next_char_299 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_299 > 45) {
                                            if (_next_char_299 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_299 > 57) {
                                      if (_next_char_299 < 110) {
                                        if (_next_char_299 < 92) {
                                          if (_next_char_299 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_299 > 101) {
                                            if (_next_char_299 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_299 > 110) {
                                          if (_next_char_299 < 117) {
                                            if (_next_char_299 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_299 > 122) {
                                              if (_next_char_299 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_282 = 1;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          const _next_char_303 = _scanner_data_280.str.charCodeAt(_cursor_277);
                          _cursor_277 = _cursor_277 + 1 | 0;
                          if (_next_char_303 < 49) {
                            if (_next_char_303 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_303 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_284 = _tag_0_297;
                        _accept_state_282 = 2;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          const _next_char_305 = _scanner_data_280.str.charCodeAt(_cursor_277);
                          _cursor_277 = _cursor_277 + 1 | 0;
                          if (_next_char_305 < 58) {
                            if (_next_char_305 < 47) {
                              if (_next_char_305 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_305 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_305 > 68) {
                              if (_next_char_305 < 101) {
                                if (_next_char_305 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_305 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_282 = 3;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_284 = _tag_0_297;
                  _accept_state_282 = 2;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    const _next_char_306 = _scanner_data_280.str.charCodeAt(_cursor_277);
                    _cursor_277 = _cursor_277 + 1 | 0;
                    if (_next_char_306 < 69) {
                      if (_next_char_306 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_306 > 69) {
                        if (_next_char_306 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_282 = 4;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  const _next_char_309 = _scanner_data_280.str.charCodeAt(_cursor_277);
                  _cursor_277 = _cursor_277 + 1 | 0;
                  if (_next_char_309 >= 48 && _next_char_309 <= 57) {
                    while (true) {
                      _match_tag_saver_0_284 = _tag_0_297;
                      _accept_state_282 = 2;
                      _match_end_283 = _cursor_277;
                      if (_cursor_277 < _input_end_279) {
                        const _next_char_308 = _scanner_data_280.str.charCodeAt(_cursor_277);
                        _cursor_277 = _cursor_277 + 1 | 0;
                        if (_next_char_308 < 69) {
                          if (_next_char_308 >= 48 && _next_char_308 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_308 > 69) {
                            if (_next_char_308 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_282 = 5;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                if (_scanner_data_280.str.charCodeAt(_cursor_277) === 114) {
                  _cursor_277 = _cursor_277 + 1 | 0;
                  _accept_state_282 = 5;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
                      _cursor_277 = _cursor_277 + 1 | 0;
                      _accept_state_282 = 5;
                      _match_end_283 = _cursor_277;
                      if (_cursor_277 < _input_end_279) {
                        if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                          _cursor_277 = _cursor_277 + 1 | 0;
                          _accept_state_282 = 6;
                          _match_end_283 = _cursor_277;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_282 = 7;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_311 = _scanner_data_280.str.charCodeAt(_cursor_277);
                _cursor_277 = _cursor_277 + 1 | 0;
                if (_next_char_311 < 45) {
                  if (_next_char_311 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_311 > 45) {
                    if (_next_char_311 >= 48 && _next_char_311 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_282 = 7;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                const _next_char_310 = _scanner_data_280.str.charCodeAt(_cursor_277);
                _cursor_277 = _cursor_277 + 1 | 0;
                if (_next_char_310 >= 48 && _next_char_310 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_284 = _tag_0_297;
            _accept_state_282 = 2;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              const _next_char_314 = _scanner_data_280.str.charCodeAt(_cursor_277);
              _cursor_277 = _cursor_277 + 1 | 0;
              if (_next_char_314 >= 48 && _next_char_314 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_282 = 5;
        _match_end_283 = _cursor_277;
        if (_cursor_277 < _input_end_279) {
          if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
            _cursor_277 = _cursor_277 + 1 | 0;
            _accept_state_282 = 5;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                _cursor_277 = _cursor_277 + 1 | 0;
                _accept_state_282 = 5;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                    _cursor_277 = _cursor_277 + 1 | 0;
                    _accept_state_282 = 8;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_282 = 9;
      _match_end_283 = _cursor_277;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_282 = 5;
    _match_end_283 = _cursor_277;
    if (_cursor_277 < _input_end_279) {
      if (_scanner_data_280.str.charCodeAt(_cursor_277) === 97) {
        _cursor_277 = _cursor_277 + 1 | 0;
        _accept_state_282 = 5;
        _match_end_283 = _cursor_277;
        if (_cursor_277 < _input_end_279) {
          if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
            _cursor_277 = _cursor_277 + 1 | 0;
            _accept_state_282 = 5;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              if (_scanner_data_280.str.charCodeAt(_cursor_277) === 115) {
                _cursor_277 = _cursor_277 + 1 | 0;
                _accept_state_282 = 5;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                    _cursor_277 = _cursor_277 + 1 | 0;
                    _accept_state_282 = 10;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_282;
  switch (_bind) {
    case 9: {
      const _p = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_284;
      const num_end = _match_end_283;
      const _p$4 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_278 - _scanner_data_start_281 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_640 = ctx.input;
  const _scanner_data_start_641 = _scanner_data_640.start;
  const _scan_cursor_651 = ctx.offset;
  if (_scan_cursor_651 >>> 0 > (_scanner_data_640.end - _scanner_data_640.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_637 = _scanner_data_start_641 + _scan_cursor_651 | 0;
  const _input_end_639 = _scanner_data_start_641 + (_scanner_data_640.end - _scanner_data_640.start | 0) | 0;
  const _start_638 = _cursor_637;
  let _accept_state_642 = -1;
  let _match_end_643 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_637 < _input_end_639) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_649 = _scanner_data_640.str.charCodeAt(_cursor_637);
          _cursor_637 = _cursor_637 + 1 | 0;
          if (_next_char_649 < 32) {
            if (_next_char_649 < 11) {
              if (_next_char_649 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_649 > 12) {
                if (_next_char_649 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_649 > 32) {
              if (_next_char_649 < 35) {
                if (_next_char_649 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_649 > 56319) {
                  if (_next_char_649 < 57344) {
                    _accept_state_642 = 0;
                    _match_end_643 = _cursor_637;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_637 < _input_end_639) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_647 = _scanner_data_640.str.charCodeAt(_cursor_637);
              _cursor_637 = _cursor_637 + 1 | 0;
              if (_next_char_647 < 14) {
                if (_next_char_647 < 11) {
                  if (_next_char_647 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_647 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_647 > 31) {
                  if (_next_char_647 < 34) {
                    if (_next_char_647 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_647 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_642 = 1;
    _match_end_643 = _cursor_637;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_642;
  switch (_bind) {
    case 1: {
      const _p = _match_end_643 - _scanner_data_start_641 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_638 - _scanner_data_start_641 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_674 = ctx.input;
  const _scanner_data_start_675 = _scanner_data_674.start;
  const _scan_cursor_685 = ctx.offset;
  if (_scan_cursor_685 >>> 0 > (_scanner_data_674.end - _scanner_data_674.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_671 = _scanner_data_start_675 + _scan_cursor_685 | 0;
  const _input_end_673 = _scanner_data_start_675 + (_scanner_data_674.end - _scanner_data_674.start | 0) | 0;
  const _start_672 = _cursor_671;
  let _accept_state_676 = -1;
  let _match_end_677 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_671 < _input_end_673) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_683 = _scanner_data_674.str.charCodeAt(_cursor_671);
          _cursor_671 = _cursor_671 + 1 | 0;
          if (_next_char_683 < 32) {
            if (_next_char_683 < 11) {
              if (_next_char_683 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_683 > 12) {
                if (_next_char_683 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_683 > 32) {
              if (_next_char_683 < 59) {
                if (_next_char_683 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_683 > 56319) {
                  if (_next_char_683 < 57344) {
                    _accept_state_676 = 0;
                    _match_end_677 = _cursor_671;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_671 < _input_end_673) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_681 = _scanner_data_674.str.charCodeAt(_cursor_671);
              _cursor_671 = _cursor_671 + 1 | 0;
              if (_next_char_681 < 14) {
                if (_next_char_681 < 11) {
                  if (_next_char_681 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_681 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_681 > 31) {
                  if (_next_char_681 < 58) {
                    if (_next_char_681 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_681 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_676 = 1;
    _match_end_677 = _cursor_671;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_676;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_677 - _scanner_data_start_675 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_672 - _scanner_data_start_675 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(_vec, value$2);
          const _scanner_data_524 = ctx.input;
          const _scanner_data_start_525 = _scanner_data_524.start;
          const _scan_cursor_536 = ctx.offset;
          if (_scan_cursor_536 >>> 0 > (_scanner_data_524.end - _scanner_data_524.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_521 = _scanner_data_start_525 + _scan_cursor_536 | 0;
          const _input_end_523 = _scanner_data_start_525 + (_scanner_data_524.end - _scanner_data_524.start | 0) | 0;
          const _start_522 = _cursor_521;
          let _accept_state_526 = -1;
          let _match_end_527 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_521 < _input_end_523) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_534 = _scanner_data_524.str.charCodeAt(_cursor_521);
                    _cursor_521 = _cursor_521 + 1 | 0;
                    if (_next_char_534 < 33) {
                      if (_next_char_534 < 13) {
                        if (_next_char_534 >= 9 && _next_char_534 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_534 > 13) {
                          if (_next_char_534 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_534 > 43) {
                        if (_next_char_534 < 94) {
                          if (_next_char_534 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_534 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_534 > 56319) {
                            if (_next_char_534 < 57344) {
                              _accept_state_526 = 0;
                              _match_end_527 = _cursor_521;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_521 < _input_end_523) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_532 = _scanner_data_524.str.charCodeAt(_cursor_521);
                        _cursor_521 = _cursor_521 + 1 | 0;
                        if (_next_char_532 < 32) {
                          if (_next_char_532 < 11) {
                            if (_next_char_532 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_532 > 12) {
                              if (_next_char_532 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_532 > 32) {
                            if (_next_char_532 < 45) {
                              if (_next_char_532 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_532 > 92) {
                                if (_next_char_532 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_526 = 1;
              _match_end_527 = _cursor_521;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_526 = 2;
            _match_end_527 = _cursor_521;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_526;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_527 - _scanner_data_start_525 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_527 - _scanner_data_start_525 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_522 - _scanner_data_start_525 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_562 = ctx.input;
          const _scanner_data_start_563 = _scanner_data_562.start;
          const _scan_cursor_574 = ctx.offset;
          if (_scan_cursor_574 >>> 0 > (_scanner_data_562.end - _scanner_data_562.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_559 = _scanner_data_start_563 + _scan_cursor_574 | 0;
          const _input_end_561 = _scanner_data_start_563 + (_scanner_data_562.end - _scanner_data_562.start | 0) | 0;
          const _start_560 = _cursor_559;
          let _accept_state_564 = -1;
          let _match_end_565 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_559 < _input_end_561) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_572 = _scanner_data_562.str.charCodeAt(_cursor_559);
                    _cursor_559 = _cursor_559 + 1 | 0;
                    if (_next_char_572 < 33) {
                      if (_next_char_572 < 13) {
                        if (_next_char_572 >= 9 && _next_char_572 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_572 > 13) {
                          if (_next_char_572 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_572 > 43) {
                        if (_next_char_572 < 126) {
                          if (_next_char_572 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_572 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_572 > 56319) {
                            if (_next_char_572 < 57344) {
                              _accept_state_564 = 0;
                              _match_end_565 = _cursor_559;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_559 < _input_end_561) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_570 = _scanner_data_562.str.charCodeAt(_cursor_559);
                        _cursor_559 = _cursor_559 + 1 | 0;
                        if (_next_char_570 < 32) {
                          if (_next_char_570 < 11) {
                            if (_next_char_570 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_570 > 12) {
                              if (_next_char_570 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_570 > 32) {
                            if (_next_char_570 < 45) {
                              if (_next_char_570 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_570 > 124) {
                                if (_next_char_570 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_564 = 1;
              _match_end_565 = _cursor_559;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_564 = 2;
            _match_end_565 = _cursor_559;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_564;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_565 - _scanner_data_start_563 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_565 - _scanner_data_start_563 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_560 - _scanner_data_start_563 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(vec, value);
    const _scanner_data_604 = ctx.input;
    const _scanner_data_start_605 = _scanner_data_604.start;
    const _scan_cursor_616 = ctx.offset;
    if (_scan_cursor_616 >>> 0 > (_scanner_data_604.end - _scanner_data_604.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_601 = _scanner_data_start_605 + _scan_cursor_616 | 0;
    const _input_end_603 = _scanner_data_start_605 + (_scanner_data_604.end - _scanner_data_604.start | 0) | 0;
    const _start_602 = _cursor_601;
    let _accept_state_606 = -1;
    let _match_end_607 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_601 < _input_end_603) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_614 = _scanner_data_604.str.charCodeAt(_cursor_601);
              _cursor_601 = _cursor_601 + 1 | 0;
              if (_next_char_614 < 33) {
                if (_next_char_614 < 13) {
                  if (_next_char_614 >= 9 && _next_char_614 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_614 > 13) {
                    if (_next_char_614 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_614 > 43) {
                  if (_next_char_614 < 94) {
                    if (_next_char_614 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_614 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_614 > 56319) {
                      if (_next_char_614 < 57344) {
                        _accept_state_606 = 0;
                        _match_end_607 = _cursor_601;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_601 < _input_end_603) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_612 = _scanner_data_604.str.charCodeAt(_cursor_601);
                  _cursor_601 = _cursor_601 + 1 | 0;
                  if (_next_char_612 < 32) {
                    if (_next_char_612 < 11) {
                      if (_next_char_612 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_612 > 12) {
                        if (_next_char_612 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_612 > 32) {
                      if (_next_char_612 < 45) {
                        if (_next_char_612 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_612 > 92) {
                          if (_next_char_612 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_606 = 1;
        _match_end_607 = _cursor_601;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_606 = 2;
      _match_end_607 = _cursor_601;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_606;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_607 - _scanner_data_start_605 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_607 - _scanner_data_start_605 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_602 - _scanner_data_start_605 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_713 = ctx.input;
    const _scanner_data_start_714 = _scanner_data_713.start;
    const _scan_cursor_725 = ctx.offset;
    if (_scan_cursor_725 >>> 0 > (_scanner_data_713.end - _scanner_data_713.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_710 = _scanner_data_start_714 + _scan_cursor_725 | 0;
    const _input_end_712 = _scanner_data_start_714 + (_scanner_data_713.end - _scanner_data_713.start | 0) | 0;
    const _start_711 = _cursor_710;
    let _accept_state_715 = -1;
    let _match_end_716 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_710 < _input_end_712) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_723 = _scanner_data_713.str.charCodeAt(_cursor_710);
              _cursor_710 = _cursor_710 + 1 | 0;
              if (_next_char_723 < 33) {
                if (_next_char_723 < 13) {
                  if (_next_char_723 >= 9 && _next_char_723 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_723 > 13) {
                    if (_next_char_723 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_723 > 43) {
                  if (_next_char_723 < 126) {
                    if (_next_char_723 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_723 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_723 > 56319) {
                      if (_next_char_723 < 57344) {
                        _accept_state_715 = 0;
                        _match_end_716 = _cursor_710;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_710 < _input_end_712) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_721 = _scanner_data_713.str.charCodeAt(_cursor_710);
                  _cursor_710 = _cursor_710 + 1 | 0;
                  if (_next_char_721 < 32) {
                    if (_next_char_721 < 11) {
                      if (_next_char_721 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_721 > 12) {
                        if (_next_char_721 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_721 > 32) {
                      if (_next_char_721 < 45) {
                        if (_next_char_721 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_721 > 124) {
                          if (_next_char_721 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_715 = 1;
        _match_end_716 = _cursor_710;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_715 = 2;
      _match_end_716 = _cursor_710;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_715;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_716 - _scanner_data_start_714 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_716 - _scanner_data_start_714 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_711 - _scanner_data_start_714 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPC14json12need__escape(str, escape_slash) {
  return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  if (!_M0FPC14json12need__escape(str, escape_slash)) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  const _bind = str.length;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const run_start = _tmp$2;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        _tmp = i + 1 | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
      return;
    }
  }
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FP211zhanshishan9liwenjson6is__ws(u) {
  const n = u;
  if (n === 32 || (n === 9 || (n === 10 || (n === 13 || (n === 65279 || n === 160))))) {
    return true;
  }
  if (n >= 8192 && n <= 8202) {
    return true;
  }
  return n === 5760 || (n === 8232 || (n === 8233 || (n === 8239 || (n === 8287 || n === 12288))));
}
function _M0FP211zhanshishan9liwenjson14is__hex__digit(u) {
  const n = u;
  return n >= 48 && n <= 57 || (n >= 65 && n <= 70 || n >= 97 && n <= 102);
}
function _M0FP211zhanshishan9liwenjson10hex__value(u) {
  const n = u;
  return n >= 48 && n <= 57 ? n - 48 | 0 : n >= 65 && n <= 70 ? (n - 65 | 0) + 10 | 0 : (n - 97 | 0) + 10 | 0;
}
function _M0FP211zhanshishan9liwenjson15is__ident__char(u) {
  const n = u;
  if (n < 128) {
    return n >= 48 && n <= 57 || (n >= 65 && n <= 90 || (n >= 97 && n <= 122 || (n === 95 || (n === 36 || (n === 43 || (n === 45 || n === 46))))));
  }
  if (n >= 55296 && n <= 57343) {
    return false;
  }
  if (_M0FP211zhanshishan9liwenjson6is__ws(u)) {
    return false;
  }
  switch (n) {
    case 8216: {
      return false;
    }
    case 8217: {
      return false;
    }
    case 8220: {
      return false;
    }
    case 8221: {
      return false;
    }
    default: {
      return true;
    }
  }
}
function _M0FP211zhanshishan9liwenjson15is__quote__open(u) {
  const n = u;
  return n === 34 || (n === 39 || (n === 8220 || n === 8216));
}
function _M0FP211zhanshishan9liwenjson13str__kind__of(u) {
  const n = u;
  return n === 34 ? 0 : n === 39 ? 1 : n === 8220 ? 2 : 3;
}
function _M0FP211zhanshishan9liwenjson11closes__str(kind, u) {
  const n = u;
  switch (kind) {
    case 0: {
      return n === 34;
    }
    case 1: {
      return n === 39;
    }
    case 2: {
      return n === 8221 || n === 34;
    }
    default: {
      return n === 8217 || n === 39;
    }
  }
}
function _M0FP211zhanshishan9liwenjson25is__well__formed__unicode(s) {
  let i = 0;
  while (true) {
    if (i < s.length) {
      const _tmp = i;
      const _p = _tmp >>> 0 < s.length ? s.charCodeAt(_tmp) : $oob();
      const _p$2 = _p;
      if (_p$2 >= 55296 && _p$2 <= 56319) {
        let _tmp$2;
        if ((i + 1 | 0) >= s.length) {
          _tmp$2 = true;
        } else {
          const _tmp$3 = i + 1 | 0;
          const _p$3 = _tmp$3 >>> 0 < s.length ? s.charCodeAt(_tmp$3) : $oob();
          const _p$4 = _p$3;
          _tmp$2 = !(_p$4 >= 56320 && _p$4 <= 57343);
        }
        if (_tmp$2) {
          return false;
        }
        i = i + 2 | 0;
      } else {
        const _tmp$2 = i;
        const _p$3 = _tmp$2 >>> 0 < s.length ? s.charCodeAt(_tmp$2) : $oob();
        const _p$4 = _p$3;
        if (_p$4 >= 56320 && _p$4 <= 57343) {
          return false;
        }
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson12ascii__lower(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < s.length) {
      const n = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      if (n >= 65 && n <= 90) {
        const _bind = _M0MPC13int3Int8to__char(n + 32 | 0);
        if (_bind === -1) {
        } else {
          const _Some = _bind;
          const _c = _Some;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _c);
        }
      } else {
        const _bind = _M0MPC16uint166UInt168to__char(i >>> 0 < s.length ? s.charCodeAt(i) : $oob());
        if (_bind === -1) {
        } else {
          const _Some = _bind;
          const _c = _Some;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _c);
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson18is__number__shaped(text) {
  const n = text.length;
  if (n === 0) {
    return false;
  }
  const first = 0 >>> 0 < text.length ? text.charCodeAt(0) : $oob();
  if (!(first === 43 || (first === 45 || (first === 46 || first >= 48 && first <= 57)))) {
    return false;
  }
  let i = 0;
  let _tmp;
  const _p = i;
  if ((_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 43) {
    _tmp = true;
  } else {
    const _p$2 = i;
    _tmp = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 45;
  }
  if (_tmp) {
    i = i + 1 | 0;
  }
  while (true) {
    let _tmp$2;
    if (i < n) {
      const _tmp$3 = i;
      const _p$2 = _tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob();
      const _p$3 = _p$2;
      _tmp$2 = _p$3 >= 48 && _p$3 <= 57;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (i < n) {
    const _p$2 = i;
    _tmp$2 = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    i = i + 1 | 0;
    while (true) {
      let _tmp$3;
      if (i < n) {
        const _tmp$4 = i;
        const _p$2 = _tmp$4 >>> 0 < text.length ? text.charCodeAt(_tmp$4) : $oob();
        const _p$3 = _p$2;
        _tmp$3 = _p$3 >= 48 && _p$3 <= 57;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let _tmp$3;
  if (i < n) {
    let _tmp$4;
    const _p$2 = i;
    if ((_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 101) {
      _tmp$4 = true;
    } else {
      const _p$3 = i;
      _tmp$4 = (_p$3 >>> 0 < text.length ? text.charCodeAt(_p$3) : $oob()) === 69;
    }
    _tmp$3 = _tmp$4;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    i = i + 1 | 0;
    let _tmp$4;
    if (i < n) {
      let _tmp$5;
      const _p$2 = i;
      if ((_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 43) {
        _tmp$5 = true;
      } else {
        const _p$3 = i;
        _tmp$5 = (_p$3 >>> 0 < text.length ? text.charCodeAt(_p$3) : $oob()) === 45;
      }
      _tmp$4 = _tmp$5;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      i = i + 1 | 0;
    }
    while (true) {
      let _tmp$5;
      if (i < n) {
        const _tmp$6 = i;
        const _p$2 = _tmp$6 >>> 0 < text.length ? text.charCodeAt(_tmp$6) : $oob();
        const _p$3 = _p$2;
        _tmp$5 = _p$3 >= 48 && _p$3 <= 57;
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return i === n;
}
function _M0FP211zhanshishan9liwenjson28number__repair__loses__value(text) {
  const n = text.length;
  let i = 0;
  let _tmp;
  if (i < n) {
    let _tmp$2;
    const _p = i;
    if ((_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 43) {
      _tmp$2 = true;
    } else {
      const _p$2 = i;
      _tmp$2 = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 45;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    i = i + 1 | 0;
  }
  while (true) {
    let _tmp$2;
    if (i < n) {
      const _tmp$3 = i;
      const _p = _tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob();
      const _p$2 = _p;
      _tmp$2 = _p$2 >= 48 && _p$2 <= 57;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (i < n) {
    const _p = i;
    _tmp$2 = (_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    i = i + 1 | 0;
    while (true) {
      let _tmp$3;
      if (i < n) {
        const _tmp$4 = i;
        const _p = _tmp$4 >>> 0 < text.length ? text.charCodeAt(_tmp$4) : $oob();
        const _p$2 = _p;
        _tmp$3 = _p$2 >= 48 && _p$2 <= 57;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let _tmp$3;
  if (i < n) {
    let _tmp$4;
    const _p = i;
    if ((_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 101) {
      _tmp$4 = true;
    } else {
      const _p$2 = i;
      _tmp$4 = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 69;
    }
    _tmp$3 = _tmp$4;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    i = i + 1 | 0;
    let _tmp$4;
    if (i < n) {
      let _tmp$5;
      const _p = i;
      if ((_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 43) {
        _tmp$5 = true;
      } else {
        const _p$2 = i;
        _tmp$5 = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 45;
      }
      _tmp$4 = _tmp$5;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      i = i + 1 | 0;
    }
    const digits_start = i;
    while (true) {
      let _tmp$5;
      if (i < n) {
        const _tmp$6 = i;
        const _p = _tmp$6 >>> 0 < text.length ? text.charCodeAt(_tmp$6) : $oob();
        const _p$2 = _p;
        _tmp$5 = _p$2 >= 48 && _p$2 <= 57;
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return i === digits_start;
  }
  return false;
}
function _M0FP211zhanshishan9liwenjson17normalize__number(text) {
  const n = text.length;
  if (n === 0) {
    return undefined;
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  let neg = false;
  const _p = i;
  if ((_p >>> 0 < text.length ? text.charCodeAt(_p) : $oob()) === 43) {
    i = i + 1 | 0;
  } else {
    const _p$2 = i;
    if ((_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 45) {
      neg = true;
      i = i + 1 | 0;
    }
  }
  const int_start = i;
  while (true) {
    let _tmp;
    if (i < n) {
      const _tmp$2 = i;
      const _p$2 = _tmp$2 >>> 0 < text.length ? text.charCodeAt(_tmp$2) : $oob();
      const _p$3 = _p$2;
      _tmp = _p$3 >= 48 && _p$3 <= 57;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const int_end = i;
  const int_len = int_end - int_start | 0;
  let j = int_start;
  while (true) {
    let _tmp;
    if (j < (int_end - 1 | 0)) {
      const _p$2 = j;
      _tmp = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 48;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let has_frac = false;
  let frac_start = 0;
  let frac_end = 0;
  let _tmp;
  if (i < n) {
    const _p$2 = i;
    _tmp = (_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 46;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const fs = i + 1 | 0;
    let k = fs;
    while (true) {
      let _tmp$2;
      if (k < n) {
        const _tmp$3 = k;
        const _p$2 = _tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob();
        const _p$3 = _p$2;
        _tmp$2 = _p$3 >= 48 && _p$3 <= 57;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        k = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (k > fs) {
      has_frac = true;
      frac_start = fs;
      frac_end = k;
      i = k;
    } else {
      i = i + 1 | 0;
    }
  }
  let has_exp = false;
  let exp_start = 0;
  let exp_end = 0;
  let _tmp$2;
  if (i < n) {
    let _tmp$3;
    const _p$2 = i;
    if ((_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 101) {
      _tmp$3 = true;
    } else {
      const _p$3 = i;
      _tmp$3 = (_p$3 >>> 0 < text.length ? text.charCodeAt(_p$3) : $oob()) === 69;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    const es = i;
    let k = i + 1 | 0;
    let _tmp$3;
    if (k < n) {
      let _tmp$4;
      const _p$2 = k;
      if ((_p$2 >>> 0 < text.length ? text.charCodeAt(_p$2) : $oob()) === 43) {
        _tmp$4 = true;
      } else {
        const _p$3 = k;
        _tmp$4 = (_p$3 >>> 0 < text.length ? text.charCodeAt(_p$3) : $oob()) === 45;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      k = k + 1 | 0;
    }
    const ds = k;
    while (true) {
      let _tmp$4;
      if (k < n) {
        const _tmp$5 = k;
        const _p$2 = _tmp$5 >>> 0 < text.length ? text.charCodeAt(_tmp$5) : $oob();
        const _p$3 = _p$2;
        _tmp$4 = _p$3 >= 48 && _p$3 <= 57;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        k = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (k > ds) {
      has_exp = true;
      exp_start = es;
      exp_end = k;
      i = k;
    } else {
      i = k;
    }
  }
  if (i < n) {
    return undefined;
  }
  if (int_len === 0 && !has_frac) {
    return undefined;
  }
  if (neg) {
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 45);
  }
  if (int_len === 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 48);
  } else {
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(sb, text, j, int_end - j | 0);
  }
  if (has_frac) {
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 46);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(sb, text, frac_start, frac_end - frac_start | 0);
  }
  if (has_exp) {
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(sb, text, exp_start, exp_end - exp_start | 0);
  }
  return sb.val;
}
function _M0MP211zhanshishan9liwenjson14ReadinessEvent4kind(self) {
  switch (self.$tag) {
    case 0: {
      return "field_ready";
    }
    case 1: {
      return "field_invalid";
    }
    case 2: {
      return "field_rejected";
    }
    case 3: {
      return "field_incomplete";
    }
    case 4: {
      return "root_ready";
    }
    case 5: {
      return "root_invalid";
    }
    default: {
      return "field_missing";
    }
  }
}
function _M0MP211zhanshishan9liwenjson14ReadinessEvent4path(self) {
  switch (self.$tag) {
    case 0: {
      const _FieldReady = self;
      return _FieldReady._0;
    }
    case 1: {
      const _FieldInvalid = self;
      return _FieldInvalid._0;
    }
    case 2: {
      const _FieldRejected = self;
      return _FieldRejected._0;
    }
    case 3: {
      const _FieldIncomplete = self;
      return _FieldIncomplete._0;
    }
    case 6: {
      const _FieldMissing = self;
      return _FieldMissing._0;
    }
    case 4: {
      return "";
    }
    default: {
      return "";
    }
  }
}
function _M0FP211zhanshishan9liwenjson10hex__digit(n) {
  return n < 10 ? 48 + n | 0 : 97 + (n - 10 | 0) | 0;
}
function _M0FP211zhanshishan9liwenjson12json__escape(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const n = _decoded_char;
      if (n === 34) {
        const _p = "\\\"";
        sb.val = `${sb.val}${_p}`;
      } else {
        if (n === 92) {
          const _p = "\\\\";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (n === 10) {
            const _p = "\\n";
            sb.val = `${sb.val}${_p}`;
          } else {
            if (n === 13) {
              const _p = "\\r";
              sb.val = `${sb.val}${_p}`;
            } else {
              if (n === 9) {
                const _p = "\\t";
                sb.val = `${sb.val}${_p}`;
              } else {
                if (n < 32) {
                  const _p = "\\u00";
                  sb.val = `${sb.val}${_p}`;
                  const hi = n >> 4;
                  const lo = n & 15;
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0FP211zhanshishan9liwenjson10hex__digit(hi));
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0FP211zhanshishan9liwenjson10hex__digit(lo));
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
                }
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0MP211zhanshishan9liwenjson14ReadinessEvent8to__json(self) {
  const k = `\"kind\":\"${_M0MP211zhanshishan9liwenjson14ReadinessEvent4kind(self)}\"`;
  switch (self.$tag) {
    case 0: {
      const _FieldReady = self;
      const _p = _FieldReady._0;
      return `{${k},\"path\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_p)}\"}`;
    }
    case 1: {
      const _FieldInvalid = self;
      const _p$2 = _FieldInvalid._0;
      const _e = _FieldInvalid._1;
      return `{${k},\"path\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_p$2)}\",\"expected\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_e)}\"}`;
    }
    case 2: {
      const _FieldRejected = self;
      const _p$3 = _FieldRejected._0;
      const _e$2 = _FieldRejected._1;
      const _got = _FieldRejected._2;
      return `{${k},\"path\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_p$3)}\",\"expected\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_e$2)}\",\"got\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_got)}\"}`;
    }
    case 3: {
      const _FieldIncomplete = self;
      const _p$4 = _FieldIncomplete._0;
      const _e$3 = _FieldIncomplete._1;
      return `{${k},\"path\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_p$4)}\",\"expected\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_e$3)}\"}`;
    }
    case 6: {
      const _FieldMissing = self;
      const _p$5 = _FieldMissing._0;
      const _e$4 = _FieldMissing._1;
      return `{${k},\"path\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_p$5)}\",\"expected\":\"${_M0FP211zhanshishan9liwenjson12json__escape(_e$4)}\"}`;
    }
    case 4: {
      return `{${k},\"path\":\"\"}`;
    }
    default: {
      const _RootInvalid = self;
      const _off = _RootInvalid._0;
      return `{${k},\"path\":\"\",\"offset\":${_M0MPC13int3Int18to__string_2einner(_off, 10)}}`;
    }
  }
}
function _M0FP211zhanshishan9liwenjson17copy__json__shell(v) {
  switch (v.$tag) {
    case 5: {
      const _p = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      return new _M0DTPC14json4Json5Array(_p);
    }
    case 6: {
      const _bind = [];
      const _p$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
      return new _M0DTPC14json4Json6Object(_p$2);
    }
    default: {
      return v;
    }
  }
}
function _M0FP211zhanshishan9liwenjson16copy__json__step(src, dst, work) {
  switch (src.$tag) {
    case 5: {
      const _Array = src;
      const _items = _Array._0;
      if (dst.$tag === 5) {
        const _Array$2 = dst;
        const _out = _Array$2._0;
        const _bind = _items.len;
        const _bind$2 = _items.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            const item = _bind$2[_];
            const child = _M0FP211zhanshishan9liwenjson17copy__json__shell(item);
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(_out, child);
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, { _0: item, _1: child });
            _tmp = _ + 1 | 0;
            continue;
          } else {
            return;
          }
        }
      } else {
        return;
      }
    }
    case 6: {
      const _Object = src;
      const _map = _Object._0;
      if (dst.$tag === 6) {
        const _Object$2 = dst;
        const _out = _Object$2._0;
        const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_map);
        while (true) {
          const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
          if (_bind === undefined) {
            return;
          } else {
            const _Some = _bind;
            const _x = _Some;
            const _k = _x._0;
            const _item = _x._1;
            const child = _M0FP211zhanshishan9liwenjson17copy__json__shell(_item);
            _M0MPB3Map3setGsRPC14json4JsonE(_out, _k, child);
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, { _0: _item, _1: child });
            continue;
          }
        }
      } else {
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0FP211zhanshishan9liwenjson10copy__json(v) {
  const root = _M0FP211zhanshishan9liwenjson17copy__json__shell(v);
  const work = new _M0TPB5ArrayGURPC14json4JsonRPC14json4JsonEE([{ _0: v, _1: root }], 1);
  while (true) {
    if (work.len > 0) {
      const _bind = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      const _src = _bind._0;
      const _dst = _bind._1;
      _M0FP211zhanshishan9liwenjson16copy__json__step(_src, _dst, work);
      continue;
    } else {
      break;
    }
  }
  return root;
}
function _M0FP211zhanshishan9liwenjson21decided__by__children(decl) {
  switch (decl.$tag) {
    case 7: {
      const _Obj = decl;
      const _members = _Obj._0;
      const _bind = _members.len;
      const _bind$2 = _members.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const m = _bind$2[_];
          if (m.required) {
            return true;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    case 8: {
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0FP211zhanshishan9liwenjson17path__is__pointer(path) {
  return path.length > 0 && (0 >>> 0 < path.length ? path.charCodeAt(0) : $oob()) === 47;
}
function _M0FP211zhanshishan9liwenjson20path__unescape__step(step) {
  return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(step, _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3411, _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3412), _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3413, _M0FP211zhanshishan9liwenjson20path__unescape__stepN6recordS3414);
}
function _M0FP211zhanshishan9liwenjson20path__pointer__steps(path) {
  const out = new _M0TPB5ArrayGsE([], 0);
  let first = true;
  const _it = _M0MPC16string6String5split(path, _M0FP211zhanshishan9liwenjson20path__pointer__stepsN6recordS3416);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      if (first) {
        first = false;
      } else {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, _M0FP211zhanshishan9liwenjson20path__unescape__step(_M0MPC16string10StringView9to__owned(_part)));
      }
      continue;
    }
  }
  return out;
}
function _M0FP211zhanshishan9liwenjson11path__texts(path) {
  if (path === "") {
    return new _M0TPB5ArrayGsE([], 0);
  }
  if (_M0FP211zhanshishan9liwenjson17path__is__pointer(path)) {
    return _M0FP211zhanshishan9liwenjson20path__pointer__steps(path);
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPC16string6String5split(path, _M0FP211zhanshishan9liwenjson11path__textsN6recordS3425);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, _M0MPC16string10StringView9to__owned(_part));
      continue;
    }
  }
  return out;
}
function _M0FP211zhanshishan9liwenjson19path__key__segments(path) {
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson11PathSegmentE([], 0);
  const _bind = _M0FP211zhanshishan9liwenjson11path__texts(path);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const step = _bind$3[_];
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0DTP211zhanshishan9liwenjson11PathSegment3Key(step));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP211zhanshishan9liwenjson7RuleSet3all() {
  const flags = new _M0TPB5ArrayGbE([], 0);
  let _tmp = 0;
  while (true) {
    const _i = _tmp;
    if (_i <= 22) {
      _M0MPC15array5Array4pushGbE(flags, true);
      _tmp = _i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP211zhanshishan9liwenjson7RuleSet(flags);
}
function _M0MP211zhanshishan9liwenjson7Options7default() {
  return new _M0TP211zhanshishan9liwenjson7Options(0, 512, 67108864, 16777216, 65536, 0, 0, 0, 0, true, true, true, false, false, 0, _M0MP211zhanshishan9liwenjson7RuleSet3all(), 0, 10000, 2, false, false, 67108864);
}
function _M0MP211zhanshishan9liwenjson7Options8validate(self) {
  if (self.max_depth <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_depth must be a positive integer"));
  }
  if (self.max_depth > 1048576) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption(`max_depth must not exceed ${_M0MPC13int3Int18to__string_2einner(1048576, 10)}; deeper values are refused rather than parsed`));
  }
  if (self.max_input_len <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_input_len must be a positive integer"));
  }
  if (self.max_token_len <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_token_len must be a positive integer"));
  }
  if (self.max_prose_buffer <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_prose_buffer must be a positive integer"));
  }
  if (self.indent < 0 || self.indent > 64) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption(`indent must be within 0..${_M0MPC13int3Int18to__string_2einner(64, 10)}; larger indents are refused rather than rendered`));
  }
  if (self.max_output_len <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_output_len must be a positive integer"));
  }
  if (self.max_repairs <= 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("max_repairs must be a positive integer"));
  }
  if (self.collect_deltas) {
    const _bind = self.duplicate_keys;
    if (_bind === 1) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("collect_deltas requires duplicate_keys KeepLast or AsError: KeepFirst drops a value whose container was already announced"));
    }
    const _bind$2 = self.incomplete_number;
    if (_bind$2 === 1) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("collect_deltas requires incomplete_number Drop: an unfinished number cannot be streamed as a delta"));
    } else {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
  } else {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
}
function _M0FP211zhanshishan9liwenjson10new__frame(kind, start, synthetic) {
  let _tmp;
  if (kind === 0) {
    _tmp = 0;
  } else {
    _tmp = 4;
  }
  const _tmp$2 = _tmp;
  let _tmp$3;
  if (kind === 0) {
    _tmp$3 = undefined;
  } else {
    _tmp$3 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  }
  const _tmp$4 = _tmp$3;
  let _tmp$5;
  if (kind === 0) {
    const _bind = [];
    _tmp$5 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  } else {
    _tmp$5 = undefined;
  }
  return new _M0TP211zhanshishan9liwenjson5Frame(kind, _tmp$2, _tmp$4, _tmp$5, undefined, undefined, start, false, start, synthetic, false, -1, false);
}
function _M0MP211zhanshishan9liwenjson8DeltaLog3new() {
  return new _M0TP211zhanshishan9liwenjson8DeltaLog(new _M0TPB5ArrayGiE([-1], 1), new _M0TPB5ArrayGOsE([undefined], 1), new _M0TPB5ArrayGiE([0], 1), 0, 0, undefined, -1, false, new _M0TPB5ArrayGyE(new Uint8Array([]), 0), new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGORPC14json4JsonE([], 0), new _M0TPB5ArrayGsE([], 0));
}
function _M0FP211zhanshishan9liwenjson15delta__op__code(op) {
  switch (op) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0MP211zhanshishan9liwenjson8DeltaLog4push(self, op, at, pid, value, text) {
  _M0MPC15array5Array4pushGyE(self.ops, _M0FP211zhanshishan9liwenjson15delta__op__code(op));
  _M0MPC15array5Array4pushGiE(self.ats, at);
  _M0MPC15array5Array4pushGiE(self.path_ids, pid);
  _M0MPC15array5Array4pushGOsE(self.values, value);
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.texts, text);
}
function _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, op, pid, value, text) {
  const at = self.finishing ? self.pos_offset : self.pos_offset + 1 | 0;
  _M0MP211zhanshishan9liwenjson8DeltaLog4push(self.dlog, op, at, pid, value, text);
}
function _M0MP211zhanshishan9liwenjson6Engine4make(opts) {
  const start = _M0FP211zhanshishan9liwenjson4pos0N6recordS3451;
  const e = new _M0TP211zhanshishan9liwenjson6Engine(opts, 0, new _M0TPB5ArrayGRP211zhanshishan9liwenjson5FrameE([], 0), new _M0TPB5ArrayGsE([], 0), 0, 0, 0, 0, start, 0, start, _M0MPB13StringBuilder21StringBuilder_2einner(8), 0, _M0MPB13StringBuilder21StringBuilder_2einner(8), 0, 0, start, start, false, 0, 1, 1, _M0DTP211zhanshishan9liwenjson3Tok5TIdle__, start, undefined, new _M0TPB5ArrayGRP211zhanshishan9liwenjson6RepairE([], 0), false, false, _M0FP211zhanshishan9liwenjson4pos0N6recordS3451, 0, undefined, -1, start, 0, new _M0TPB5ArrayGkE([], 0), false, false, false, start, false, false, 0, 0, 0, 0, 0, 0, false, false, _M0MP211zhanshishan9liwenjson8DeltaLog3new(), 0, 0, 0);
  const _bind = opts.multi_root;
  if (_bind === 1) {
    const f = _M0FP211zhanshishan9liwenjson10new__frame(1, start, true);
    if (opts.collect_deltas) {
      f.path_id = 0;
      f.announced = true;
      const _p = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      _M0MP211zhanshishan9liwenjson6Engine11push__delta(e, 0, 0, new _M0DTPC14json4Json5Array(_p), "");
    }
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(e.stack, f);
  }
  return e;
}
function _M0MP211zhanshishan9liwenjson13PartialParser3new(options) {
  let opts;
  if (options === undefined) {
    opts = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    opts = _Some;
  }
  const _bind = _M0MP211zhanshishan9liwenjson7Options8validate(opts);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson13PartialParserRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson13PartialParser(_M0MP211zhanshishan9liwenjson6Engine4make(opts)));
}
function _M0MP211zhanshishan9liwenjson6Engine11parts__text(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = self.parts;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const part = _bind$3[_];
      sb.val = `${sb.val}${part}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson27number__repr__is__redundant(text) {
  const n = text.length;
  if (n === 0) {
    return false;
  }
  let i = 0;
  const _tmp = i;
  if ((_tmp >>> 0 < text.length ? text.charCodeAt(_tmp) : $oob()) === 45) {
    i = i + 1 | 0;
    if (i === n) {
      return false;
    }
  }
  const digits = n - i | 0;
  if (digits > 15) {
    return false;
  }
  let _tmp$2 = i;
  while (true) {
    const j = _tmp$2;
    if (j < n) {
      const c = j >>> 0 < text.length ? text.charCodeAt(j) : $oob();
      if (c < 48 || c > 57) {
        return false;
      }
      _tmp$2 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3;
  const _tmp$4 = i;
  if ((_tmp$4 >>> 0 < text.length ? text.charCodeAt(_tmp$4) : $oob()) === 48) {
    _tmp$3 = digits > 1 || i > 0;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    return false;
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson13build__number(text) {
  let d;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(text, 0, text.length));
      if (_bind.$tag === 1) {
        const _ok = _bind;
        d = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    d = 0;
  }
  if (_M0FP211zhanshishan9liwenjson27number__repr__is__redundant(text)) {
    const _p = undefined;
    return new _M0DTPC14json4Json6Number(d, _p);
  } else {
    const _p = text;
    return new _M0DTPC14json4Json6Number(d, _p);
  }
}
function _M0FP211zhanshishan9liwenjson13literal__kind(lower) {
  const n = lower.length;
  if (n === 0 || n > 9) {
    return 0;
  }
  if (lower === "true" || _M0MPC16string6String11has__prefix("true", new _M0TPC16string10StringView(lower, 0, lower.length))) {
    return 1;
  }
  if (lower === "false" || _M0MPC16string6String11has__prefix("false", new _M0TPC16string10StringView(lower, 0, lower.length))) {
    return 2;
  }
  if (lower === "null" || (lower === "none" || (lower === "undefined" || (_M0MPC16string6String11has__prefix("null", new _M0TPC16string10StringView(lower, 0, lower.length)) || (_M0MPC16string6String11has__prefix("none", new _M0TPC16string10StringView(lower, 0, lower.length)) || _M0MPC16string6String11has__prefix("undefined", new _M0TPC16string10StringView(lower, 0, lower.length))))))) {
    return 3;
  }
  return 0;
}
function _M0MP211zhanshishan9liwenjson6Engine13pending__bare(self) {
  const _bind = self.opts.incomplete_number;
  if (_bind === 0) {
    return undefined;
  }
  const _p = self.bare;
  const text = _p.val;
  if (text.length === 0) {
    return undefined;
  }
  const lower = _M0FP211zhanshishan9liwenjson12ascii__lower(text);
  let _tmp;
  const _bind$2 = _M0FP211zhanshishan9liwenjson13literal__kind(lower);
  let _tmp$2;
  if (_bind$2 === 0) {
    _tmp$2 = true;
  } else {
    _tmp$2 = false;
  }
  if (!_tmp$2) {
    _tmp = true;
  } else {
    _tmp = lower === "nan" || (lower === "infinity" || lower === "-infinity");
  }
  if (_tmp) {
    return undefined;
  }
  if (!_M0FP211zhanshishan9liwenjson18is__number__shaped(text)) {
    return undefined;
  }
  const _bind$3 = _M0FP211zhanshishan9liwenjson17normalize__number(text);
  if (_bind$3 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$3;
    const _txt = _Some;
    return _M0FP211zhanshishan9liwenjson13build__number(_txt);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine16pending__element(self) {
  const _bind = self.tok;
  switch (_bind.$tag) {
    case 1: {
      const _TStr = _bind;
      const _is_key = _TStr._1;
      if (_is_key) {
        return undefined;
      } else {
        const _p = _M0MP211zhanshishan9liwenjson6Engine11parts__text(self);
        return new _M0DTPC14json4Json6String(_p);
      }
    }
    case 2: {
      const _TStrPending = _bind;
      const _is_key$2 = _TStrPending._1;
      if (_is_key$2) {
        return undefined;
      } else {
        const _p = _M0MP211zhanshishan9liwenjson6Engine11parts__text(self);
        return new _M0DTPC14json4Json6String(_p);
      }
    }
    case 3: {
      const _TBare = _bind;
      const _kind = _TBare._0;
      if (_kind === 0) {
        return undefined;
      } else {
        return _M0MP211zhanshishan9liwenjson6Engine13pending__bare(self);
      }
    }
    default: {
      return undefined;
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine12completeness(self) {
  if (self.stack.len > 0) {
    return 1;
  }
  const _bind = self.root;
  if (_bind === undefined) {
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine16pending__element(self);
    return _bind$2 === undefined ? 0 : 1;
  } else {
    return 2;
  }
}
function _M0FP211zhanshishan9liwenjson12frame__items(f) {
  const _bind = f.items;
  if (_bind === undefined) {
    return new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0MP211zhanshishan9liwenjson6Engine10open__path(self) {
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson11PathSegmentE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.stack.len) {
      _L: {
        const _bind = self.stack;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const f = _bind.buf[i];
        if (f.synthetic) {
          break _L;
        }
        const _bind$2 = f.kind;
        if (_bind$2 === 0) {
          const _bind$3 = f.last_key;
          if (_bind$3 === undefined) {
          } else {
            const _Some = _bind$3;
            const _k = _Some;
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0DTP211zhanshishan9liwenjson11PathSegment3Key(_k));
          }
        } else {
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0DTP211zhanshishan9liwenjson11PathSegment5Index(_M0FP211zhanshishan9liwenjson12frame__items(f).len));
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211zhanshishan9liwenjson10frame__map(f) {
  const _bind = f.map;
  if (_bind === undefined) {
    const _bind$2 = [];
    return _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0MP211zhanshishan9liwenjson6Engine14partial__frame(self, i, elem) {
  const _bind = self.stack;
  if (i < 0 || i >= _bind.len) {
    $panic();
  }
  const f = _bind.buf[i];
  const _bind$2 = f.kind;
  if (_bind$2 === 1) {
    const items = _M0MPC15array5Array4copyGRPC14json4JsonE(_M0FP211zhanshishan9liwenjson12frame__items(f));
    if (elem === undefined) {
    } else {
      const _Some = elem;
      const _v = _Some;
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(items, _v);
    }
    return new _M0DTPC14json4Json5Array(items);
  } else {
    const map = _M0MPB3Map4copyGsRPC14json4JsonE(_M0FP211zhanshishan9liwenjson10frame__map(f));
    const _bind$3 = f.last_key;
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _k = _Some;
      _L: {
        _L$2: {
          const _bind$4 = f.ctx;
          if (_bind$4 === 1) {
            break _L$2;
          } else {
            const _bind$5 = f.ctx;
            if (_bind$5 === 2) {
              break _L$2;
            }
          }
          break _L;
        }
        if (elem === undefined) {
          const _bind$4 = self.opts.pending_key;
          if (_bind$4 === 1) {
            _M0MPB3Map3setGsRPC14json4JsonE(map, _k, _M0DTPC14json4Json4Null__);
          }
        } else {
          const _Some$2 = elem;
          const _v = _Some$2;
          _M0MPB3Map3setGsRPC14json4JsonE(map, _k, _v);
        }
      }
    }
    return new _M0DTPC14json4Json6Object(map);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine15snapshot__value(self) {
  if (self.stack.len === 0) {
    const _bind = self.root;
    if (_bind === undefined) {
      return _M0MP211zhanshishan9liwenjson6Engine16pending__element(self);
    } else {
      const _Some = _bind;
      const _v = _Some;
      return _v;
    }
  } else {
    const n = self.stack.len;
    let acc = undefined;
    let i = n - 1 | 0;
    while (true) {
      if (i >= 0) {
        const elem = i === (n - 1 | 0) ? _M0MP211zhanshishan9liwenjson6Engine16pending__element(self) : acc;
        acc = _M0MP211zhanshishan9liwenjson6Engine14partial__frame(self, i, elem);
        i = i - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return acc;
  }
}
function _M0MP211zhanshishan9liwenjson6Engine8snapshot(self) {
  const _bind = self.snap_cache;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _s = _Some;
    if (self.snap_cache_stamp === self.snap_stamp) {
      return _s;
    }
  }
  const s = new _M0TP211zhanshishan9liwenjson8Snapshot(_M0MP211zhanshishan9liwenjson6Engine15snapshot__value(self), _M0MP211zhanshishan9liwenjson6Engine12completeness(self), _M0MP211zhanshishan9liwenjson6Engine10open__path(self), self.exactness, self.ambiguous);
  self.snap_cache = s;
  self.snap_cache_stamp = self.snap_stamp;
  return s;
}
function _M0MP211zhanshishan9liwenjson13PartialParser8snapshot(self) {
  return _M0MP211zhanshishan9liwenjson6Engine8snapshot(self.engine);
}
function _M0FP211zhanshishan9liwenjson17path__index__step(step) {
  if (step.length === 0) {
    return -1;
  }
  if (step.length > 1 && (0 >>> 0 < step.length ? step.charCodeAt(0) : $oob()) === 48) {
    return -1;
  }
  let n = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < step.length) {
      const c = i >>> 0 < step.length ? step.charCodeAt(i) : $oob();
      if (c < 48 || c > 57) {
        return -1;
      }
      n = BigInt.asUintN(64, BigInt.asUintN(64, n * 10n) + BigInt.asUintN(64, BigInt(c - 48 | 0)));
      if (BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
        return -1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Number(BigInt.asIntN(32, n)) | 0;
}
function _M0MP211zhanshishan9liwenjson6Schema9structure(self) {
  let cur = self;
  let done = false;
  while (true) {
    if (!done) {
      const _bind = cur;
      if (_bind.$tag === 8) {
        const _Constrained = _bind;
        const _inner = _Constrained._0;
        cur = _inner;
      } else {
        done = true;
      }
      continue;
    } else {
      break;
    }
  }
  return cur;
}
function _M0MP211zhanshishan9liwenjson6Schema8at__path(self, path) {
  let cur = self;
  const _bind = _M0FP211zhanshishan9liwenjson11path__texts(path);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const step = _bind$3[_];
      const _bind$4 = _M0MP211zhanshishan9liwenjson6Schema9structure(cur);
      let _tmp$2;
      switch (_bind$4.$tag) {
        case 7: {
          const _Obj = _bind$4;
          const _members = _Obj._0;
          let next = undefined;
          const _bind$5 = _members.len;
          const _bind$6 = _members.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$5) {
              const m = _bind$6[_$2];
              if (m.key === step) {
                next = m.schema;
              }
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$7 = next;
          if (_bind$7 === undefined) {
            return undefined;
          } else {
            const _Some = _bind$7;
            _tmp$2 = _Some;
          }
          break;
        }
        case 6: {
          const _Arr = _bind$4;
          const _inner = _Arr._0;
          if (_M0FP211zhanshishan9liwenjson17path__index__step(step) < 0) {
            return undefined;
          }
          _tmp$2 = _inner;
          break;
        }
        default: {
          return undefined;
        }
      }
      cur = _tmp$2;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return cur;
}
function _M0MP211zhanshishan9liwenjson11Constraints9is__empty(self) {
  const _x = self.minimum;
  if (_x === undefined) {
    const _x$2 = self.exclusive_minimum;
    if (_x$2 === undefined) {
      const _x$3 = self.maximum;
      if (_x$3 === undefined) {
        const _x$4 = self.exclusive_maximum;
        if (_x$4 === undefined) {
          const _x$5 = self.min_length;
          if (_x$5 === undefined) {
            const _x$6 = self.max_length;
            if (_x$6 === undefined) {
              const _x$7 = self.enum_values;
              if (_x$7 === undefined) {
                const _x$8 = self.pattern;
                if (_x$8 === undefined) {
                  const _x$9 = self.additional_properties_closed;
                  if (_x$9 === false) {
                    return true;
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              } else {
                return false;
              }
            } else {
              return false;
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function _M0MP211zhanshishan9liwenjson3Dec4text(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp;
  if (self.negative) {
    const _p = self.digits;
    const _p$2 = "0";
    _tmp = !(_p === _p$2);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 45);
  }
  const len = self.digits.length;
  if (self.digits === "0") {
    const _p = "0";
    sb.val = `${sb.val}${_p}`;
    return sb.val;
  }
  const point = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(len)) + BigInt.asUintN(64, BigInt(self.exp)));
  if (self.exp >= 0 && BigInt.asIntN(64, point) <= BigInt.asIntN(64, 21n)) {
    const _p = self.digits;
    sb.val = `${sb.val}${_p}`;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < self.exp) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 48);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (self.exp < 0 && (BigInt.asIntN(64, point) > BigInt.asIntN(64, 0n) && len <= 21)) {
      const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.digits, 0, Number(BigInt.asIntN(32, point)) | 0));
      sb.val = `${sb.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 46);
      const _p$2 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.digits, Number(BigInt.asIntN(32, point)) | 0, undefined));
      sb.val = `${sb.val}${_p$2}`;
    } else {
      if (self.exp < 0 && (BigInt.asIntN(64, point) <= BigInt.asIntN(64, 0n) && (BigInt.asIntN(64, BigInt.asUintN(64, -point)) <= BigInt.asIntN(64, 21n) && len <= 21))) {
        const _p = "0.";
        sb.val = `${sb.val}${_p}`;
        let _tmp$2 = 0n;
        while (true) {
          const i = _tmp$2;
          if (BigInt.asIntN(64, i) < BigInt.asIntN(64, BigInt.asUintN(64, -point))) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 48);
            _tmp$2 = BigInt.asUintN(64, i + 1n);
            continue;
          } else {
            break;
          }
        }
        const _p$2 = self.digits;
        sb.val = `${sb.val}${_p$2}`;
      } else {
        const _tmp$2 = self.digits;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 0 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(0) : $oob());
        if (len > 1) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 46);
          const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.digits, 1, undefined));
          sb.val = `${sb.val}${_p}`;
        }
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 101);
        const _p = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, point - 1n), 10);
        sb.val = `${sb.val}${_p}`;
      }
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson24constraint__number__text(d) {
  return _M0MP211zhanshishan9liwenjson3Dec4text(d);
}
function _M0FP211zhanshishan9liwenjson20enum__literals__text(vs) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const _bind = vs.len;
  const _bind$2 = vs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, _M0MPC14json4Json17stringify_2einner(v, false, 0, undefined));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `[${_M0MPC15array5Array4joinGsE(parts, _M0FP211zhanshishan9liwenjson20enum__literals__textN6recordS3619)}]`;
}
function _M0MP211zhanshishan9liwenjson11Constraints4text(self) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const _bind = self.minimum;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _d = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `minimum:${_M0FP211zhanshishan9liwenjson24constraint__number__text(_d)}`);
  }
  const _bind$2 = self.exclusive_minimum;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _d = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `exclusiveMinimum:${_M0FP211zhanshishan9liwenjson24constraint__number__text(_d)}`);
  }
  const _bind$3 = self.maximum;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _d = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `maximum:${_M0FP211zhanshishan9liwenjson24constraint__number__text(_d)}`);
  }
  const _bind$4 = self.exclusive_maximum;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _d = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `exclusiveMaximum:${_M0FP211zhanshishan9liwenjson24constraint__number__text(_d)}`);
  }
  const _bind$5 = self.min_length;
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _n = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `minLength:${_M0MPC13int3Int18to__string_2einner(_n, 10)}`);
  }
  const _bind$6 = self.max_length;
  if (_bind$6 === undefined) {
  } else {
    const _Some = _bind$6;
    const _n = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `maxLength:${_M0MPC13int3Int18to__string_2einner(_n, 10)}`);
  }
  const _bind$7 = self.enum_values;
  if (_bind$7 === undefined) {
  } else {
    const _Some = _bind$7;
    const _vs = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `enum:${_M0FP211zhanshishan9liwenjson20enum__literals__text(_vs)}`);
  }
  const _bind$8 = self.pattern;
  if (_bind$8 === undefined) {
  } else {
    const _Some = _bind$8;
    const _cls = _Some;
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, `pattern:[${_cls}]`);
  }
  if (self.additional_properties_closed) {
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(parts, "additionalProperties:false");
  }
  return _M0MPC15array5Array4joinGsE(parts, _M0MP211zhanshishan9liwenjson11Constraints4textN6recordS3627);
}
function _M0MP211zhanshishan9liwenjson6Schema4name(self) {
  let _tmp = self;
  _L: while (true) {
    const self$2 = _tmp;
    switch (self$2.$tag) {
      case 0: {
        return "any";
      }
      case 1: {
        return "null";
      }
      case 2: {
        return "boolean";
      }
      case 3: {
        return "number";
      }
      case 4: {
        return "integer";
      }
      case 5: {
        return "string";
      }
      case 6: {
        return "array";
      }
      case 7: {
        return "object";
      }
      default: {
        const _Constrained = self$2;
        const _inner = _Constrained._0;
        _tmp = _inner;
        continue _L;
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Schema11expectation(self) {
  if (self.$tag === 8) {
    const _Constrained = self;
    const _inner = _Constrained._0;
    const _c = _Constrained._1;
    return _M0MP211zhanshishan9liwenjson11Constraints9is__empty(_c) ? _M0MP211zhanshishan9liwenjson6Schema4name(_inner) : `${_M0MP211zhanshishan9liwenjson6Schema4name(_inner)}(${_M0MP211zhanshishan9liwenjson11Constraints4text(_c)})`;
  } else {
    return _M0MP211zhanshishan9liwenjson6Schema4name(self);
  }
}
function _M0MP211zhanshishan9liwenjson6Schema26has__container__constraint(self) {
  const work = new _M0TPB5ArrayGRP211zhanshishan9liwenjson6SchemaE([self], 1);
  while (true) {
    if (work.len > 0) {
      const s = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      switch (s.$tag) {
        case 8: {
          const _Constrained = s;
          const _inner = _Constrained._0;
          const _c = _Constrained._1;
          _L: {
            _L$2: {
              const _bind = _M0MP211zhanshishan9liwenjson6Schema9structure(_inner);
              switch (_bind.$tag) {
                case 7: {
                  break _L$2;
                }
                case 6: {
                  break _L$2;
                }
              }
              break _L;
            }
            if (!_M0MP211zhanshishan9liwenjson11Constraints9is__empty(_c)) {
              return true;
            }
          }
          break;
        }
        case 7: {
          const _Obj = s;
          const _members = _Obj._0;
          const _bind = _members.len;
          const _bind$2 = _members.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind) {
              const m = _bind$2[_];
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, m.schema);
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case 6: {
          const _Arr = s;
          const _inner$2 = _Arr._0;
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, _inner$2);
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP211zhanshishan9liwenjson18path__escape__step(step) {
  return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(step, _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3681, _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3682), _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3683, _M0FP211zhanshishan9liwenjson18path__escape__stepN6recordS3684);
}
function _M0FP211zhanshishan9liwenjson17path__plain__step(step) {
  if (step.length === 0) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < step.length) {
      const c = i >>> 0 < step.length ? step.charCodeAt(i) : $oob();
      if (c === 46 || (c === 47 || c === 126)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson17pointer__of__path(segs) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = segs.len;
  const _bind$2 = segs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
      if (seg.$tag === 0) {
        const _Key = seg;
        const _k = _Key._0;
        const _p = _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_k, _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3690, _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3691), _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3692, _M0FP211zhanshishan9liwenjson17pointer__of__pathN6recordS3693);
        sb.val = `${sb.val}${_p}`;
      } else {
        const _Index = seg;
        const _i = _Index._0;
        const _p = _M0MPC13int3Int18to__string_2einner(_i, 10);
        sb.val = `${sb.val}${_p}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson12path__append(base, step) {
  if (base === "") {
    return _M0FP211zhanshishan9liwenjson17path__plain__step(step) && (0 >>> 0 < step.length ? step.charCodeAt(0) : $oob()) !== 47 ? step : `/${_M0FP211zhanshishan9liwenjson18path__escape__step(step)}`;
  } else {
    if (_M0FP211zhanshishan9liwenjson17path__is__pointer(base)) {
      return `${base}/${_M0FP211zhanshishan9liwenjson18path__escape__step(step)}`;
    } else {
      if (_M0FP211zhanshishan9liwenjson17path__plain__step(step)) {
        return `${base}.${step}`;
      } else {
        const segs = new _M0TPB5ArrayGRP211zhanshishan9liwenjson11PathSegmentE([], 0);
        const _it = _M0MPC16string6String5split(base, _M0FP211zhanshishan9liwenjson12path__appendN6recordS3705);
        while (true) {
          const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _part = _Some;
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(segs, new _M0DTP211zhanshishan9liwenjson11PathSegment3Key(_M0MPC16string10StringView9to__owned(_part)));
            continue;
          }
        }
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(segs, new _M0DTP211zhanshishan9liwenjson11PathSegment3Key(step));
        return _M0FP211zhanshishan9liwenjson17pointer__of__path(segs);
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Schema15required__paths(self, depth_budget, node_budget) {
  let max_depth;
  if (depth_budget === undefined) {
    max_depth = 1048576;
  } else {
    const _Some = depth_budget;
    max_depth = _Some;
  }
  let max_nodes;
  if (node_budget === undefined) {
    max_nodes = 4194304;
  } else {
    const _Some = node_budget;
    max_nodes = _Some;
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  const work = new _M0TPB5ArrayGRP211zhanshishan9liwenjson12RequiredStepE([new _M0DTP211zhanshishan9liwenjson12RequiredStep12RequiredNode(self, "", 0, false)], 1);
  const ancestors = new _M0TPB5ArrayGRPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberEE([], 0);
  let nodes = 0;
  while (true) {
    if (work.len > 0) {
      const _bind = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      if (_bind.$tag === 1) {
        _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(ancestors, ancestors.len - 1 | 0);
      } else {
        const _RequiredNode = _bind;
        const _schema = _RequiredNode._0;
        const _base = _RequiredNode._1;
        const _depth = _RequiredNode._2;
        const _emit = _RequiredNode._3;
        if (_depth > max_depth) {
          return new _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("the schema is nested more deeply than a traversal may walk"));
        }
        nodes = nodes + 1 | 0;
        if (nodes > max_nodes) {
          return new _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("the schema is larger than a traversal may walk"));
        }
        if (_emit) {
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, _base);
        }
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Schema9structure(_schema);
        if (_bind$2.$tag === 7) {
          const _Obj = _bind$2;
          const _members = _Obj._0;
          const _bind$3 = ancestors.len;
          const _bind$4 = ancestors.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$3) {
              const anc = _bind$4[_];
              if (anc === _members) {
                return new _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("the schema contains a cycle"));
              }
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(ancestors, _members);
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, _M0DTP211zhanshishan9liwenjson12RequiredStep13RequiredLeave__);
          const pending = new _M0TPB5ArrayGRP211zhanshishan9liwenjson12RequiredStepE([], 0);
          const _bind$5 = _members.len;
          const _bind$6 = _members.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$5) {
              const m = _bind$6[_];
              if (m.required) {
                _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(pending, new _M0DTP211zhanshishan9liwenjson12RequiredStep12RequiredNode(m.schema, _M0FP211zhanshishan9liwenjson12path__append(_base, m.key), _depth + 1 | 0, true));
              }
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let i = pending.len;
          while (true) {
            if (i > 0) {
              i = i - 1 | 0;
              const _bind$7 = i;
              if (_bind$7 < 0 || _bind$7 >= pending.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, pending.buf[_bind$7]);
              continue;
            } else {
              break;
            }
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGsERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(out);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher3new(schema, options) {
  let base;
  if (options === undefined) {
    base = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    base = _Some;
  }
  const _bind = base.duplicate_keys;
  let _tmp;
  if (_bind === 1) {
    _tmp = 0;
  } else {
    _tmp = _bind;
  }
  const opts = new _M0TP211zhanshishan9liwenjson7Options(base.mode, base.max_depth, base.max_input_len, base.max_token_len, base.max_prose_buffer, _tmp, base.incomplete_number, base.pending_key, base.non_finite, base.strip_fence, base.collect_repairs, base.want_text, base.skip_prose, base.quote_lookahead, base.multi_root, base.rules, base.indent, base.max_repairs, base.max_loss, true, base.reject_ambiguous, base.max_output_len);
  const _bind$2 = _M0MP211zhanshishan9liwenjson7Options8validate(opts);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP211zhanshishan9liwenjson13PartialParser3new(opts);
  let parser;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    parser = _ok._0;
  } else {
    return _bind$3;
  }
  const watched = new _M0TPB5ArrayGRP211zhanshishan9liwenjson11WatchedPathE([], 0);
  const settled = new _M0TPB5ArrayGbE([], 0);
  const _bind$4 = [];
  const index = _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind$4, 0, 0), undefined);
  const _bind$5 = _M0MP211zhanshishan9liwenjson6Schema15required__paths(schema, undefined, undefined);
  let _bind$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _bind$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$7) {
      const p = _bind$8[_];
      _L: {
        const _bind$9 = _M0MP211zhanshishan9liwenjson6Schema8at__path(schema, p);
        let decl;
        if (_bind$9 === undefined) {
          decl = _M0DTP211zhanshishan9liwenjson6Schema3Any__;
        } else {
          const _Some = _bind$9;
          decl = _Some;
        }
        if (_M0FP211zhanshishan9liwenjson21decided__by__children(decl)) {
          break _L;
        }
        const segs = _M0FP211zhanshishan9liwenjson19path__key__segments(p);
        if (segs.len === 0) {
          break _L;
        }
        if (0 >= segs.len) {
          $panic();
        }
        const _bind$10 = segs.buf[0];
        let head;
        if (_bind$10.$tag === 0) {
          const _Key = _bind$10;
          head = _Key._0;
        } else {
          const _Index = _bind$10;
          const _i = _Index._0;
          head = _M0MPC13int3Int18to__string_2einner(_i, 10);
        }
        const _bind$11 = _M0MPB3Map3getGsRPB5ArrayGiEE(index, head);
        let at;
        if (_bind$11 === undefined) {
          const list = new _M0TPB5ArrayGiE([], 0);
          _M0MPB3Map3setGsRPB5ArrayGiEE(index, head, list);
          at = list;
        } else {
          const _Some = _bind$11;
          at = _Some;
        }
        _M0MPC15array5Array4pushGiE(at, watched.len);
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(watched, new _M0TP211zhanshishan9liwenjson11WatchedPath(p, _M0MP211zhanshishan9liwenjson6Schema11expectation(decl), decl, segs));
        _M0MPC15array5Array4pushGbE(settled, false);
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = _M0MPC16option6Option3mapGRPC14json4JsonRPC14json4JsonE(_M0MP211zhanshishan9liwenjson13PartialParser8snapshot(parser).value, _M0FP211zhanshishan9liwenjson10copy__json);
  const _bind$10 = _M0MP211zhanshishan9liwenjson6Schema26has__container__constraint(schema);
  const _bind$11 = new _M0TPB5ArrayGRP211zhanshishan9liwenjson14ReadinessEventE([], 0);
  const _bind$12 = new _M0TPB5ArrayGiE([], 0);
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson15SemanticWatcherRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson15SemanticWatcher(parser, _bind$9, schema, watched, _bind$10, index, settled, 0, false, false, false, false, _bind$11, _bind$12, -1, false, -1, 0, -1, -1));
}
function _M0FP211zhanshishan9liwenjson10seg__equal(a, b) {
  if (a.$tag === 0) {
    const _Key = a;
    const _x = _Key._0;
    if (b.$tag === 0) {
      const _Key$2 = b;
      const _y = _Key$2._0;
      return _x === _y;
    } else {
      return false;
    }
  } else {
    const _Index = a;
    const _x = _Index._0;
    if (b.$tag === 1) {
      const _Index$2 = b;
      const _y = _Index$2._0;
      return _x === _y;
    } else {
      return false;
    }
  }
}
function _M0FP211zhanshishan9liwenjson8on__path(d, segs) {
  if (d.path.len !== segs.len) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < segs.len) {
      const _bind = d.path;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[i];
      if (i < 0 || i >= segs.len) {
        $panic();
      }
      if (!_M0FP211zhanshishan9liwenjson10seg__equal(_tmp$2, segs.buf[i])) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson12delta__final(d) {
  const _bind = d.op;
  switch (_bind) {
    case 2: {
      return true;
    }
    case 0: {
      const _bind$2 = d.value;
      if (_bind$2 === undefined) {
        return false;
      } else {
        const _Some = _bind$2;
        const _v = _Some;
        switch (_v.$tag) {
          case 5: {
            return false;
          }
          case 6: {
            return false;
          }
          case 4: {
            const _String = _v;
            const _s = _String._0;
            const _p = "";
            return !(_s === _p);
          }
          default: {
            return true;
          }
        }
      }
    }
    default: {
      return false;
    }
  }
}
function _M0MP211zhanshishan9liwenjson8DeltaLog5clear(self) {
  _M0MPC15array5Array5clearGyE(self.ops);
  _M0MPC15array5Array5clearGiE(self.ats);
  _M0MPC15array5Array5clearGiE(self.path_ids);
  _M0MPC15array5Array5clearGORPC14json4JsonE(self.values);
  _M0MPC15array5Array5clearGsE(self.texts);
}
function _M0MP211zhanshishan9liwenjson8DeltaLog8segments(self, id) {
  let depth = 0;
  let cur = id;
  while (true) {
    if (cur > 0) {
      depth = depth + 1 | 0;
      const _bind = self.node_parent;
      const _bind$2 = cur;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      cur = _bind.buf[_bind$2];
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson11PathSegmentE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < depth) {
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, _M0MP211zhanshishan9liwenjson8DeltaLog8segmentsN6constrS3808);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let cur$2 = id;
  let i = depth - 1 | 0;
  while (true) {
    if (cur$2 > 0) {
      const _bind = i;
      const _bind$2 = self.node_key;
      const _bind$3 = cur$2;
      if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
        $panic();
      }
      const _bind$4 = _bind$2.buf[_bind$3];
      let _bind$5;
      if (_bind$4 === undefined) {
        const _bind$6 = self.node_index;
        const _bind$7 = cur$2;
        if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
          $panic();
        }
        _bind$5 = new _M0DTP211zhanshishan9liwenjson11PathSegment5Index(_bind$6.buf[_bind$7]);
      } else {
        const _Some = _bind$4;
        const _key = _Some;
        _bind$5 = new _M0DTP211zhanshishan9liwenjson11PathSegment3Key(_key);
      }
      if (_bind < 0 || _bind >= out.len) {
        $panic();
      }
      out.buf[_bind] = _bind$5;
      const _bind$6 = self.node_parent;
      const _bind$7 = cur$2;
      if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
        $panic();
      }
      cur$2 = _bind$6.buf[_bind$7];
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP211zhanshishan9liwenjson6Engine17delta__text__tail(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let idx = self.delta_part_idx;
  let off = self.delta_part_off;
  while (true) {
    if (idx < self.parts.len) {
      const _bind = self.parts;
      const _bind$2 = idx;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const part = _bind.buf[_bind$2];
      const n = part.length;
      if (off >= n) {
        idx = idx + 1 | 0;
        off = 0;
        continue;
      }
      _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(sb, part, off, n - off | 0);
      idx = idx + 1 | 0;
      off = 0;
      continue;
    } else {
      break;
    }
  }
  self.delta_part_idx = idx;
  self.delta_part_off = off;
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson18option__string__eq(a, b) {
  if (a === undefined) {
    return b === undefined;
  } else {
    const _Some = a;
    const _x = _Some;
    if (b === undefined) {
      return false;
    } else {
      const _Some$2 = b;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self, parent, key, index) {
  const same_slot = self.cache_valid && (self.cache_parent === parent && (self.cache_index === index && _M0FP211zhanshishan9liwenjson18option__string__eq(self.cache_key, key)));
  if (same_slot) {
    return self.cache_id;
  }
  _M0MPC15array5Array4pushGiE(self.node_parent, parent);
  _M0MPC15array5Array4pushGOsE(self.node_key, key);
  _M0MPC15array5Array4pushGiE(self.node_index, index);
  const id = self.node_parent.len - 1 | 0;
  self.cache_parent = parent;
  self.cache_index = index;
  self.cache_key = key;
  self.cache_id = id;
  self.cache_valid = true;
  return id;
}
function _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, idx) {
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const parent = _bind.buf[idx].path_id;
  const _bind$2 = self.stack;
  if (idx < 0 || idx >= _bind$2.len) {
    $panic();
  }
  const f = _bind$2.buf[idx];
  const _bind$3 = f.kind;
  if (_bind$3 === 1) {
    return _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self.dlog, parent, undefined, _M0FP211zhanshishan9liwenjson12frame__items(f).len);
  } else {
    const _bind$4 = f.last_key;
    if (_bind$4 === undefined) {
      return parent;
    } else {
      const _Some = _bind$4;
      const _k = _Some;
      return _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self.dlog, parent, _k, 0);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine14slot__path__id(self) {
  return self.stack.len === 0 ? 0 : _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, self.stack.len - 1 | 0);
}
function _M0MP211zhanshishan9liwenjson6Engine13slot__visible(self) {
  if (self.stack.len === 0) {
    const _bind = self.root;
    return _bind === undefined;
  }
  const _bind = self.stack;
  const _bind$2 = self.stack.len - 1 | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  const f = _bind.buf[_bind$2];
  const _bind$3 = f.kind;
  if (_bind$3 === 1) {
    return true;
  } else {
    const _bind$4 = f.last_key;
    if (_bind$4 === undefined) {
      return false;
    } else {
      const _bind$5 = f.ctx;
      if (_bind$5 === 1) {
        return true;
      } else {
        const _bind$6 = f.ctx;
        if (_bind$6 === 2) {
          return true;
        } else {
          return false;
        }
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine18flush__delta__text(self) {
  if (self.concat_pending || self.parts_len <= self.delta_str_reported) {
    return undefined;
  }
  let _k;
  let is_key;
  _L: {
    const _bind = self.tok;
    switch (_bind.$tag) {
      case 1: {
        const _TStr = _bind;
        const __k = _TStr._0;
        const _is_key = _TStr._1;
        _k = __k;
        is_key = _is_key;
        break _L;
      }
      case 2: {
        const _TStrPending = _bind;
        const __k$2 = _TStrPending._0;
        const _is_key$2 = _TStrPending._1;
        _k = __k$2;
        is_key = _is_key$2;
        break _L;
      }
      default: {
        return undefined;
      }
    }
  }
  if (is_key) {
    return undefined;
  }
  if (!_M0MP211zhanshishan9liwenjson6Engine13slot__visible(self)) {
    return undefined;
  }
  const tail = _M0MP211zhanshishan9liwenjson6Engine17delta__text__tail(self);
  self.delta_str_reported = self.parts_len;
  if (tail.length > 0) {
    _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, 1, _M0MP211zhanshishan9liwenjson6Engine14slot__path__id(self), undefined, tail);
    return;
  } else {
    return;
  }
}
function _M0MP211zhanshishan9liwenjson6Engine13drain__deltas(self) {
  _M0MP211zhanshishan9liwenjson6Engine18flush__delta__text(self);
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson5DeltaE([], 0);
  const n = self.dlog.ops.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = self.dlog;
      const _bind = self.dlog.path_ids;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$3 = _M0MP211zhanshishan9liwenjson8DeltaLog8segments(_tmp$2, _bind.buf[i]);
      const _bind$2 = self.dlog.ops;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p = _bind$2.buf[i];
      const _tmp$4 = _p === 0 ? 0 : _p === 1 ? 1 : 2;
      const _bind$3 = self.dlog.values;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const _tmp$5 = _bind$3.buf[i];
      const _bind$4 = self.dlog.texts;
      if (i < 0 || i >= _bind$4.len) {
        $panic();
      }
      const _tmp$6 = _bind$4.buf[i];
      const _bind$5 = self.dlog.ats;
      if (i < 0 || i >= _bind$5.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0TP211zhanshishan9liwenjson5Delta(_tmp$3, _tmp$4, _tmp$5, _tmp$6, _bind$5.buf[i]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP211zhanshishan9liwenjson8DeltaLog5clear(self.dlog);
  return out;
}
function _M0MP211zhanshishan9liwenjson13PartialParser15require__deltas(self) {
  if (!self.engine.opts.collect_deltas) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error56zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidOption("delta collection requires collect_deltas: use Options::for_llm()"));
  } else {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
}
function _M0MP211zhanshishan9liwenjson13PartialParser13drain__deltas(self) {
  const _bind = _M0MP211zhanshishan9liwenjson13PartialParser15require__deltas(self);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson5DeltaERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine13drain__deltas(self.engine));
}
function _M0FP211zhanshishan9liwenjson18is__plain__str__cu(u, kind) {
  const n = u;
  return n >= 32 && (n !== 92 && (!_M0FP211zhanshishan9liwenjson11closes__str(kind, u) && (n < 55296 || n > 57343)));
}
function _M0MP211zhanshishan9liwenjson6Engine9push__run(self, s, from, to) {
  const len = to - from | 0;
  const part = from === 0 && to === s.length ? s : _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(s, from, to));
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.parts, part);
  self.parts_len = self.parts_len + len | 0;
  if (self.parts_len > self.opts.max_token_len) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(self.opts.max_token_len, self.tok_start.offset));
  }
  self.pos_offset = self.pos_offset + len | 0;
  self.pos_column = self.pos_column + len | 0;
  self.snap_stamp = self.snap_stamp + 1 | 0;
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson6Engine7advance(self, u) {
  self.pos_offset = self.pos_offset + 1 | 0;
  if (u === 10) {
    self.pos_line = self.pos_line + 1 | 0;
    self.pos_column = 1;
    return;
  } else {
    self.pos_column = self.pos_column + 1 | 0;
    return;
  }
}
function _M0FP211zhanshishan9liwenjson17is__number__start(u) {
  const n = u;
  return n === 43 || (n === 45 || (n === 46 || n >= 48 && n <= 57));
}
function _M0FP211zhanshishan9liwenjson18literal__canonical(k) {
  switch (k) {
    case 1: {
      return "true";
    }
    case 2: {
      return "false";
    }
    case 3: {
      return "null";
    }
    default: {
      return "";
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine19delta__pending__key(self) {
  _L: {
    _L$2: {
      const _bind = self.opts.pending_key;
      if (_bind === 0) {
        break _L$2;
      } else {
        if (self.stack.len === 0) {
          break _L$2;
        }
      }
      break _L;
    }
    return undefined;
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const f = _bind.buf[idx];
  const _bind$2 = f.kind;
  if (_bind$2 === 1) {
    return undefined;
  }
  const _bind$3 = f.last_key;
  if (_bind$3 === undefined) {
    return;
  } else {
    _L$2: {
      const _bind$4 = f.ctx;
      if (_bind$4 === 1) {
        break _L$2;
      } else {
        const _bind$5 = f.ctx;
        if (_bind$5 === 2) {
          break _L$2;
        } else {
          return;
        }
      }
    }
    _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, 0, _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, idx), _M0DTPC14json4Json4Null__, "");
    return;
  }
}
function _M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(self) {
  let _tmp;
  if (self === 0) {
    _tmp = true;
  } else {
    _tmp = false;
  }
  return !_tmp;
}
function _M0MP211zhanshishan9liwenjson9Exactness4name(self) {
  switch (self) {
    case 0: {
      return "exact";
    }
    case 1: {
      return "cosmetic";
    }
    default: {
      return "lossy";
    }
  }
}
function _M0MP211zhanshishan9liwenjson9Exactness4rank(self) {
  switch (self) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0MP211zhanshishan9liwenjson9Exactness6within(self, limit) {
  return _M0MP211zhanshishan9liwenjson9Exactness4rank(self) <= _M0MP211zhanshishan9liwenjson9Exactness4rank(limit);
}
function _M0MP211zhanshishan9liwenjson10RepairCode7message(self) {
  switch (self) {
    case 0: {
      return "code fence removed";
    }
    case 1: {
      return "comment removed";
    }
    case 2: {
      return "quote normalized to double quote";
    }
    case 3: {
      return "bare word quoted";
    }
    case 4: {
      return "extra comma removed";
    }
    case 5: {
      return "missing comma inserted";
    }
    case 6: {
      return "missing colon inserted";
    }
    case 7: {
      return "null filled for missing value";
    }
    case 8: {
      return "unclosed container closed";
    }
    case 9: {
      return "unclosed string closed";
    }
    case 10: {
      return "number normalized or trimmed";
    }
    case 11: {
      return "literal converted or completed";
    }
    case 12: {
      return "control character escaped";
    }
    case 13: {
      return "invalid escape repaired";
    }
    case 14: {
      return "mismatched closer replaced";
    }
    case 15: {
      return "unexpected content dropped";
    }
    case 16: {
      return "extra closer dropped";
    }
    case 17: {
      return "duplicate key merged";
    }
    case 18: {
      return "string concatenation merged";
    }
    case 19: {
      return "ellipsis placeholder dropped";
    }
    case 20: {
      return "leading prose skipped";
    }
    default: {
      return "literal re-cased";
    }
  }
}
function _M0MP211zhanshishan9liwenjson10RepairCode8severity(self) {
  _L: {
    switch (self) {
      case 0: {
        break _L;
      }
      case 1: {
        break _L;
      }
      case 2: {
        break _L;
      }
      case 3: {
        break _L;
      }
      case 4: {
        break _L;
      }
      case 5: {
        break _L;
      }
      case 6: {
        break _L;
      }
      case 12: {
        break _L;
      }
      case 18: {
        break _L;
      }
      case 14: {
        break _L;
      }
      case 16: {
        break _L;
      }
      case 20: {
        break _L;
      }
      case 21: {
        break _L;
      }
      default: {
        return 1;
      }
    }
  }
  return 0;
}
function _M0MP211zhanshishan9liwenjson10RepairCode12severity__in(self, slot) {
  _L: {
    if (self === 3) {
      if (slot === 1) {
        return 1;
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return _M0MP211zhanshishan9liwenjson10RepairCode8severity(self);
}
function _M0MP211zhanshishan9liwenjson10RepairCode6number(self) {
  switch (self) {
    case 0: {
      return 1;
    }
    case 1: {
      return 2;
    }
    case 2: {
      return 3;
    }
    case 3: {
      return 4;
    }
    case 4: {
      return 5;
    }
    case 5: {
      return 6;
    }
    case 6: {
      return 7;
    }
    case 7: {
      return 8;
    }
    case 8: {
      return 9;
    }
    case 9: {
      return 10;
    }
    case 10: {
      return 11;
    }
    case 11: {
      return 12;
    }
    case 12: {
      return 13;
    }
    case 13: {
      return 14;
    }
    case 14: {
      return 15;
    }
    case 15: {
      return 16;
    }
    case 16: {
      return 17;
    }
    case 17: {
      return 18;
    }
    case 18: {
      return 19;
    }
    case 19: {
      return 20;
    }
    case 20: {
      return 21;
    }
    default: {
      return 22;
    }
  }
}
function _M0MP211zhanshishan9liwenjson7RuleSet11is__enabled(self, code) {
  const n = _M0MP211zhanshishan9liwenjson10RepairCode6number(code);
  if (n >= 0 && n < self.flags.len) {
    const _bind = self.flags;
    if (n < 0 || n >= _bind.len) {
      $panic();
    }
    return _bind.buf[n];
  } else {
    return false;
  }
}
function _M0MP211zhanshishan9liwenjson6Engine14report_2einner(self, code, p, slot, severity, ambiguity) {
  let severity$2;
  if (severity === undefined) {
    severity$2 = _M0MP211zhanshishan9liwenjson10RepairCode12severity__in(code, slot);
  } else {
    const _Some = severity;
    severity$2 = _Some;
  }
  if (code === 15) {
    self.saw_dropped_content = true;
  }
  _L: {
    _L$2: {
      const _bind = self.opts.mode;
      if (_bind === 1) {
        break _L$2;
      } else {
        if (!_M0MP211zhanshishan9liwenjson7RuleSet11is__enabled(self.opts.rules, code)) {
          break _L$2;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(code, p, _M0MP211zhanshishan9liwenjson10RepairCode7message(code)));
  }
  if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(ambiguity) && self.opts.reject_ambiguous) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eAmbiguousRepair(code, p, ambiguity));
  }
  let level;
  if (severity$2 === 1) {
    level = 2;
  } else {
    level = 1;
  }
  if (!_M0MP211zhanshishan9liwenjson9Exactness6within(level, self.opts.max_loss)) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(code, p, `exactness ${_M0MP211zhanshishan9liwenjson9Exactness4name(level)} exceeds max_loss ${_M0MP211zhanshishan9liwenjson9Exactness4name(self.opts.max_loss)}`));
  }
  if (_M0MP211zhanshishan9liwenjson9Exactness4rank(level) > _M0MP211zhanshishan9liwenjson9Exactness4rank(self.exactness)) {
    self.exactness = level;
  }
  if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(ambiguity)) {
    self.ambiguous = true;
  }
  if (self.opts.collect_repairs) {
    if (self.reps.len < self.opts.max_repairs) {
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.reps, new _M0TP211zhanshishan9liwenjson6Repair(code, p, severity$2, _M0MP211zhanshishan9liwenjson10RepairCode7message(code), ambiguity));
    } else {
      self.repairs_truncated = true;
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson6Engine6report(self, code, p, slot$46$opt, severity$46$opt, ambiguity$46$opt) {
  let slot;
  if (slot$46$opt === undefined) {
    slot = 0;
  } else {
    const _Some = slot$46$opt;
    slot = _Some;
  }
  let severity;
  if (severity$46$opt.$tag === 1) {
    const _Some = severity$46$opt;
    severity = _Some._0;
  } else {
    severity = undefined;
  }
  let ambiguity;
  if (ambiguity$46$opt === undefined) {
    ambiguity = 0;
  } else {
    const _Some = ambiguity$46$opt;
    ambiguity = _Some;
  }
  return _M0MP211zhanshishan9liwenjson6Engine14report_2einner(self, code, p, slot, severity, ambiguity);
}
function _M0FP211zhanshishan9liwenjson12decimal__key(text) {
  const n = text.length;
  if (n === 0) {
    return undefined;
  }
  let i = 0;
  let negative = false;
  const _tmp = i;
  if ((_tmp >>> 0 < text.length ? text.charCodeAt(_tmp) : $oob()) === 45) {
    negative = true;
    i = i + 1 | 0;
  } else {
    const _tmp$2 = i;
    if ((_tmp$2 >>> 0 < text.length ? text.charCodeAt(_tmp$2) : $oob()) === 43) {
      i = i + 1 | 0;
    }
  }
  const digits = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let seen_digit = false;
  let exp = 0n;
  while (true) {
    if (i < n) {
      const _tmp$2 = i;
      const c = _tmp$2 >>> 0 < text.length ? text.charCodeAt(_tmp$2) : $oob();
      const _p = c;
      if (_p >= 48 && _p <= 57) {
        _M0IPB13StringBuilderPB6Logger11write__char(digits, c);
        seen_digit = true;
        i = i + 1 | 0;
      } else {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (i < n) {
    const _tmp$3 = i;
    _tmp$2 = (_tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob()) === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    i = i + 1 | 0;
    while (true) {
      if (i < n) {
        const _tmp$3 = i;
        const c = _tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob();
        const _p = c;
        if (_p >= 48 && _p <= 57) {
          _M0IPB13StringBuilderPB6Logger11write__char(digits, c);
          exp = BigInt.asUintN(64, exp - 1n);
          seen_digit = true;
          i = i + 1 | 0;
        } else {
          break;
        }
        continue;
      } else {
        break;
      }
    }
  }
  if (!seen_digit) {
    return undefined;
  }
  let _tmp$3;
  if (i < n) {
    let _tmp$4;
    const _tmp$5 = i;
    if ((_tmp$5 >>> 0 < text.length ? text.charCodeAt(_tmp$5) : $oob()) === 101) {
      _tmp$4 = true;
    } else {
      const _tmp$6 = i;
      _tmp$4 = (_tmp$6 >>> 0 < text.length ? text.charCodeAt(_tmp$6) : $oob()) === 69;
    }
    _tmp$3 = _tmp$4;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    i = i + 1 | 0;
    let exp_negative = false;
    let _tmp$4;
    if (i < n) {
      let _tmp$5;
      const _tmp$6 = i;
      if ((_tmp$6 >>> 0 < text.length ? text.charCodeAt(_tmp$6) : $oob()) === 45) {
        _tmp$5 = true;
      } else {
        const _tmp$7 = i;
        _tmp$5 = (_tmp$7 >>> 0 < text.length ? text.charCodeAt(_tmp$7) : $oob()) === 43;
      }
      _tmp$4 = _tmp$5;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      const _tmp$5 = i;
      exp_negative = (_tmp$5 >>> 0 < text.length ? text.charCodeAt(_tmp$5) : $oob()) === 45;
      i = i + 1 | 0;
    }
    let magnitude = 0n;
    let exp_digits = 0;
    while (true) {
      if (i < n) {
        const _tmp$5 = i;
        const c = _tmp$5 >>> 0 < text.length ? text.charCodeAt(_tmp$5) : $oob();
        const _p = c;
        if (!(_p >= 48 && _p <= 57)) {
          return undefined;
        }
        magnitude = BigInt.asUintN(64, BigInt.asUintN(64, magnitude * 10n) + BigInt.asUintN(64, BigInt(c - 48 | 0)));
        exp_digits = exp_digits + 1 | 0;
        if (BigInt.asIntN(64, magnitude) > BigInt.asIntN(64, 4294967295n)) {
          return undefined;
        }
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (exp_digits === 0) {
      return undefined;
    }
    const signed = exp_negative ? BigInt.asUintN(64, -magnitude) : magnitude;
    exp = BigInt.asUintN(64, exp + signed);
  }
  if (i !== n) {
    return undefined;
  }
  const raw = digits.val;
  const len = raw.length;
  let start = 0;
  while (true) {
    let _tmp$4;
    if (start < len) {
      const _tmp$5 = start;
      _tmp$4 = (_tmp$5 >>> 0 < raw.length ? raw.charCodeAt(_tmp$5) : $oob()) === 48;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      start = start + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start === len) {
    return _M0FP211zhanshishan9liwenjson12decimal__keyN6constrS3966;
  }
  let stop = len;
  while (true) {
    let _tmp$4;
    if (stop > (start + 1 | 0)) {
      const _tmp$5 = stop - 1 | 0;
      _tmp$4 = (_tmp$5 >>> 0 < raw.length ? raw.charCodeAt(_tmp$5) : $oob()) === 48;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      stop = stop - 1 | 0;
      exp = BigInt.asUintN(64, exp + 1n);
      continue;
    } else {
      break;
    }
  }
  if (BigInt.asIntN(64, exp) > BigInt.asIntN(64, 2147483647n) || BigInt.asIntN(64, exp) < BigInt.asIntN(64, 18446744071562067968n)) {
    return undefined;
  }
  const significant = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp$4 = start;
  while (true) {
    const j = _tmp$4;
    if (j < stop) {
      _M0IPB13StringBuilderPB6Logger11write__char(significant, j >>> 0 < raw.length ? raw.charCodeAt(j) : $oob());
      _tmp$4 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: negative, _1: significant.val, _2: Number(BigInt.asIntN(32, exp)) | 0 };
}
function _M0MP211zhanshishan9liwenjson3Dec5parse(text) {
  const _bind = _M0FP211zhanshishan9liwenjson12decimal__key(text);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _negative = _x._0;
    const _digits = _x._1;
    const _exp = _x._2;
    return new _M0TP211zhanshishan9liwenjson3Dec(_negative, _digits, _exp);
  }
}
function _M0MP211zhanshishan9liwenjson3Dec10of__number(d, repr) {
  if (repr === undefined) {
    return _M0MP211zhanshishan9liwenjson3Dec5parse(String(d));
  } else {
    const _Some = repr;
    const _text = _Some;
    return _M0MP211zhanshishan9liwenjson3Dec5parse(_text);
  }
}
function _M0FP211zhanshishan9liwenjson13number__equal(x, rx, y, ry) {
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson3Dec10of__number(x, rx);
    const _bind$2 = _M0MP211zhanshishan9liwenjson3Dec10of__number(y, ry);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _a = _Some;
      if (_bind$2 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$2;
        const _b = _Some$2;
        return _M0IP211zhanshishan9liwenjson3DecPB2Eq5equal(_a, _b);
      }
    }
  }
  return _M0MPC16option6Option10unwrap__orGsE(rx, String(x)) === _M0MPC16option6Option10unwrap__orGsE(ry, String(y));
}
function _M0FP211zhanshishan9liwenjson17json__equal__step(x, y, work) {
  switch (x.$tag) {
    case 0: {
      if (y.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (y.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (y.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      const _Number = x;
      const _a = _Number._0;
      const _ra = _Number._1;
      if (y.$tag === 3) {
        const _Number$2 = y;
        const _b = _Number$2._0;
        const _rb = _Number$2._1;
        return _M0FP211zhanshishan9liwenjson13number__equal(_a, _ra, _b, _rb);
      } else {
        return false;
      }
    }
    case 4: {
      const _String = x;
      const _a$2 = _String._0;
      if (y.$tag === 4) {
        const _String$2 = y;
        const _b = _String$2._0;
        return _a$2 === _b;
      } else {
        return false;
      }
    }
    case 5: {
      const _Array = x;
      const _a$3 = _Array._0;
      if (y.$tag === 5) {
        const _Array$2 = y;
        const _b = _Array$2._0;
        if (_a$3.len !== _b.len) {
          return false;
        }
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _a$3.len) {
            if (i < 0 || i >= _a$3.len) {
              $panic();
            }
            const _tmp$2 = _a$3.buf[i];
            if (i < 0 || i >= _b.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, { _0: _tmp$2, _1: _b.buf[i] });
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Object = x;
      const _a$4 = _Object._0;
      if (y.$tag === 6) {
        const _Object$2 = y;
        const _b = _Object$2._0;
        if (_a$4.size !== _b.size) {
          return false;
        }
        const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_a$4);
        while (true) {
          const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _x = _Some;
            const _k = _x._0;
            const _v = _x._1;
            const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(_b, _k);
            if (_bind$2 === undefined) {
              return false;
            } else {
              const _Some$2 = _bind$2;
              const _w = _Some$2;
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, { _0: _v, _1: _w });
            }
            continue;
          }
        }
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0FP211zhanshishan9liwenjson11json__equal(a, b) {
  const work = new _M0TPB5ArrayGURPC14json4JsonRPC14json4JsonEE([{ _0: a, _1: b }], 1);
  while (true) {
    if (work.len > 0) {
      const _bind = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      const _x = _bind._0;
      const _y = _bind._1;
      if (!_M0FP211zhanshishan9liwenjson17json__equal__step(_x, _y, work)) {
        return false;
      }
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP211zhanshishan9liwenjson6Engine11delta__land(self, pid, v) {
  let op;
  _L: {
    _L$2: {
      switch (v.$tag) {
        case 5: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
        default: {
          op = 0;
        }
      }
      break _L;
    }
    op = 2;
  }
  _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, op, pid, v, "");
}
function _M0MP211zhanshishan9liwenjson6Engine6assign(self, idx, k, v) {
  const track = self.opts.collect_deltas;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const members = _M0FP211zhanshishan9liwenjson10frame__map(_bind.buf[idx]);
  if (_M0MPB3Map8containsGsRPC14json4JsonE(members, k)) {
    const kept = _M0MPB3Map2atGsRPC14json4JsonE(members, k);
    const sev = _M0FP211zhanshishan9liwenjson11json__equal(kept, v) ? 0 : 1;
    const _bind$2 = self.opts.duplicate_keys;
    switch (_bind$2) {
      case 0: {
        const _bind$3 = self.stack;
        if (idx < 0 || idx >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 17, _bind$3.buf[idx].key_pos, undefined, new _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4Some(sev), undefined);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = self.stack;
        if (idx < 0 || idx >= _bind$5.len) {
          $panic();
        }
        _M0MPB3Map3setGsRPC14json4JsonE(_M0FP211zhanshishan9liwenjson10frame__map(_bind$5.buf[idx]), k, v);
        return track ? new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine11delta__land(self, _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, idx), v)) : new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      case 1: {
        const _bind$6 = self.stack;
        if (idx < 0 || idx >= _bind$6.len) {
          $panic();
        }
        return _M0MP211zhanshishan9liwenjson6Engine6report(self, 17, _bind$6.buf[idx].key_pos, undefined, new _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4Some(sev), undefined);
      }
      default: {
        const _bind$7 = self.stack;
        if (idx < 0 || idx >= _bind$7.len) {
          $panic();
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(17, _bind$7.buf[idx].key_pos, _M0MP211zhanshishan9liwenjson10RepairCode7message(17)));
      }
    }
  } else {
    const _bind$2 = self.stack;
    if (idx < 0 || idx >= _bind$2.len) {
      $panic();
    }
    _M0MPB3Map3setGsRPC14json4JsonE(_M0FP211zhanshishan9liwenjson10frame__map(_bind$2.buf[idx]), k, v);
    return track ? new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine11delta__land(self, _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, idx), v)) : new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine12concat__last(self, extra) {
  if (self.stack.len === 0) {
    const _bind = self.root;
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        const _prev = _String._0;
        const _p = `${_prev}${extra}`;
        self.root = new _M0DTPC14json4Json6String(_p);
        return true;
      } else {
        return false;
      }
    }
  } else {
    const _bind = self.stack;
    const _bind$2 = self.stack.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const f = _bind.buf[_bind$2];
    const _bind$3 = f.kind;
    if (_bind$3 === 1) {
      const items = _M0FP211zhanshishan9liwenjson12frame__items(f);
      const n = items.len;
      if (n === 0) {
        return false;
      } else {
        const _bind$4 = n - 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= items.len) {
          $panic();
        }
        const _bind$5 = items.buf[_bind$4];
        if (_bind$5.$tag === 4) {
          const _String = _bind$5;
          const _prev = _String._0;
          const _bind$6 = n - 1 | 0;
          const _p = `${_prev}${extra}`;
          const _bind$7 = new _M0DTPC14json4Json6String(_p);
          if (_bind$6 < 0 || _bind$6 >= items.len) {
            $panic();
          }
          items.buf[_bind$6] = _bind$7;
          return true;
        } else {
          return false;
        }
      }
    } else {
      const _bind$4 = f.last_assigned_key;
      if (_bind$4 === undefined) {
        return false;
      } else {
        const _Some = _bind$4;
        const _k = _Some;
        const map = _M0FP211zhanshishan9liwenjson10frame__map(f);
        const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(map, _k);
        if (_bind$5 === undefined) {
          return false;
        } else {
          const _Some$2 = _bind$5;
          const _x = _Some$2;
          if (_x.$tag === 4) {
            const _String = _x;
            const _prev = _String._0;
            const _p = `${_prev}${extra}`;
            _M0MPB3Map3setGsRPC14json4JsonE(map, _k, new _M0DTPC14json4Json6String(_p));
            return true;
          } else {
            return false;
          }
        }
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine24concat__target__path__id(self) {
  if (self.stack.len === 0) {
    return 0;
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const parent = _bind.buf[idx].path_id;
  const _bind$2 = self.stack;
  if (idx < 0 || idx >= _bind$2.len) {
    $panic();
  }
  const f = _bind$2.buf[idx];
  const _bind$3 = f.kind;
  if (_bind$3 === 1) {
    const items = _M0FP211zhanshishan9liwenjson12frame__items(f);
    return items.len > 0 ? _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self.dlog, parent, undefined, items.len - 1 | 0) : parent;
  } else {
    const _bind$4 = f.last_assigned_key;
    if (_bind$4 === undefined) {
      return parent;
    } else {
      const _Some = _bind$4;
      const _k = _Some;
      return _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self.dlog, parent, _k, 0);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine11value__done(self, v) {
  if (self.concat_pending) {
    self.concat_pending = false;
    if (v.$tag === 4) {
      const _String = v;
      const _s = _String._0;
      if (_M0MP211zhanshishan9liwenjson6Engine12concat__last(self, _s)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 18, self.concat_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, _M0MP211zhanshishan9liwenjson6Engine11value__doneN6constrS4114);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        if (self.opts.collect_deltas) {
          _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, 1, _M0MP211zhanshishan9liwenjson6Engine24concat__target__path__id(self), undefined, _s);
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
    }
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, self.concat_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (self.stack.len === 0) {
    const _bind = self.root;
    if (_bind === undefined) {
      self.root = v;
      self.phase = 2;
      if (self.opts.collect_deltas) {
        _M0MP211zhanshishan9liwenjson6Engine11delta__land(self, 0, v);
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  _bind.buf[idx].dirty = true;
  const track = self.opts.collect_deltas;
  const pid = track ? _M0MP211zhanshishan9liwenjson6Engine15child__path__id(self, idx) : -1;
  const _bind$2 = self.stack;
  if (idx < 0 || idx >= _bind$2.len) {
    $panic();
  }
  if (_bind$2.buf[idx].synthetic) {
    const _bind$3 = self.stack;
    if (idx < 0 || idx >= _bind$3.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(_M0FP211zhanshishan9liwenjson12frame__items(_bind$3.buf[idx]), v);
    const _bind$4 = self.stack;
    if (idx < 0 || idx >= _bind$4.len) {
      $panic();
    }
    _bind$4.buf[idx].ctx = 5;
    if (track) {
      _M0MP211zhanshishan9liwenjson6Engine11delta__land(self, pid, v);
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind$3 = self.stack;
  if (idx < 0 || idx >= _bind$3.len) {
    $panic();
  }
  const _bind$4 = _bind$3.buf[idx].kind;
  if (_bind$4 === 1) {
    const _bind$5 = self.stack;
    if (idx < 0 || idx >= _bind$5.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(_M0FP211zhanshishan9liwenjson12frame__items(_bind$5.buf[idx]), v);
    const _bind$6 = self.stack;
    if (idx < 0 || idx >= _bind$6.len) {
      $panic();
    }
    _bind$6.buf[idx].ctx = 5;
    const _bind$7 = self.stack;
    if (idx < 0 || idx >= _bind$7.len) {
      $panic();
    }
    _bind$7.buf[idx].after_comma = false;
    return track ? new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine11delta__land(self, pid, v)) : new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  } else {
    const _bind$5 = self.stack;
    if (idx < 0 || idx >= _bind$5.len) {
      $panic();
    }
    const _bind$6 = _bind$5.buf[idx].last_key;
    if (_bind$6 === undefined) {
      const _bind$7 = self.stack;
      if (idx < 0 || idx >= _bind$7.len) {
        $panic();
      }
      _bind$7.buf[idx].ctx = 3;
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    } else {
      const _Some = _bind$6;
      const _k = _Some;
      const _bind$7 = _M0MP211zhanshishan9liwenjson6Engine6assign(self, idx, _k, v);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = self.stack;
      if (idx < 0 || idx >= _bind$8.len) {
        $panic();
      }
      _bind$8.buf[idx].ctx = 3;
      const _bind$9 = self.stack;
      if (idx < 0 || idx >= _bind$9.len) {
        $panic();
      }
      _bind$9.buf[idx].after_comma = false;
      const _bind$10 = self.stack;
      if (idx < 0 || idx >= _bind$10.len) {
        $panic();
      }
      _bind$10.buf[idx].last_key = undefined;
      const _bind$11 = self.stack;
      if (idx < 0 || idx >= _bind$11.len) {
        $panic();
      }
      _bind$11.buf[idx].last_assigned_key = _k;
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine16emit__bare__word(self, text, start, kind) {
  if (kind === 0) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 3, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const idx = self.stack.len - 1 | 0;
    const _bind$2 = self.stack;
    if (idx < 0 || idx >= _bind$2.len) {
      $panic();
    }
    _bind$2.buf[idx].last_key = text;
    const _bind$3 = self.stack;
    if (idx < 0 || idx >= _bind$3.len) {
      $panic();
    }
    _bind$3.buf[idx].key_pos = start;
    const _bind$4 = self.stack;
    if (idx < 0 || idx >= _bind$4.len) {
      $panic();
    }
    _bind$4.buf[idx].ctx = 1;
    return self.opts.collect_deltas ? new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine19delta__pending__key(self)) : new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  } else {
    if (self.stack.len === 0) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(start.offset));
    }
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 3, start, _M0MP211zhanshishan9liwenjson6Engine16emit__bare__wordN6constrS4141, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, _M0MP211zhanshishan9liwenjson6Engine16emit__bare__wordN6constrS4142);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, new _M0DTPC14json4Json6String(text));
  }
}
function _M0MP211zhanshishan9liwenjson6Engine13emit__literal(self, v, exact, cased, start) {
  if (!exact) {
    if (cased) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 21, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    } else {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 11, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, v);
}
function _M0MP211zhanshishan9liwenjson6Engine17emit__non__finite(self, text, start) {
  const _bind = self.opts.non_finite;
  switch (_bind) {
    case 0: {
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 11, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
      return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, _M0DTPC14json4Json4Null__);
    }
    case 2: {
      const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 11, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, new _M0DTPC14json4Json6String(text));
    }
    default: {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(11, start, _M0MP211zhanshishan9liwenjson10RepairCode7message(11)));
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine28mark__value__done__no__value(self) {
  if (self.stack.len === 0) {
    return undefined;
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[idx].kind;
  if (_bind$2 === 1) {
    const _bind$3 = self.stack;
    if (idx < 0 || idx >= _bind$3.len) {
      $panic();
    }
    _bind$3.buf[idx].ctx = 5;
  } else {
    const _bind$3 = self.stack;
    if (idx < 0 || idx >= _bind$3.len) {
      $panic();
    }
    _bind$3.buf[idx].ctx = 3;
    const _bind$4 = self.stack;
    if (idx < 0 || idx >= _bind$4.len) {
      $panic();
    }
    _bind$4.buf[idx].last_key = undefined;
  }
  const _bind$3 = self.stack;
  if (idx < 0 || idx >= _bind$3.len) {
    $panic();
  }
  _bind$3.buf[idx].after_comma = false;
}
function _M0MP211zhanshishan9liwenjson6Engine16emit__numberless(self, start) {
  if (self.stack.len === 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(start.offset));
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[idx].kind;
  if (_bind$2 === 1) {
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 10, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0MP211zhanshishan9liwenjson6Engine28mark__value__done__no__value(self);
  } else {
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 7, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = self.stack;
    if (idx < 0 || idx >= _bind$4.len) {
      $panic();
    }
    const _bind$5 = _bind$4.buf[idx].last_key;
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const _k = _Some;
      const _bind$6 = _M0MP211zhanshishan9liwenjson6Engine6assign(self, idx, _k, _M0DTPC14json4Json4Null__);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
    const _bind$6 = self.stack;
    if (idx < 0 || idx >= _bind$6.len) {
      $panic();
    }
    _bind$6.buf[idx].last_key = undefined;
    const _bind$7 = self.stack;
    if (idx < 0 || idx >= _bind$7.len) {
      $panic();
    }
    _bind$7.buf[idx].ctx = 3;
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson6Engine14classify__bare(self, kind) {
  const _p = self.bare;
  const text = _p.val;
  const start = self.tok_start;
  const _p$2 = self.bare;
  _p$2.val = "";
  self.bare_len = 0;
  if (text.length === 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (text === "...") {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 19, start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    _M0MP211zhanshishan9liwenjson6Engine28mark__value__done__no__value(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (kind === 0) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine16emit__bare__word(self, text, start, kind);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const lower = _M0FP211zhanshishan9liwenjson12ascii__lower(text);
  const lk = _M0FP211zhanshishan9liwenjson13literal__kind(lower);
  let _tmp;
  if (lk === 0) {
    _tmp = true;
  } else {
    _tmp = false;
  }
  if (!_tmp) {
    const canon = _M0FP211zhanshishan9liwenjson18literal__canonical(lk);
    let v;
    switch (lk) {
      case 1: {
        v = _M0DTPC14json4Json4True__;
        break;
      }
      case 2: {
        v = _M0DTPC14json4Json5False__;
        break;
      }
      case 3: {
        v = _M0DTPC14json4Json4Null__;
        break;
      }
      default: {
        v = _M0DTPC14json4Json4Null__;
      }
    }
    const _bind = _M0MP211zhanshishan9liwenjson6Engine13emit__literal(self, v, text === canon, _M0FP211zhanshishan9liwenjson12ascii__lower(text) === canon, start);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (lower === "nan" || (lower === "infinity" || lower === "-infinity")) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine17emit__non__finite(self, text, start);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson17is__number__start(0 >>> 0 < text.length ? text.charCodeAt(0) : $oob()) && _M0FP211zhanshishan9liwenjson18is__number__shaped(text)) {
    const _bind = _M0FP211zhanshishan9liwenjson17normalize__number(text);
    if (_bind === undefined) {
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine16emit__numberless(self, start);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    } else {
      const _Some = _bind;
      const _txt = _Some;
      if (!(_txt === text)) {
        const level = _M0FP211zhanshishan9liwenjson28number__repair__loses__value(text) ? 1 : 0;
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 10, start, undefined, new _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4Some(level), undefined);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine11value__done(self, _M0FP211zhanshishan9liwenjson13build__number(_txt));
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  return _M0MP211zhanshishan9liwenjson6Engine16emit__bare__word(self, text, start, kind);
}
function _M0MP211zhanshishan9liwenjson6Engine14push__bare__cu(self, u) {
  const _bind = _M0MPC16uint166UInt168to__char(u);
  if (_bind === -1) {
  } else {
    const _Some = _bind;
    const _c = _Some;
    _M0IPB13StringBuilderPB6Logger11write__char(self.bare, _c);
  }
  self.bare_len = self.bare_len + 1 | 0;
  if (self.bare_len > self.opts.max_token_len) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(self.opts.max_token_len, self.tok_start.offset));
  } else {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine12delta__enter(self, pid, kind) {
  let v;
  if (kind === 0) {
    const _bind = [];
    const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
    v = new _M0DTPC14json4Json6Object(_p);
  } else {
    const _p = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    v = new _M0DTPC14json4Json5Array(_p);
  }
  _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, 0, pid, v, "");
}
function _M0MP211zhanshishan9liwenjson6Engine8position(self) {
  return new _M0TP211zhanshishan9liwenjson8Position(self.pos_offset, self.pos_line, self.pos_column);
}
function _M0MP211zhanshishan9liwenjson6Engine5enter(self, kind) {
  const p = _M0MP211zhanshishan9liwenjson6Engine8position(self);
  if (self.stack.len >= self.opts.max_depth) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eDepthLimit(self.opts.max_depth, p.offset));
  }
  const track = self.opts.collect_deltas;
  const pid = track ? _M0MP211zhanshishan9liwenjson6Engine14slot__path__id(self) : -1;
  const f = _M0FP211zhanshishan9liwenjson10new__frame(kind, p, false);
  if (track) {
    f.path_id = pid;
    f.announced = true;
  }
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.stack, f);
  if (track) {
    _M0MP211zhanshishan9liwenjson6Engine12delta__enter(self, pid, kind);
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson6Engine11start__bare(self, u, kind) {
  self.tok = new _M0DTP211zhanshishan9liwenjson3Tok5TBare(kind);
  self.tok_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
  const _p = self.bare;
  _p.val = "";
  self.bare_len = 0;
  return _M0MP211zhanshishan9liwenjson6Engine14push__bare__cu(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine19delta__open__string(self, is_key) {
  if (is_key || (self.concat_pending || !_M0MP211zhanshishan9liwenjson6Engine13slot__visible(self))) {
    return undefined;
  }
  const _tmp = _M0MP211zhanshishan9liwenjson6Engine14slot__path__id(self);
  const _p = "";
  _M0MP211zhanshishan9liwenjson6Engine11push__delta(self, 0, _tmp, new _M0DTPC14json4Json6String(_p), "");
}
function _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, is_key) {
  const p = _M0MP211zhanshishan9liwenjson6Engine8position(self);
  if (u !== 34) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 2, p, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.tok = new _M0DTP211zhanshishan9liwenjson3Tok4TStr(_M0FP211zhanshishan9liwenjson13str__kind__of(u), is_key);
  self.tok_start = p;
  _M0MPC15array5Array5clearGsE(self.parts);
  self.parts_len = 0;
  self.esc = 0;
  self.pending_high = 0;
  self.delta_str_reported = 0;
  self.delta_part_idx = 0;
  self.delta_part_off = 0;
  if (self.opts.collect_deltas) {
    _M0MP211zhanshishan9liwenjson6Engine19delta__open__string(self, is_key);
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0FP211zhanshishan9liwenjson19can__extend__string(u) {
  return _M0FP211zhanshishan9liwenjson15is__quote__open(u) || _M0FP211zhanshishan9liwenjson15is__ident__char(u) && !_M0FP211zhanshishan9liwenjson17is__number__start(u);
}
function _M0FP211zhanshishan9liwenjson22is__value__start__char(u) {
  const n = u;
  return n === 123 || (n === 91 || (_M0FP211zhanshishan9liwenjson15is__quote__open(u) || _M0FP211zhanshishan9liwenjson15is__ident__char(u)));
}
function _M0MP211zhanshishan9liwenjson6Engine11can__concat(self) {
  if (self.stack.len === 0) {
    const _bind = self.root;
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
  } else {
    const _bind = self.stack;
    const _bind$2 = self.stack.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const f = _bind.buf[_bind$2];
    const _bind$3 = f.kind;
    if (_bind$3 === 1) {
      const items = _M0FP211zhanshishan9liwenjson12frame__items(f);
      if (items.len === 0) {
        return false;
      } else {
        const _bind$4 = items.len - 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= items.len) {
          $panic();
        }
        const _bind$5 = items.buf[_bind$4];
        if (_bind$5.$tag === 4) {
          return true;
        } else {
          return false;
        }
      }
    } else {
      const _bind$4 = f.last_assigned_key;
      if (_bind$4 === undefined) {
        return false;
      } else {
        const _Some = _bind$4;
        const _k = _Some;
        const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(_M0FP211zhanshishan9liwenjson10frame__map(f), _k);
        if (_bind$5 === undefined) {
          return false;
        } else {
          const _Some$2 = _bind$5;
          const _x = _Some$2;
          if (_x.$tag === 4) {
            return true;
          } else {
            return false;
          }
        }
      }
    }
  }
}
function _M0FP211zhanshishan9liwenjson13shrink__array(a) {
  if (_M0MPC15array5Array8capacityGRP211zhanshishan9liwenjson10RenderStepE(a) <= a.len) {
    return a;
  }
  const out = _M0MPC15array5Array4makeGRPC14json4JsonE(a.len, _M0DTPC14json4Json4Null__);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < a.len) {
      if (i < 0 || i >= a.len) {
        $panic();
      }
      const _bind = a.buf[i];
      if (i < 0 || i >= out.len) {
        $panic();
      }
      out.buf[i] = _bind;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211zhanshishan9liwenjson11shrink__map(m) {
  if (m.size >= 4) {
    return m;
  }
  const _bind = [];
  const out = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), m.size);
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(m);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _k = _x._0;
      const _v = _x._1;
      _M0MPB3Map3setGsRPC14json4JsonE(out, _k, _v);
      continue;
    }
  }
  return out;
}
function _M0MP211zhanshishan9liwenjson6Engine16close__container(self, mismatch) {
  if (mismatch) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 14, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  if (_bind.buf[idx].after_comma) {
    const _bind$2 = self.stack;
    if (idx < 0 || idx >= _bind$2.len) {
      $panic();
    }
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 4, _bind$2.buf[idx].last_comma, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _p = _M0MPC15array5Array3popGRPC14json10WriteFrameE(self.stack);
  let frame;
  if (_p === undefined) {
    frame = $panic();
  } else {
    const _p$2 = _p;
    frame = _p$2;
  }
  const _bind$2 = frame.kind;
  let v;
  if (_bind$2 === 0) {
    const _p$2 = _M0FP211zhanshishan9liwenjson11shrink__map(_M0FP211zhanshishan9liwenjson10frame__map(frame));
    v = new _M0DTPC14json4Json6Object(_p$2);
  } else {
    const _p$2 = _M0FP211zhanshishan9liwenjson13shrink__array(_M0FP211zhanshishan9liwenjson12frame__items(frame));
    v = new _M0DTPC14json4Json5Array(_p$2);
  }
  return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, v);
}
function _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u) {
  const n = u;
  return n === 123 ? _M0MP211zhanshishan9liwenjson6Engine5enter(self, 0) : n === 91 ? _M0MP211zhanshishan9liwenjson6Engine5enter(self, 1) : _M0FP211zhanshishan9liwenjson15is__quote__open(u) ? _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, false) : _M0MP211zhanshishan9liwenjson6Engine11start__bare(self, u, 1);
}
function _M0MP211zhanshishan9liwenjson6Engine15step__in__array(self, idx, ctx, u) {
  const n = u;
  if (n === 47) {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok6TSlash__;
    self.tok_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  switch (ctx) {
    case 4: {
      if (n === 93) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, false);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 125) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, true);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 44) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 4, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (_M0FP211zhanshishan9liwenjson22is__value__start__char(u)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    case 5: {
      if (n === 43 && _M0MP211zhanshishan9liwenjson6Engine11can__concat(self)) {
        self.concat_pending = true;
        self.concat_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 44) {
        const _bind = self.stack;
        if (idx < 0 || idx >= _bind.len) {
          $panic();
        }
        _bind.buf[idx].ctx = 4;
        const _bind$2 = self.stack;
        if (idx < 0 || idx >= _bind$2.len) {
          $panic();
        }
        _bind$2.buf[idx].after_comma = true;
        const _bind$3 = self.stack;
        if (idx < 0 || idx >= _bind$3.len) {
          $panic();
        }
        _bind$3.buf[idx].last_comma = _M0MP211zhanshishan9liwenjson6Engine8position(self);
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 93) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, false);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 125) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, true);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (_M0FP211zhanshishan9liwenjson22is__value__start__char(u)) {
        let _tmp;
        const _bind = self.stack;
        if (idx < 0 || idx >= _bind.len) {
          $panic();
        }
        if (!_bind.buf[idx].synthetic) {
          _tmp = !self.concat_pending;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind$2 = self.stack;
          if (idx < 0 || idx >= _bind$2.len) {
            $panic();
          }
          const items = _M0FP211zhanshishan9liwenjson12frame__items(_bind$2.buf[idx]);
          let prev_string;
          if (items.len > 0) {
            const _bind$3 = items.len - 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= items.len) {
              $panic();
            }
            const _bind$4 = items.buf[_bind$3];
            let _tmp$2;
            if (_bind$4.$tag === 4) {
              _tmp$2 = true;
            } else {
              _tmp$2 = false;
            }
            prev_string = _tmp$2;
          } else {
            prev_string = false;
          }
          const amb = prev_string && _M0FP211zhanshishan9liwenjson19can__extend__string(u) ? 2 : 0;
          const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 5, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, amb);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        }
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    default: {
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine16start__key__char(self, u) {
  return _M0FP211zhanshishan9liwenjson15is__quote__open(u) ? _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, true) : _M0MP211zhanshishan9liwenjson6Engine11start__bare(self, u, 0);
}
function _M0MP211zhanshishan9liwenjson6Engine10step__body(self, u) {
  if (_M0FP211zhanshishan9liwenjson6is__ws(u)) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const n = u;
  if (self.concat_pending && !_M0FP211zhanshishan9liwenjson15is__quote__open(u)) {
    self.concat_pending = false;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, self.concat_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (self.stack.len === 0) {
    if (n === 123) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine5enter(self, 0);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 91) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine5enter(self, 1);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 47) {
      self.tok = _M0DTP211zhanshishan9liwenjson3Tok6TSlash__;
      self.tok_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (_M0FP211zhanshishan9liwenjson15is__quote__open(u)) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (_M0FP211zhanshishan9liwenjson15is__ident__char(u)) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11start__bare(self, u, 1);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(self.nojson_pos.offset));
  }
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const kind = _bind.buf[idx].kind;
  const _bind$2 = self.stack;
  if (idx < 0 || idx >= _bind$2.len) {
    $panic();
  }
  const ctx = _bind$2.buf[idx].ctx;
  if (kind === 1) {
    return _M0MP211zhanshishan9liwenjson6Engine15step__in__array(self, idx, ctx, u);
  } else {
    return _M0MP211zhanshishan9liwenjson6Engine16step__in__object(self, idx, ctx, u);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine16step__in__object(self, idx, ctx, u) {
  const n = u;
  if (n === 47) {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok6TSlash__;
    self.tok_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (ctx === 1) {
    if (n === 58) {
      const _bind = self.stack;
      if (idx < 0 || idx >= _bind.len) {
        $panic();
      }
      _bind.buf[idx].ctx = 2;
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
  }
  switch (ctx) {
    case 0: {
      if (_M0FP211zhanshishan9liwenjson15is__quote__open(u)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, true);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (_M0FP211zhanshishan9liwenjson15is__ident__char(u)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine11start__bare(self, u, 0);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 125) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, false);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 93) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, true);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 44) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 4, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    case 1: {
      if (n === 125 || (n === 93 || n === 44)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine23fill__null__and__replay(self, idx, u);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (_M0FP211zhanshishan9liwenjson22is__value__start__char(u)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 6, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    case 2: {
      if (_M0FP211zhanshishan9liwenjson22is__value__start__char(u)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 125 || (n === 93 || n === 44)) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine23fill__null__and__replay(self, idx, u);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    case 3: {
      if (n === 43 && _M0MP211zhanshishan9liwenjson6Engine11can__concat(self)) {
        self.concat_pending = true;
        self.concat_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 44) {
        const _bind = self.stack;
        if (idx < 0 || idx >= _bind.len) {
          $panic();
        }
        _bind.buf[idx].ctx = 0;
        const _bind$2 = self.stack;
        if (idx < 0 || idx >= _bind$2.len) {
          $panic();
        }
        _bind$2.buf[idx].after_comma = true;
        const _bind$3 = self.stack;
        if (idx < 0 || idx >= _bind$3.len) {
          $panic();
        }
        _bind$3.buf[idx].last_comma = _M0MP211zhanshishan9liwenjson6Engine8position(self);
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 125) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, false);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (n === 93) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine16close__container(self, true);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      if (_M0FP211zhanshishan9liwenjson15is__quote__open(u) || _M0FP211zhanshishan9liwenjson15is__ident__char(u)) {
        if (self.concat_pending) {
          const _bind = _M0MP211zhanshishan9liwenjson6Engine18start__value__char(self, u);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
        }
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 5, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine16start__key__char(self, u);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
    default: {
      return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine23fill__null__and__replay(self, idx, u) {
  const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 7, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = self.stack;
  if (idx < 0 || idx >= _bind$2.len) {
    $panic();
  }
  const _bind$3 = _bind$2.buf[idx].last_key;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _k = _Some;
    const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine6assign(self, idx, _k, _M0DTPC14json4Json4Null__);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _bind$4 = self.stack;
  if (idx < 0 || idx >= _bind$4.len) {
    $panic();
  }
  _bind$4.buf[idx].last_key = undefined;
  const _bind$5 = self.stack;
  if (idx < 0 || idx >= _bind$5.len) {
    $panic();
  }
  _bind$5.buf[idx].ctx = 3;
  return _M0MP211zhanshishan9liwenjson6Engine10step__body(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine14epilogue__drop(self) {
  const _bind = self.opts.multi_root;
  switch (_bind) {
    case 0: {
      if (!self.epilogue_reported) {
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, _M0MP211zhanshishan9liwenjson6Engine14epilogue__dropN6constrS4306);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        self.epilogue_reported = true;
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      } else {
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
    }
    case 2: {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error58zhanshishan_2fliwenjson_2eLIWENJSONError_2eStrictViolation(15, _M0MP211zhanshishan9liwenjson6Engine8position(self), _M0MP211zhanshishan9liwenjson10RepairCode7message(15)));
    }
    default: {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Engine14step__epilogue(self, u) {
  if (_M0FP211zhanshishan9liwenjson6is__ws(u)) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (self.epilogue_reported) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const n = u;
  if (self.opts.strip_fence && n === 96) {
    self.tok = _M0MP211zhanshishan9liwenjson6Engine14step__epilogueN6constrS4309;
    self.fence_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    self.fence_body = false;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (n === 47) {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok6TSlash__;
    self.tok_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (n === 43 && _M0MP211zhanshishan9liwenjson6Engine11can__concat(self)) {
    self.concat_pending = true;
    self.concat_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (self.concat_pending && _M0FP211zhanshishan9liwenjson15is__quote__open(u)) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine13start__string(self, u, false);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind = self.opts.multi_root;
  if (_bind === 2) {
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine14epilogue__drop(self);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (n === 125 || n === 93) {
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 16, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  return _M0MP211zhanshishan9liwenjson6Engine14epilogue__drop(self);
}
function _M0MP211zhanshishan9liwenjson6Engine13step__prelude(self, u) {
  if (_M0FP211zhanshishan9liwenjson6is__ws(u)) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (!self.saw_content) {
    self.saw_content = true;
    self.nojson_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
  }
  if (self.opts.skip_prose) {
    const n = u;
    if (n === 123 || n === 91) {
      if (self.prose_skipped > 0) {
        const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 20, self.prose_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
      }
      self.phase = 1;
      const _bind = _M0MP211zhanshishan9liwenjson6Engine10step__body(self, u);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (self.prose_skipped === 0) {
      self.prose_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    }
    self.prose_skipped = self.prose_skipped + 1 | 0;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (self.opts.strip_fence && u === 96) {
    self.tok = _M0MP211zhanshishan9liwenjson6Engine13step__preludeN6constrS4314;
    self.fence_start = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    self.fence_body = true;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  self.phase = 1;
  return _M0MP211zhanshishan9liwenjson6Engine10step__body(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine10step__idle(self, u) {
  _L: {
    const _bind = self.phase;
    switch (_bind) {
      case 0: {
        return _M0MP211zhanshishan9liwenjson6Engine13step__prelude(self, u);
      }
      case 1: {
        return _M0MP211zhanshishan9liwenjson6Engine10step__body(self, u);
      }
      case 2: {
        return _M0MP211zhanshishan9liwenjson6Engine14step__epilogue(self, u);
      }
      case 3: {
        break _L;
      }
      default: {
        break _L;
      }
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidState("no input may be processed after finish"));
}
function _M0MP211zhanshishan9liwenjson6Engine10step__bare(self, u, kind) {
  if (_M0FP211zhanshishan9liwenjson15is__ident__char(u)) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine14push__bare__cu(self, u);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
  const _bind = _M0MP211zhanshishan9liwenjson6Engine14classify__bare(self, kind);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return _M0MP211zhanshishan9liwenjson6Engine10step__idle(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine11step__block(self, u) {
  const n = u;
  if (n === 42) {
    self.block_star = true;
    return undefined;
  }
  if (self.block_star && n === 47) {
    self.block_star = false;
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
    return undefined;
  }
  self.block_star = false;
}
function _M0MP211zhanshishan9liwenjson6Engine11step__fence(self, u, count) {
  if (u === 96) {
    if ((count + 1 | 0) >= 3) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 0, self.fence_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      self.tok = _M0DTP211zhanshishan9liwenjson3Tok10TFenceLine__;
    } else {
      self.tok = new _M0DTP211zhanshishan9liwenjson3Tok6TFence(count + 1 | 0);
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind = self.phase;
  if (_bind === 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(self.fence_start.offset));
  } else {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
    return _M0MP211zhanshishan9liwenjson6Engine14epilogue__drop(self);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine11step__slash(self, u) {
  const n = u;
  if (n === 47) {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok12TLineComment__;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 1, self.tok_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (n === 42) {
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok13TBlockComment__;
    self.block_star = false;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 1, self.tok_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
  const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, self.tok_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return _M0MP211zhanshishan9liwenjson6Engine10step__idle(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine10push__char(self, c) {
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.parts, _M0IPC14char4CharPB4Show10to__string(c));
  const _tmp = self.parts_len;
  const _p = c;
  self.parts_len = _tmp + (_p <= 65535 ? 1 : 2) | 0;
  if (self.parts_len > self.opts.max_token_len) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(self.opts.max_token_len, self.tok_start.offset));
  } else {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, cp) {
  const _bind = _M0MPC13int3Int8to__char(cp);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  } else {
    const _Some = _bind;
    const _c = _Some;
    return _M0MP211zhanshishan9liwenjson6Engine10push__char(self, _c);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self) {
  const p = self.pending_high_pos;
  self.pending_high = 0;
  const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, p, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, 65533);
}
function _M0MP211zhanshishan9liwenjson6Engine14finish__string(self, is_key) {
  if (self.pending_high !== 0) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (self.esc !== 0) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, self.esc_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    self.esc = 0;
  }
  const text = _M0MP211zhanshishan9liwenjson6Engine11parts__text(self);
  _M0MPC15array5Array5clearGsE(self.parts);
  self.parts_len = 0;
  if (is_key) {
    const idx = self.stack.len - 1 | 0;
    const _bind = self.stack;
    if (idx < 0 || idx >= _bind.len) {
      $panic();
    }
    _bind.buf[idx].last_key = text;
    const _bind$2 = self.stack;
    if (idx < 0 || idx >= _bind$2.len) {
      $panic();
    }
    _bind$2.buf[idx].key_pos = self.tok_start;
    const _bind$3 = self.stack;
    if (idx < 0 || idx >= _bind$3.len) {
      $panic();
    }
    _bind$3.buf[idx].ctx = 1;
    return self.opts.collect_deltas ? new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson6Engine19delta__pending__key(self)) : new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  } else {
    return _M0MP211zhanshishan9liwenjson6Engine11value__done(self, new _M0DTPC14json4Json6String(text));
  }
}
function _M0MP211zhanshishan9liwenjson6Engine16push__char__code(self, code) {
  const _bind = _M0MPC13int3Int8to__char(code);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  } else {
    const _Some = _bind;
    const _c = _Some;
    return _M0MP211zhanshishan9liwenjson6Engine10push__char(self, _c);
  }
}
function _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, code) {
  if (self.pending_high !== 0) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  return _M0MP211zhanshishan9liwenjson6Engine16push__char__code(self, code);
}
function _M0MP211zhanshishan9liwenjson6Engine8push__cu(self, u) {
  const _p = u;
  if (_p >= 55296 && _p <= 56319) {
    if (self.pending_high !== 0) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    self.pending_high = u;
    self.pending_high_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _p$2 = u;
  if (_p$2 >= 56320 && _p$2 <= 57343) {
    if (self.pending_high !== 0) {
      const hi = self.pending_high;
      self.pending_high = 0;
      const _bind = _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, (65536 + (hi - 55296 << 10) | 0) + (u - 56320 | 0) | 0);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    } else {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, 65533);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  return _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine17push__escaped__cu(self, v, p) {
  if (v >= 55296 && v <= 56319) {
    if (self.pending_high !== 0) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    self.pending_high = v;
    self.pending_high_pos = p;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (v >= 56320 && v <= 57343) {
    if (self.pending_high !== 0) {
      const hi = self.pending_high;
      self.pending_high = 0;
      const _bind = _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, (65536 + (hi - 55296 << 10) | 0) + (v - 56320 | 0) | 0);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    } else {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, p, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine17push__code__point(self, 65533);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  return _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, v);
}
function _M0MP211zhanshishan9liwenjson6Engine9step__str(self, u, kind, is_key) {
  if (self.esc === 1) {
    self.esc = 0;
    const n = u;
    if (n === 117) {
      self.esc = 2;
      self.esc_val = 0;
      self.esc_digits = 0;
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 98) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 8);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 102) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 12);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 110) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 10);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 114) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 13);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 116) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 9);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 34) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 34);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 47) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 47);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    if (n === 92) {
      const _bind = _M0MP211zhanshishan9liwenjson6Engine11push__plain(self, 92);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, self.esc_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine8push__cu(self, u);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (self.esc >= 2) {
    if (_M0FP211zhanshishan9liwenjson14is__hex__digit(u)) {
      self.esc_val = (Math.imul(self.esc_val, 16) | 0) + _M0FP211zhanshishan9liwenjson10hex__value(u) | 0;
      self.esc_digits = self.esc_digits + 1 | 0;
      if (self.esc_digits === 4) {
        self.esc = 0;
        const _bind = _M0MP211zhanshishan9liwenjson6Engine17push__escaped__cu(self, self.esc_val, self.esc_pos);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
      }
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    self.esc = 0;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, self.esc_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine8push__cu(self, u);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson11closes__str(kind, u)) {
    if (self.opts.quote_lookahead) {
      self.tok = new _M0DTP211zhanshishan9liwenjson3Tok11TStrPending(kind, is_key);
      self.pending_quote = u;
      self.pending_quote_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
      const _p = self.pending_ws;
      _p.val = "";
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
    }
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine14finish__string(self, is_key);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (u === 92) {
    self.esc = 1;
    self.esc_pos = _M0MP211zhanshishan9liwenjson6Engine8position(self);
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (u < 32) {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 12, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  return _M0MP211zhanshishan9liwenjson6Engine8push__cu(self, u);
}
function _M0MP211zhanshishan9liwenjson6Engine18step__str__pending(self, u, kind, is_key) {
  if (_M0FP211zhanshishan9liwenjson6is__ws(u)) {
    const _bind = _M0MPC16uint166UInt168to__char(u);
    if (_bind === -1) {
    } else {
      const _Some = _bind;
      const _c = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self.pending_ws, _c);
      self.pending_ws_len = self.pending_ws_len + 1 | 0;
      if ((self.parts_len + self.pending_ws_len | 0) > self.opts.max_token_len) {
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(self.opts.max_token_len, self.tok_start.offset));
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const n = u;
  if (n === 44 || (n === 125 || (n === 93 || (n === 58 || n === 47)))) {
    const _p = self.pending_ws;
    _p.val = "";
    self.pending_ws_len = 0;
    self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine14finish__string(self, is_key);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine10step__idle(self, u);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 2, self.pending_quote_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _p = self.pending_ws;
  const ws = _p.val;
  const _p$2 = self.pending_ws;
  _p$2.val = "";
  self.pending_ws_len = 0;
  const _bind$2 = _M0MPC13int3Int8to__char(self.pending_quote);
  if (_bind$2 === -1) {
  } else {
    const _Some = _bind$2;
    const _q = _Some;
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine10push__char(self, _q);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  if (ws.length > 0) {
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.parts, ws);
    self.parts_len = self.parts_len + ws.length | 0;
    if (self.parts_len > self.opts.max_token_len) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eTokenLimit(self.opts.max_token_len, self.tok_start.offset));
    }
  }
  self.tok = new _M0DTP211zhanshishan9liwenjson3Tok4TStr(kind, is_key);
  return _M0MP211zhanshishan9liwenjson6Engine9step__str(self, u, kind, is_key);
}
function _M0MP211zhanshishan9liwenjson6Engine4step(self, u) {
  if (self.pos_offset >= self.opts.max_input_len) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error52zhanshishan_2fliwenjson_2eLIWENJSONError_2eSizeLimit(self.opts.max_input_len, self.pos_offset));
  }
  const _bind = self.phase;
  if (_bind === 0) {
    if (self.prose_buf.len < self.opts.max_prose_buffer) {
      _M0MPC15array5Array4pushGkE(self.prose_buf, u);
    } else {
      self.prose_overflow = true;
    }
  }
  const _bind$2 = self.tok;
  switch (_bind$2.$tag) {
    case 0: {
      const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine10step__idle(self, u);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      break;
    }
    case 1: {
      const _TStr = _bind$2;
      const _kind = _TStr._0;
      const _is_key = _TStr._1;
      const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine9step__str(self, u, _kind, _is_key);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      break;
    }
    case 2: {
      const _TStrPending = _bind$2;
      const _kind$2 = _TStrPending._0;
      const _is_key$2 = _TStrPending._1;
      const _bind$5 = _M0MP211zhanshishan9liwenjson6Engine18step__str__pending(self, u, _kind$2, _is_key$2);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      break;
    }
    case 3: {
      const _TBare = _bind$2;
      const _kind$3 = _TBare._0;
      const _bind$6 = _M0MP211zhanshishan9liwenjson6Engine10step__bare(self, u, _kind$3);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      break;
    }
    case 4: {
      const _bind$7 = _M0MP211zhanshishan9liwenjson6Engine11step__slash(self, u);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      break;
    }
    case 5: {
      if (u === 10) {
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
      }
      break;
    }
    case 6: {
      _M0MP211zhanshishan9liwenjson6Engine11step__block(self, u);
      break;
    }
    case 7: {
      const _TFence = _bind$2;
      const _count = _TFence._0;
      const _bind$8 = _M0MP211zhanshishan9liwenjson6Engine11step__fence(self, u, _count);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      break;
    }
    default: {
      if (u === 10) {
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
        if (self.fence_body) {
          self.fence_body = false;
          self.phase = 1;
        }
      }
    }
  }
  _M0MP211zhanshishan9liwenjson6Engine7advance(self, u);
  self.snap_stamp = self.snap_stamp + 1 | 0;
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson6Engine9feed__str(self, s) {
  _L: {
    _L$2: {
      const _bind = self.phase;
      switch (_bind) {
        case 3: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidState("cannot feed a finished parser"));
  }
  const n = s.length;
  let i = 0;
  while (true) {
    if (i < n) {
      let batched = false;
      const _bind = self.tok;
      if (_bind.$tag === 1) {
        const _TStr = _bind;
        const _kind = _TStr._0;
        if (self.esc === 0 && self.pending_high === 0) {
          let j = i;
          while (true) {
            let _tmp;
            if (j < n) {
              const _tmp$2 = j;
              _tmp = _M0FP211zhanshishan9liwenjson18is__plain__str__cu(_tmp$2 >>> 0 < s.length ? s.charCodeAt(_tmp$2) : $oob(), _kind);
            } else {
              _tmp = false;
            }
            if (_tmp) {
              j = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          while (true) {
            if (j > i && (self.pos_offset + (j - i | 0) | 0) > self.opts.max_input_len) {
              j = j - 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (j > i) {
            const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine9push__run(self, s, i, j);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
            i = j;
            batched = true;
          }
        }
      }
      if (!batched) {
        const _tmp = i;
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine4step(self, _tmp >>> 0 < s.length ? s.charCodeAt(_tmp) : $oob());
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson13PartialParser4feed(self, chunk) {
  let _err;
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine9feed__str(self.engine, chunk);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      const _err$2 = _bind;
      _err = _err$2._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  self.engine.phase = 4;
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(_err);
}
function _M0FP211zhanshishan9liwenjson10is__prefix(prefix, segs) {
  if (prefix.len >= segs.len) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < prefix.len) {
      if (i < 0 || i >= prefix.len) {
        $panic();
      }
      const _tmp$2 = prefix.buf[i];
      if (i < 0 || i >= segs.len) {
        $panic();
      }
      if (!_M0FP211zhanshishan9liwenjson10seg__equal(_tmp$2, segs.buf[i])) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, e) {
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.events, e);
  _M0MPC15array5Array4pushGiE(self.events_at, self.cur_at);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self) {
  if (self.concluded) {
    if (self.ready_standing) {
      self.ready_standing = false;
      self.verdict_at = self.cur_at >= 0 ? self.cur_at : self.bytes;
      _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent11RootInvalid(self.cur_at >= 0 ? self.cur_at : self.bytes));
    }
    return undefined;
  }
  self.concluded = true;
  self.verdict_at = self.cur_at >= 0 ? self.cur_at : self.bytes;
  _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent11RootInvalid(self.cur_at >= 0 ? self.cur_at : self.bytes));
}
function _M0FP211zhanshishan9liwenjson8kind__of(v) {
  switch (v.$tag) {
    case 0: {
      return "null";
    }
    case 1: {
      return "boolean";
    }
    case 2: {
      return "boolean";
    }
    case 3: {
      return "number";
    }
    case 4: {
      return "string";
    }
    case 5: {
      return "array";
    }
    default: {
      return "object";
    }
  }
}
function _M0FP211zhanshishan9liwenjson15declared__names(members) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 123);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < members.len) {
      if (i > 0) {
        const _p = ", ";
        sb.val = `${sb.val}${_p}`;
      }
      if (i < 0 || i >= members.len) {
        $panic();
      }
      const _p = members.buf[i].key;
      sb.val = `${sb.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson18undeclared__member(members, map) {
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(map);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _k = _x._0;
      let declared = false;
      const _bind$2 = members.len;
      const _bind$3 = members.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const m = _bind$3[_];
          if (m.key === _k) {
            declared = true;
            break;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!declared) {
        return _k;
      }
      continue;
    }
  }
  return undefined;
}
function _M0FP211zhanshishan9liwenjson16closure__problem(inner, c, v) {
  if (!c.additional_properties_closed) {
    return undefined;
  }
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson6Schema9structure(inner);
    if (_bind.$tag === 7) {
      const _Obj = _bind;
      const _members = _Obj._0;
      if (v.$tag === 6) {
        const _Object = v;
        const _map = _Object._0;
        const _bind$2 = _M0FP211zhanshishan9liwenjson18undeclared__member(_members, _map);
        if (_bind$2 === undefined) {
          return undefined;
        } else {
          const _Some = _bind$2;
          const _k = _Some;
          return `object with no member outside ${_M0FP211zhanshishan9liwenjson15declared__names(_members)} (got \`${_k}\`)`;
        }
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return undefined;
}
function _M0FP211zhanshishan9liwenjson11number__dec(v) {
  if (v.$tag === 3) {
    const _Number = v;
    const _d = _Number._0;
    const _repr = _Number._1;
    return _M0MP211zhanshishan9liwenjson3Dec10of__number(_d, _repr);
  } else {
    return undefined;
  }
}
function _M0FP211zhanshishan9liwenjson11is__integer(v) {
  if (v.$tag === 3) {
    const _bind = _M0FP211zhanshishan9liwenjson11number__dec(v);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _dec = _Some;
      return _dec.digits === "0" || _dec.exp >= 0;
    }
  } else {
    return false;
  }
}
function _M0FP211zhanshishan9liwenjson13kind__accepts(schema, v) {
  let _tmp = schema;
  _L: while (true) {
    const schema$2 = _tmp;
    switch (schema$2.$tag) {
      case 8: {
        const _Constrained = schema$2;
        const _inner = _Constrained._0;
        _tmp = _inner;
        continue _L;
      }
      case 0: {
        return true;
      }
      case 1: {
        if (v.$tag === 0) {
          return true;
        } else {
          return false;
        }
      }
      case 2: {
        switch (v.$tag) {
          case 1: {
            return true;
          }
          case 2: {
            return true;
          }
          default: {
            return false;
          }
        }
      }
      case 3: {
        if (v.$tag === 3) {
          return true;
        } else {
          return false;
        }
      }
      case 4: {
        if (v.$tag === 3) {
          return _M0FP211zhanshishan9liwenjson11is__integer(v);
        } else {
          return false;
        }
      }
      case 5: {
        if (v.$tag === 4) {
          return true;
        } else {
          return false;
        }
      }
      case 6: {
        if (v.$tag === 5) {
          return true;
        } else {
          return false;
        }
      }
      default: {
        if (v.$tag === 6) {
          return true;
        } else {
          return false;
        }
      }
    }
  }
}
function _M0FP211zhanshishan9liwenjson15class__unit__in(inner, u) {
  const n = inner.length;
  let i = 0;
  let negated = false;
  if (n > 0 && (0 >>> 0 < inner.length ? inner.charCodeAt(0) : $oob()) === 94) {
    negated = true;
    i = 1;
  }
  let hit = false;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const c = _tmp >>> 0 < inner.length ? inner.charCodeAt(_tmp) : $oob();
      if (c === 92 && (i + 1 | 0) < n) {
        const _tmp$2 = i + 1 | 0;
        const e = _tmp$2 >>> 0 < inner.length ? inner.charCodeAt(_tmp$2) : $oob();
        _L: {
          _L$2: {
            switch (e) {
              case 100: {
                if (u >= 48 && u <= 57) {
                  hit = true;
                }
                break;
              }
              case 119: {
                if (u >= 48 && u <= 57 || (u >= 65 && u <= 90 || (u >= 97 && u <= 122 || u === 95))) {
                  hit = true;
                }
                break;
              }
              case 115: {
                if (u === 32 || (u === 9 || (u === 10 || (u === 13 || (u === 11 || u === 12))))) {
                  hit = true;
                }
                break;
              }
              case 110: {
                if (u === 10) {
                  hit = true;
                }
                break;
              }
              case 116: {
                if (u === 9) {
                  hit = true;
                }
                break;
              }
              case 114: {
                if (u === 13) {
                  hit = true;
                }
                break;
              }
              case 92: {
                break _L$2;
              }
              case 93: {
                break _L$2;
              }
              case 45: {
                break _L$2;
              }
              case 94: {
                break _L$2;
              }
            }
            break _L;
          }
          if (u === e) {
            hit = true;
          }
        }
        i = i + 2 | 0;
        continue;
      }
      if (c === 45 && (i > 0 && (i + 1 | 0) < n)) {
        const _tmp$2 = i - 1 | 0;
        const lo = _tmp$2 >>> 0 < inner.length ? inner.charCodeAt(_tmp$2) : $oob();
        const _tmp$3 = i + 1 | 0;
        const hi = _tmp$3 >>> 0 < inner.length ? inner.charCodeAt(_tmp$3) : $oob();
        if (u >= lo && u <= hi) {
          hit = true;
        }
        i = i + 2 | 0;
        continue;
      }
      if (u === c) {
        hit = true;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return negated ? !hit : hit;
}
function _M0FP211zhanshishan9liwenjson14class__accepts(inner, s) {
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < s.length) {
      if (!_M0FP211zhanshishan9liwenjson15class__unit__in(inner, k >>> 0 < s.length ? s.charCodeAt(k) : $oob())) {
        return false;
      }
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson12code__points(s) {
  let n = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      n = n + 1 | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP211zhanshishan9liwenjson3Dec18magnitude__compare(self, other) {
  if (self.digits === "0") {
    return other.digits === "0" ? 0 : -1;
  }
  if (other.digits === "0") {
    return 1;
  }
  const a = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(self.digits.length)) + BigInt.asUintN(64, BigInt(self.exp)));
  const b = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(other.digits.length)) + BigInt.asUintN(64, BigInt(other.exp)));
  if (BigInt.asUintN(64, a) !== BigInt.asUintN(64, b)) {
    return BigInt.asIntN(64, a) < BigInt.asIntN(64, b) ? -1 : 1;
  }
  const n = self.digits.length > other.digits.length ? self.digits.length : other.digits.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      let x;
      if (i < self.digits.length) {
        const _tmp$2 = self.digits;
        x = i >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(i) : $oob();
      } else {
        x = 48;
      }
      let y;
      if (i < other.digits.length) {
        const _tmp$2 = other.digits;
        y = i >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(i) : $oob();
      } else {
        y = 48;
      }
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0MP211zhanshishan9liwenjson3Dec7compare(self, other) {
  if (self.digits === "0" && other.digits === "0") {
    return 0;
  }
  const _p = self.negative;
  const _p$2 = other.negative;
  if (!(_p === _p$2)) {
    return self.negative ? -1 : 1;
  }
  const mag = _M0MP211zhanshishan9liwenjson3Dec18magnitude__compare(self, other);
  return self.negative ? -mag | 0 : mag;
}
function _M0MP211zhanshishan9liwenjson11Constraints9violation(self, base, v) {
  const _bind = self.minimum;
  let has_bound;
  if (_bind === undefined) {
    const _bind$2 = self.exclusive_minimum;
    if (_bind$2 === undefined) {
      const _bind$3 = self.maximum;
      if (_bind$3 === undefined) {
        const _bind$4 = self.exclusive_maximum;
        has_bound = !(_bind$4 === undefined);
      } else {
        has_bound = true;
      }
    } else {
      has_bound = true;
    }
  } else {
    has_bound = true;
  }
  if (v.$tag === 3) {
    const _bind$2 = _M0FP211zhanshishan9liwenjson11number__dec(v);
    if (_bind$2 === undefined) {
      if (has_bound) {
        return `${base} with an exactly comparable decimal value`;
      }
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _bind$3 = self.minimum;
      if (_bind$3 === undefined) {
      } else {
        const _Some$2 = _bind$3;
        const _m = _Some$2;
        if (_M0MP211zhanshishan9liwenjson3Dec7compare(_x, _m) < 0) {
          return `${base} >= ${_M0FP211zhanshishan9liwenjson24constraint__number__text(_m)}`;
        }
      }
      const _bind$4 = self.exclusive_minimum;
      if (_bind$4 === undefined) {
      } else {
        const _Some$2 = _bind$4;
        const _m = _Some$2;
        if (_M0MP211zhanshishan9liwenjson3Dec7compare(_x, _m) <= 0) {
          return `${base} > ${_M0FP211zhanshishan9liwenjson24constraint__number__text(_m)}`;
        }
      }
      const _bind$5 = self.maximum;
      if (_bind$5 === undefined) {
      } else {
        const _Some$2 = _bind$5;
        const _m = _Some$2;
        if (_M0MP211zhanshishan9liwenjson3Dec7compare(_x, _m) > 0) {
          return `${base} <= ${_M0FP211zhanshishan9liwenjson24constraint__number__text(_m)}`;
        }
      }
      const _bind$6 = self.exclusive_maximum;
      if (_bind$6 === undefined) {
      } else {
        const _Some$2 = _bind$6;
        const _m = _Some$2;
        if (_M0MP211zhanshishan9liwenjson3Dec7compare(_x, _m) >= 0) {
          return `${base} < ${_M0FP211zhanshishan9liwenjson24constraint__number__text(_m)}`;
        }
      }
    }
  }
  if (v.$tag === 4) {
    const _String = v;
    const _s = _String._0;
    const len = _M0FP211zhanshishan9liwenjson12code__points(_s);
    const _bind$2 = self.min_length;
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _n = _Some;
      if (len < _n) {
        return `string with length >= ${_M0MPC13int3Int18to__string_2einner(_n, 10)}`;
      }
    }
    const _bind$3 = self.max_length;
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      if (len > _n) {
        return `string with length <= ${_M0MPC13int3Int18to__string_2einner(_n, 10)}`;
      }
    }
    const _bind$4 = self.pattern;
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const _cls = _Some;
      if (!_M0FP211zhanshishan9liwenjson14class__accepts(_cls, _s)) {
        return `string of characters in [${_cls}]`;
      }
    }
  }
  const _bind$2 = self.enum_values;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _vs = _Some;
    let hit = false;
    const _bind$3 = _vs.len;
    const _bind$4 = _vs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const e = _bind$4[_];
        if (_M0FP211zhanshishan9liwenjson11json__equal(e, v)) {
          hit = true;
          break;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (!hit) {
      return `one of ${_M0FP211zhanshishan9liwenjson20enum__literals__text(_vs)}`;
    }
  }
  return undefined;
}
function _M0MP211zhanshishan9liwenjson6Schema19constraint__problem(self, v) {
  let _tmp = self;
  while (true) {
    const self$2 = _tmp;
    if (self$2.$tag === 8) {
      const _Constrained = self$2;
      const _inner = _Constrained._0;
      const _c = _Constrained._1;
      if (!_M0FP211zhanshishan9liwenjson13kind__accepts(_inner, v)) {
        return undefined;
      } else {
        const _bind = _M0MP211zhanshishan9liwenjson11Constraints9violation(_c, _M0MP211zhanshishan9liwenjson6Schema4name(_inner), v);
        if (_bind === undefined) {
          const _bind$2 = _M0FP211zhanshishan9liwenjson16closure__problem(_inner, _c, v);
          if (_bind$2 === undefined) {
            _tmp = _inner;
            continue;
          } else {
            const _Some = _bind$2;
            const _e = _Some;
            return _e;
          }
        } else {
          const _Some = _bind;
          const _e = _Some;
          return _e;
        }
      }
    } else {
      return undefined;
    }
  }
}
function _M0FP211zhanshishan9liwenjson18mismatch__expected(schema, v) {
  const _bind = _M0MP211zhanshishan9liwenjson6Schema19constraint__problem(schema, v);
  if (_bind === undefined) {
    return _M0MP211zhanshishan9liwenjson6Schema11expectation(schema);
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0FP211zhanshishan9liwenjson14push__reversed(items, work) {
  let i = items.len;
  while (true) {
    if (i > 0) {
      i = i - 1 | 0;
      const _bind = i;
      if (_bind < 0 || _bind >= items.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, items.buf[_bind]);
      continue;
    } else {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Schema7accepts(self, v) {
  if (self.$tag === 8) {
    const _Constrained = self;
    const _inner = _Constrained._0;
    const _c = _Constrained._1;
    if (!_M0MP211zhanshishan9liwenjson6Schema7accepts(_inner, v)) {
      return false;
    } else {
      const _bind = _M0MP211zhanshishan9liwenjson11Constraints9violation(_c, _M0MP211zhanshishan9liwenjson6Schema4name(_inner), v);
      if (_bind === undefined) {
        const _bind$2 = _M0FP211zhanshishan9liwenjson16closure__problem(_inner, _c, v);
        return _bind$2 === undefined;
      } else {
        return false;
      }
    }
  } else {
    return _M0FP211zhanshishan9liwenjson13kind__accepts(self, v);
  }
}
function _M0FP211zhanshishan9liwenjson18walk__schema__step(schema, value, path, total, satisfied, missing, mismatched, work) {
  switch (schema.$tag) {
    case 7: {
      const _Obj = schema;
      const _members = _Obj._0;
      if (value.$tag === 6) {
        const _Object = value;
        const _map = _Object._0;
        const pending = new _M0TPB5ArrayGURP211zhanshishan9liwenjson6SchemaRPC14json4JsonsEE([], 0);
        const _bind = _members.len;
        const _bind$2 = _members.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            const m = _bind$2[_];
            _L: {
              const here = _M0FP211zhanshishan9liwenjson12path__append(path, m.key);
              const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(_map, m.key);
              let child;
              if (_bind$3 === undefined) {
                if (m.required) {
                  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(missing, here);
                }
                if (0 >= total.len) {
                  $panic();
                }
                const _bind$4 = total.buf[0] + 1 | 0;
                if (0 >= total.len) {
                  $panic();
                }
                total.buf[0] = _bind$4;
                break _L;
              } else {
                const _Some = _bind$3;
                child = _Some;
              }
              if (0 >= total.len) {
                $panic();
              }
              const _bind$4 = total.buf[0] + 1 | 0;
              if (0 >= total.len) {
                $panic();
              }
              total.buf[0] = _bind$4;
              if (_M0MP211zhanshishan9liwenjson6Schema7accepts(m.schema, child)) {
                if (0 >= satisfied.len) {
                  $panic();
                }
                const _bind$5 = satisfied.buf[0] + 1 | 0;
                if (0 >= satisfied.len) {
                  $panic();
                }
                satisfied.buf[0] = _bind$5;
                _L$2: {
                  _L$3: {
                    const _bind$6 = _M0MP211zhanshishan9liwenjson6Schema9structure(m.schema);
                    switch (_bind$6.$tag) {
                      case 7: {
                        break _L$3;
                      }
                      case 6: {
                        break _L$3;
                      }
                    }
                    break _L$2;
                  }
                  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(pending, { _0: m.schema, _1: child, _2: here });
                }
              } else {
                _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch(here, _M0FP211zhanshishan9liwenjson18mismatch__expected(m.schema, child), _M0FP211zhanshishan9liwenjson8kind__of(child)));
              }
              break _L;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP211zhanshishan9liwenjson14push__reversed(pending, work);
        return;
      } else {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch(path === "" ? "<root>" : path, "object", _M0FP211zhanshishan9liwenjson8kind__of(value)));
        return;
      }
    }
    case 6: {
      const _Arr = schema;
      const _inner = _Arr._0;
      if (value.$tag === 5) {
        const _Array = value;
        const _items = _Array._0;
        const pending = new _M0TPB5ArrayGURP211zhanshishan9liwenjson6SchemaRPC14json4JsonsEE([], 0);
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _items.len) {
            const here = _M0FP211zhanshishan9liwenjson12path__append(path, _M0MPC13int3Int18to__string_2einner(i, 10));
            if (i < 0 || i >= _items.len) {
              $panic();
            }
            if (_M0MP211zhanshishan9liwenjson6Schema7accepts(_inner, _items.buf[i])) {
              if (i < 0 || i >= _items.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(pending, { _0: _inner, _1: _items.buf[i], _2: here });
            } else {
              if (i < 0 || i >= _items.len) {
                $panic();
              }
              const _tmp$2 = _M0FP211zhanshishan9liwenjson18mismatch__expected(_inner, _items.buf[i]);
              if (i < 0 || i >= _items.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch(here, _tmp$2, _M0FP211zhanshishan9liwenjson8kind__of(_items.buf[i])));
            }
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP211zhanshishan9liwenjson14push__reversed(pending, work);
        return;
      } else {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch(path === "" ? "<root>" : path, "array", _M0FP211zhanshishan9liwenjson8kind__of(value)));
        return;
      }
    }
    case 8: {
      if (path === "" && !_M0MP211zhanshishan9liwenjson6Schema7accepts(schema, value)) {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch("<root>", _M0FP211zhanshishan9liwenjson18mismatch__expected(schema, value), _M0FP211zhanshishan9liwenjson8kind__of(value)));
        return;
      } else {
        const shape = _M0MP211zhanshishan9liwenjson6Schema9structure(schema);
        _L: {
          switch (shape.$tag) {
            case 7: {
              break _L;
            }
            case 6: {
              break _L;
            }
            default: {
              return;
            }
          }
        }
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, { _0: shape, _1: value, _2: path });
        return;
      }
    }
    default: {
      if (path === "" && !_M0MP211zhanshishan9liwenjson6Schema7accepts(schema, value)) {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(mismatched, new _M0TP211zhanshishan9liwenjson14SchemaMismatch("<root>", _M0MP211zhanshishan9liwenjson6Schema11expectation(schema), _M0FP211zhanshishan9liwenjson8kind__of(value)));
        return;
      } else {
        return;
      }
    }
  }
}
function _M0FP211zhanshishan9liwenjson12walk__schema(schema, value, path, total, satisfied, missing, mismatched) {
  const work = new _M0TPB5ArrayGURP211zhanshishan9liwenjson6SchemaRPC14json4JsonsEE([{ _0: schema, _1: value, _2: path }], 1);
  while (true) {
    if (work.len > 0) {
      const _bind = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      const _s = _bind._0;
      const _v = _bind._1;
      const _p = _bind._2;
      _M0FP211zhanshishan9liwenjson18walk__schema__step(_s, _v, _p, total, satisfied, missing, mismatched, work);
      continue;
    } else {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Schema8evaluate(self, value) {
  const total = new _M0TPB5ArrayGiE([0], 1);
  const satisfied = new _M0TPB5ArrayGiE([0], 1);
  const missing = new _M0TPB5ArrayGsE([], 0);
  const mismatched = new _M0TPB5ArrayGRP211zhanshishan9liwenjson14SchemaMismatchE([], 0);
  _M0FP211zhanshishan9liwenjson12walk__schema(self, value, "", total, satisfied, missing, mismatched);
  const ok = missing.len === 0 && mismatched.len === 0;
  if (0 >= total.len) {
    $panic();
  }
  const _tmp = total.buf[0];
  if (0 >= satisfied.len) {
    $panic();
  }
  return new _M0TP211zhanshishan9liwenjson13SchemaVerdict(_tmp, satisfied.buf[0], missing, mismatched, ok);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher15value__at__root(self) {
  const _bind = self.value;
  if (_bind === undefined) {
    const _bind$2 = [];
    const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
    return new _M0DTPC14json4Json6Object(_p);
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher6decide(self) {
  const verdict = _M0MP211zhanshishan9liwenjson6Schema8evaluate(self.schema, _M0MP211zhanshishan9liwenjson15SemanticWatcher15value__at__root(self));
  if (verdict.ok) {
    if (!self.concluded) {
      self.concluded = true;
      self.ready_standing = true;
      self.verdict_at = self.cur_at >= 0 ? self.cur_at : self.bytes;
      _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, _M0DTP211zhanshishan9liwenjson14ReadinessEvent9RootReady__);
      return;
    } else {
      return;
    }
  } else {
    _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
    return;
  }
}
function _M0FP211zhanshishan9liwenjson16readiness__child(v, seg) {
  _L: {
    switch (v.$tag) {
      case 6: {
        const _Object = v;
        const _m = _Object._0;
        if (seg.$tag === 0) {
          const _Key = seg;
          const _k = _Key._0;
          return _M0MPB3Map3getGsRPC14json4JsonE(_m, _k);
        } else {
          break _L;
        }
      }
      case 5: {
        const _Array = v;
        const _a = _Array._0;
        if (seg.$tag === 1) {
          const _Index = seg;
          const _i = _Index._0;
          if (_i >= 0 && _i < _a.len) {
            if (_i < 0 || _i >= _a.len) {
              $panic();
            }
            return _a.buf[_i];
          } else {
            return undefined;
          }
        } else {
          break _L;
        }
      }
      default: {
        break _L;
      }
    }
  }
  return undefined;
}
function _M0FP211zhanshishan9liwenjson20readiness__container(seg) {
  if (seg.$tag === 0) {
    const _bind = [];
    const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
    return new _M0DTPC14json4Json6Object(_p);
  } else {
    const _p = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    return new _M0DTPC14json4Json5Array(_p);
  }
}
function _M0FP211zhanshishan9liwenjson14readiness__put(v, seg, child) {
  switch (v.$tag) {
    case 6: {
      const _Object = v;
      const _m = _Object._0;
      if (seg.$tag === 0) {
        const _Key = seg;
        const _k = _Key._0;
        _M0MPB3Map3setGsRPC14json4JsonE(_m, _k, child);
        return;
      } else {
        return;
      }
    }
    case 5: {
      const _Array = v;
      const _a = _Array._0;
      if (seg.$tag === 1) {
        const _Index = seg;
        const _i = _Index._0;
        if (_i >= 0) {
          while (true) {
            if (_a.len <= _i) {
              _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(_a, _M0DTPC14json4Json4Null__);
              continue;
            } else {
              break;
            }
          }
          if (_i < 0 || _i >= _a.len) {
            $panic();
          }
          _a.buf[_i] = child;
          return;
        } else {
          return;
        }
      } else {
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher6replay(self, d) {
  let parent = undefined;
  let current = self.value;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < d.path.len) {
      const _bind = current;
      let node;
      if (_bind === undefined) {
        const _bind$2 = d.path;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        node = _M0FP211zhanshishan9liwenjson20readiness__container(_bind$2.buf[i]);
      } else {
        const _Some = _bind;
        node = _Some;
      }
      const _bind$2 = parent;
      if (_bind$2 === undefined) {
        self.value = node;
      } else {
        const _Some = _bind$2;
        const _p = _Some;
        const _bind$3 = d.path;
        const _bind$4 = i - 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        _M0FP211zhanshishan9liwenjson14readiness__put(_p, _bind$3.buf[_bind$4], node);
      }
      parent = node;
      const _bind$3 = d.path;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      current = _M0FP211zhanshishan9liwenjson16readiness__child(node, _bind$3.buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let replacement;
  _L: {
    _L$2: {
      const _bind = d.op;
      switch (_bind) {
        case 0: {
          break _L$2;
        }
        case 2: {
          break _L$2;
        }
        default: {
          let _p;
          _L$3: {
            _L$4: {
              const _bind$2 = current;
              if (_bind$2 === undefined) {
                break _L$4;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                if (_x.$tag === 4) {
                  const _String = _x;
                  const _s = _String._0;
                  _p = `${_s}${d.text}`;
                } else {
                  break _L$4;
                }
              }
              break _L$3;
            }
            _p = d.text;
          }
          replacement = new _M0DTPC14json4Json6String(_p);
        }
      }
      break _L;
    }
    replacement = _M0MPC16option6Option3mapGRPC14json4JsonRPC14json4JsonE(d.value, _M0FP211zhanshishan9liwenjson10copy__json);
  }
  const _bind = parent;
  if (_bind === undefined) {
    self.value = replacement;
    return;
  } else {
    const _Some = _bind;
    const _p = _Some;
    if (replacement === undefined) {
      return;
    } else {
      const _Some$2 = replacement;
      const _v = _Some$2;
      const _bind$2 = d.path;
      const _bind$3 = d.path.len - 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
        $panic();
      }
      _M0FP211zhanshishan9liwenjson14readiness__put(_p, _bind$2.buf[_bind$3], _v);
      return;
    }
  }
}
function _M0FP211zhanshishan9liwenjson12path__extend(base, rest) {
  if (rest === "") {
    return base;
  }
  let out = base;
  const _bind = _M0FP211zhanshishan9liwenjson11path__texts(rest);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const step = _bind$3[_];
      out = _M0FP211zhanshishan9liwenjson12path__append(out, step);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211zhanshishan9liwenjson21substructure__problem(decl, v) {
  const verdict = _M0MP211zhanshishan9liwenjson6Schema8evaluate(decl, v);
  const _bind = verdict.mismatched;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  while (true) {
    if (0 < _bind$2) {
      const m = _bind$3[0];
      return { _0: m.path, _1: m.expected };
    } else {
      break;
    }
  }
  const _bind$4 = verdict.missing;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  while (true) {
    if (0 < _bind$5) {
      const p = _bind$6[0];
      return { _0: p, _1: "missing" };
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP211zhanshishan9liwenjson12lookup__path(v, path) {
  let cur = v;
  const _bind = _M0FP211zhanshishan9liwenjson11path__texts(path);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const step = _bind$3[_];
      const _bind$4 = cur;
      let _tmp$2;
      switch (_bind$4.$tag) {
        case 6: {
          const _Object = _bind$4;
          const _map = _Object._0;
          const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(_map, step);
          if (_bind$5 === undefined) {
            return undefined;
          } else {
            const _Some = _bind$5;
            _tmp$2 = _Some;
          }
          break;
        }
        case 5: {
          const _Array = _bind$4;
          const _items = _Array._0;
          const idx = _M0FP211zhanshishan9liwenjson17path__index__step(step);
          if (idx < 0 || idx >= _items.len) {
            return undefined;
          }
          if (idx < 0 || idx >= _items.len) {
            $panic();
          }
          _tmp$2 = _items.buf[idx];
          break;
        }
        default: {
          return undefined;
        }
      }
      cur = _tmp$2;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return cur;
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher9value__at(self, i) {
  const _tmp = _M0MP211zhanshishan9liwenjson15SemanticWatcher15value__at__root(self);
  const _bind = self.watched;
  if (i < 0 || i >= _bind.len) {
    $panic();
  }
  return _M0FP211zhanshishan9liwenjson12lookup__path(_tmp, _bind.buf[i].path);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher6settle(self, i) {
  const _bind = self.settled;
  if (i < 0 || i >= _bind.len) {
    $panic();
  }
  _bind.buf[i] = true;
  self.settled_count = self.settled_count + 1 | 0;
  const _bind$2 = self.watched;
  if (i < 0 || i >= _bind$2.len) {
    $panic();
  }
  const decl = _bind$2.buf[i].decl;
  const _bind$3 = _M0MP211zhanshishan9liwenjson15SemanticWatcher9value__at(self, i);
  let v;
  if (_bind$3 === undefined) {
    const _bind$4 = self.watched;
    if (i < 0 || i >= _bind$4.len) {
      $panic();
    }
    const _bind$5 = self.watched;
    if (i < 0 || i >= _bind$5.len) {
      $panic();
    }
    _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldMissing(_bind$4.buf[i].path, _bind$5.buf[i].expect));
    _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
    return undefined;
  } else {
    const _Some = _bind$3;
    v = _Some;
  }
  if (_M0MP211zhanshishan9liwenjson6Schema7accepts(decl, v)) {
    const _bind$4 = _M0FP211zhanshishan9liwenjson21substructure__problem(decl, v);
    if (_bind$4 === undefined) {
      const _bind$5 = self.watched;
      if (i < 0 || i >= _bind$5.len) {
        $panic();
      }
      _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent10FieldReady(_bind$5.buf[i].path));
    } else {
      const _Some = _bind$4;
      const _x = _Some;
      const _p = _x._0;
      const _e = _x._1;
      let here;
      if (_p === "<root>") {
        const _bind$5 = self.watched;
        if (i < 0 || i >= _bind$5.len) {
          $panic();
        }
        here = _bind$5.buf[i].path;
      } else {
        const _bind$5 = self.watched;
        if (i < 0 || i >= _bind$5.len) {
          $panic();
        }
        here = _M0FP211zhanshishan9liwenjson12path__extend(_bind$5.buf[i].path, _p);
      }
      _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent15FieldIncomplete(here, _e));
    }
    return undefined;
  }
  const _bind$4 = _M0MP211zhanshishan9liwenjson6Schema19constraint__problem(decl, v);
  if (_bind$4 === undefined) {
    const _bind$5 = self.watched;
    if (i < 0 || i >= _bind$5.len) {
      $panic();
    }
    const _bind$6 = self.watched;
    if (i < 0 || i >= _bind$6.len) {
      $panic();
    }
    _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent12FieldInvalid(_bind$5.buf[i].path, _bind$6.buf[i].expect));
  } else {
    const _Some = _bind$4;
    const _e = _Some;
    const _bind$5 = self.watched;
    if (i < 0 || i >= _bind$5.len) {
      $panic();
    }
    _M0MP211zhanshishan9liwenjson15SemanticWatcher4emit(self, new _M0DTP211zhanshishan9liwenjson14ReadinessEvent13FieldRejected(_bind$5.buf[i].path, _e, _M0FP211zhanshishan9liwenjson8kind__of(v)));
  }
  _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher7verdict(self) {
  return _M0MP211zhanshishan9liwenjson6Schema8evaluate(self.schema, _M0MP211zhanshishan9liwenjson15SemanticWatcher15value__at__root(self));
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher9on__delta(self, d) {
  _M0MP211zhanshishan9liwenjson15SemanticWatcher6replay(self, d);
  self.cur_at = self.in_finish ? -1 : d.at;
  let _tmp;
  if (d.path.len === 0) {
    const _bind = d.op;
    let _tmp$2;
    if (_bind === 2) {
      _tmp$2 = true;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (!_tmp) {
    const _bind = d.op;
    if (_bind === 1) {
    } else {
      if (self.syntax_at < d.at) {
        self.syntax_at = d.at;
      }
    }
  }
  const closed = _M0FP211zhanshishan9liwenjson12delta__final(d);
  if (closed && d.path.len > 0) {
    const _bind = d.path;
    if (0 >= _bind.len) {
      $panic();
    }
    const _bind$2 = _bind.buf[0];
    let head;
    if (_bind$2.$tag === 0) {
      const _Key = _bind$2;
      head = _Key._0;
    } else {
      const _Index = _bind$2;
      const _i = _Index._0;
      head = _M0MPC13int3Int18to__string_2einner(_i, 10);
    }
    const _bind$3 = _M0MPB3Map3getGsRPB5ArrayGiEE(self.index, head);
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _cands = _Some;
      const _bind$4 = _cands.len;
      const _bind$5 = _cands.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const i = _bind$5[_];
          _L: {
            const _bind$6 = self.watched;
            if (i < 0 || i >= _bind$6.len) {
              $panic();
            }
            if (!_M0FP211zhanshishan9liwenjson8on__path(d, _bind$6.buf[i].segs)) {
              break _L;
            }
            const _bind$7 = self.settled;
            if (i < 0 || i >= _bind$7.len) {
              $panic();
            }
            if (_bind$7.buf[i]) {
              self.conflict = true;
            } else {
              _M0MP211zhanshishan9liwenjson15SemanticWatcher6settle(self, i);
              if (self.settled_count === self.watched.len) {
                self.settled_at = d.at;
              }
            }
            break _L;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const _bind = d.op;
  if (_bind === 2) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < self.watched.len) {
        let _tmp$3;
        const _bind$2 = self.settled;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        if (!_bind$2.buf[i]) {
          const _tmp$4 = d.path;
          const _bind$3 = self.watched;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          _tmp$3 = _M0FP211zhanshishan9liwenjson10is__prefix(_tmp$4, _bind$3.buf[i].segs);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _M0MP211zhanshishan9liwenjson15SemanticWatcher6settle(self, i);
          if (self.settled_count === self.watched.len) {
            self.settled_at = d.at;
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let root_closed;
  if (d.path.len === 0) {
    const _bind$2 = d.op;
    let _tmp$2;
    if (_bind$2 === 2) {
      _tmp$2 = true;
    } else {
      _tmp$2 = false;
    }
    root_closed = _tmp$2;
  } else {
    root_closed = false;
  }
  if (root_closed) {
    self.checked = true;
    if (self.conflict) {
      if (!_M0MP211zhanshishan9liwenjson15SemanticWatcher7verdict(self).ok) {
        _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
        return;
      } else {
        return;
      }
    } else {
      _M0MP211zhanshishan9liwenjson15SemanticWatcher6decide(self);
      return;
    }
  } else {
    if (!self.conflict && (!self.concluded && (!self.checked && (self.settled_count === self.watched.len && (self.watched.len > 0 && !self.needs_root_close))))) {
      self.checked = true;
      _M0MP211zhanshishan9liwenjson15SemanticWatcher6decide(self);
      return;
    } else {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher4feed(self, chunk) {
  const _bind = _M0MP211zhanshishan9liwenjson13PartialParser4feed(self.parser, chunk);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  self.bytes = self.bytes + chunk.length | 0;
  const _bind$2 = _M0MP211zhanshishan9liwenjson13PartialParser13drain__deltas(self.parser);
  let _bind$3;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _bind$3 = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      _M0MP211zhanshishan9liwenjson15SemanticWatcher9on__delta(self, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher17drain__events__at(self) {
  const out = new _M0TPB5ArrayGURP211zhanshishan9liwenjson14ReadinessEventiEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.events.len) {
      const _bind = self.events;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[i];
      const _bind$2 = self.events_at;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, { _0: _tmp$2, _1: _bind$2.buf[i] });
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.events = new _M0TPB5ArrayGRP211zhanshishan9liwenjson14ReadinessEventE([], 0);
  self.events_at = new _M0TPB5ArrayGiE([], 0);
  return out;
}
function _M0MP211zhanshishan9liwenjson9RenderBuf7reserve(self, n) {
  if (self.overflow) {
    return false;
  }
  if (BigInt.asIntN(64, self.limit) >= BigInt.asIntN(64, 0n) && BigInt.asIntN(64, n) > BigInt.asIntN(64, BigInt.asUintN(64, self.limit - self.used))) {
    self.overflow = true;
    return false;
  }
  self.used = BigInt.asUintN(64, self.used + n);
  return true;
}
function _M0MP211zhanshishan9liwenjson9RenderBuf3pad(self, depth, indent) {
  const total = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(depth)) * BigInt.asUintN(64, BigInt(indent)));
  if (BigInt.asIntN(64, total) <= BigInt.asIntN(64, 0n)) {
    return undefined;
  }
  if (!_M0MP211zhanshishan9liwenjson9RenderBuf7reserve(self, total)) {
    return undefined;
  }
  let left = total;
  while (true) {
    if (BigInt.asIntN(64, left) >= BigInt.asIntN(64, 64n)) {
      const _p = self.sb;
      _p.val = `${_p.val}${_M0MP211zhanshishan9liwenjson9RenderBuf3padN5chunkS4817}`;
      left = BigInt.asUintN(64, left - 64n);
      continue;
    } else {
      break;
    }
  }
  let i = 0n;
  while (true) {
    if (BigInt.asIntN(64, i) < BigInt.asIntN(64, left)) {
      _M0IPB13StringBuilderPB6Logger11write__char(self.sb, 32);
      i = BigInt.asUintN(64, i + 1n);
      continue;
    } else {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(self, c) {
  if (_M0MP211zhanshishan9liwenjson9RenderBuf7reserve(self, 1n)) {
    _M0IPB13StringBuilderPB6Logger11write__char(self.sb, c);
    return;
  } else {
    return;
  }
}
function _M0FP211zhanshishan9liwenjson17write__close__pad(buf, depth, indent) {
  if (indent > 0) {
    _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 10);
    _M0MP211zhanshishan9liwenjson9RenderBuf3pad(buf, depth, indent);
    return;
  } else {
    return;
  }
}
function _M0FP211zhanshishan9liwenjson16write__open__pad(buf, depth, indent) {
  if (indent > 0) {
    _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 10);
    _M0MP211zhanshishan9liwenjson9RenderBuf3pad(buf, depth + 1 | 0, indent);
    return;
  } else {
    return;
  }
}
function _M0FP211zhanshishan9liwenjson16write__separator(buf, depth, indent) {
  _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 44);
  if (indent > 0) {
    _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 10);
    _M0MP211zhanshishan9liwenjson9RenderBuf3pad(buf, depth + 1 | 0, indent);
    return;
  } else {
    return;
  }
}
function _M0FP211zhanshishan9liwenjson17render__array__at(buf, items, i, indent, depth, work) {
  if (i >= items.len) {
    _M0FP211zhanshishan9liwenjson17write__close__pad(buf, depth, indent);
    _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 93);
    return undefined;
  }
  if (i > 0) {
    _M0FP211zhanshishan9liwenjson16write__separator(buf, depth, indent);
  } else {
    _M0FP211zhanshishan9liwenjson16write__open__pad(buf, depth, indent);
  }
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep7ArrayAt(items, i + 1 | 0, depth));
  if (i < 0 || i >= items.len) {
    $panic();
  }
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep5Value(items.buf[i], depth + 1 | 0));
}
function _M0FP211zhanshishan9liwenjson15utf8__byte__len(s) {
  let n = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const cp = _decoded_char;
      n = n + (cp <= 127 ? 1 : cp <= 2047 ? 2 : cp <= 65535 ? 3 : 4) | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP211zhanshishan9liwenjson9RenderBuf5write(self, s) {
  const n = BigInt.asUintN(64, BigInt(_M0FP211zhanshishan9liwenjson15utf8__byte__len(s)));
  if (_M0MP211zhanshishan9liwenjson9RenderBuf7reserve(self, n)) {
    const _p = self.sb;
    _p.val = `${_p.val}${s}`;
    return;
  } else {
    return;
  }
}
function _M0MP211zhanshishan9liwenjson9RenderBuf19write__json__string(self, s) {
  if (self.overflow) {
    return undefined;
  }
  if (BigInt.asIntN(64, self.limit) >= BigInt.asIntN(64, 0n) && BigInt.asIntN(64, BigInt.asUintN(64, BigInt(_M0FP211zhanshishan9liwenjson15utf8__byte__len(s)))) > BigInt.asIntN(64, BigInt.asUintN(64, self.limit - self.used))) {
    self.overflow = true;
    return undefined;
  }
  _M0MP211zhanshishan9liwenjson9RenderBuf5write(self, _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6String(s), false, 0, undefined));
}
function _M0FP211zhanshishan9liwenjson18render__object__at(buf, entries, i, indent, depth, work) {
  if (i >= entries.len) {
    _M0FP211zhanshishan9liwenjson17write__close__pad(buf, depth, indent);
    _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 125);
    return undefined;
  }
  if (i > 0) {
    _M0FP211zhanshishan9liwenjson16write__separator(buf, depth, indent);
  } else {
    _M0FP211zhanshishan9liwenjson16write__open__pad(buf, depth, indent);
  }
  if (i < 0 || i >= entries.len) {
    $panic();
  }
  const _bind = entries.buf[i];
  const _k = _bind._0;
  const _item = _bind._1;
  _M0MP211zhanshishan9liwenjson9RenderBuf19write__json__string(buf, _k);
  _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, indent > 0 ? ": " : ":");
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep8ObjectAt(entries, i + 1 | 0, depth));
  _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep5Value(_item, depth + 1 | 0));
}
function _M0FP211zhanshishan9liwenjson13render__value(buf, v, depth, work) {
  switch (v.$tag) {
    case 0: {
      _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, "null");
      return;
    }
    case 1: {
      _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, "true");
      return;
    }
    case 2: {
      _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, "false");
      return;
    }
    case 3: {
      const _Number = v;
      const _repr = _Number._1;
      if (_repr === undefined) {
        _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, _M0MPC14json4Json17stringify_2einner(v, false, 0, undefined));
        return;
      } else {
        const _Some = _repr;
        const _text = _Some;
        _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, _text);
        return;
      }
    }
    case 4: {
      const _String = v;
      const _s = _String._0;
      _M0MP211zhanshishan9liwenjson9RenderBuf19write__json__string(buf, _s);
      return;
    }
    case 5: {
      const _Array = v;
      const _items = _Array._0;
      if (_items.len === 0) {
        _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, "[]");
        return;
      } else {
        _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 91);
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep7ArrayAt(_items, 0, depth));
        return;
      }
    }
    default: {
      const _Object = v;
      const _map = _Object._0;
      if (_map.size === 0) {
        _M0MP211zhanshishan9liwenjson9RenderBuf5write(buf, "{}");
        return;
      } else {
        _M0MP211zhanshishan9liwenjson9RenderBuf11write__char(buf, 123);
        const entries = new _M0TPB5ArrayGUsRPC14json4JsonEE([], 0);
        const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_map);
        while (true) {
          const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _x = _Some;
            const _k = _x._0;
            const _item = _x._1;
            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(entries, { _0: _k, _1: _item });
            continue;
          }
        }
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(work, new _M0DTP211zhanshishan9liwenjson10RenderStep8ObjectAt(entries, 0, depth));
        return;
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson9RenderBuf3new(limit) {
  return new _M0TP211zhanshishan9liwenjson9RenderBuf(_M0MPB13StringBuilder21StringBuilder_2einner(8), limit, 0n, false);
}
function _M0FP211zhanshishan9liwenjson11render__raw(v, indent, limit) {
  const buf = _M0MP211zhanshishan9liwenjson9RenderBuf3new(limit);
  const work = new _M0TPB5ArrayGRP211zhanshishan9liwenjson10RenderStepE([new _M0DTP211zhanshishan9liwenjson10RenderStep5Value(v, 0)], 1);
  while (true) {
    if (work.len > 0) {
      if (buf.overflow) {
        break;
      }
      const _bind = _M0MPC15array5Array6removeGRP211zhanshishan9liwenjson10RenderStepE(work, work.len - 1 | 0);
      switch (_bind.$tag) {
        case 0: {
          const _Value = _bind;
          const _x = _Value._0;
          const _depth = _Value._1;
          _M0FP211zhanshishan9liwenjson13render__value(buf, _x, _depth, work);
          break;
        }
        case 1: {
          const _ArrayAt = _bind;
          const _items = _ArrayAt._0;
          const _i = _ArrayAt._1;
          const _depth$2 = _ArrayAt._2;
          _M0FP211zhanshishan9liwenjson17render__array__at(buf, _items, _i, indent, _depth$2, work);
          break;
        }
        default: {
          const _ObjectAt = _bind;
          const _entries = _ObjectAt._0;
          const _i$2 = _ObjectAt._1;
          const _depth$3 = _ObjectAt._2;
          _M0FP211zhanshishan9liwenjson18render__object__at(buf, _entries, _i$2, indent, _depth$3, work);
        }
      }
      continue;
    } else {
      break;
    }
  }
  const _p = buf.sb;
  return { _0: _p.val, _1: buf.overflow };
}
function _M0FP211zhanshishan9liwenjson15render__checked(v, indent, limit) {
  const _bind = _M0FP211zhanshishan9liwenjson11render__raw(v, indent, BigInt.asUintN(64, BigInt(limit)));
  const _text = _bind._0;
  const _overflow = _bind._1;
  if (_overflow) {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eOutputLimit(limit));
  }
  return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_text);
}
function _M0MP211zhanshishan9liwenjson6Engine15finalize__token(self) {
  _L: {
    const _bind = self.tok;
    switch (_bind.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
      }
      case 1: {
        const _TStr = _bind;
        const _is_key = _TStr._1;
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
        if (self.pending_high !== 0) {
          const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine22flush__lone__surrogate(self);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        if (self.esc !== 0) {
          const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 13, self.esc_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
          self.esc = 0;
        }
        const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 9, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        return _M0MP211zhanshishan9liwenjson6Engine14finish__string(self, _is_key);
      }
      case 2: {
        const _TStrPending = _bind;
        const _is_key$2 = _TStrPending._1;
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
        return _M0MP211zhanshishan9liwenjson6Engine14finish__string(self, _is_key$2);
      }
      case 3: {
        const _TBare = _bind;
        const _kind = _TBare._0;
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
        return _M0MP211zhanshishan9liwenjson6Engine14classify__bare(self, _kind);
      }
      case 4: {
        self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
        return _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, self.tok_start, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      }
      case 5: {
        break _L;
      }
      case 6: {
        break _L;
      }
      case 7: {
        break _L;
      }
      default: {
        break _L;
      }
    }
  }
  self.tok = _M0DTP211zhanshishan9liwenjson3Tok5TIdle__;
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0MP211zhanshishan9liwenjson8DeltaLog12intern__path(self, segs) {
  let cur = 0;
  const _bind = segs.len;
  const _bind$2 = segs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      let _tmp$2;
      if (seg.$tag === 0) {
        const _Key = seg;
        const _k = _Key._0;
        _tmp$2 = _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self, cur, _k, 0);
      } else {
        const _Index = seg;
        const _i = _Index._0;
        _tmp$2 = _M0MP211zhanshishan9liwenjson8DeltaLog6intern(self, cur, undefined, _i);
      }
      cur = _tmp$2;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return cur;
}
function _M0MP211zhanshishan9liwenjson6Engine17push__delta__path(self, d) {
  _M0MP211zhanshishan9liwenjson8DeltaLog4push(self.dlog, d.op, d.at, _M0MP211zhanshishan9liwenjson8DeltaLog12intern__path(self.dlog, d.path), d.value, d.text);
}
function _M0MP211zhanshishan9liwenjson6Engine11unwind__top(self) {
  const idx = self.stack.len - 1 | 0;
  const _bind = self.stack;
  if (idx < 0 || idx >= _bind.len) {
    $panic();
  }
  const f = _bind.buf[idx];
  if (f.synthetic) {
    _M0MPC15array5Array3popGRPC14json10WriteFrameE(self.stack);
    if (f.dirty) {
      const _p = _M0FP211zhanshishan9liwenjson13shrink__array(_M0FP211zhanshishan9liwenjson12frame__items(f));
      self.root = new _M0DTPC14json4Json5Array(_p);
      self.phase = 2;
      if (self.opts.collect_deltas && f.announced) {
        const _p$2 = _M0FP211zhanshishan9liwenjson12frame__items(f);
        _M0MP211zhanshishan9liwenjson6Engine11delta__land(self, 0, new _M0DTPC14json4Json5Array(_p$2));
      }
      return new _M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(true);
    }
    return new _M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(false);
  }
  const _bind$2 = f.kind;
  let _tmp;
  if (_bind$2 === 0) {
    _L: {
      _L$2: {
        const _bind$3 = f.ctx;
        if (_bind$3 === 1) {
          break _L$2;
        } else {
          const _bind$4 = f.ctx;
          if (_bind$4 === 2) {
            break _L$2;
          } else {
            if (f.after_comma) {
              const _bind$5 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 4, f.last_comma, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _ok._0;
              } else {
                return _bind$5;
              }
            }
          }
        }
        break _L;
      }
      const _bind$3 = f.last_key;
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _k = _Some;
        const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 7, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0MP211zhanshishan9liwenjson6Engine6assign(self, idx, _k, _M0DTPC14json4Json4Null__);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
    }
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 8, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0MPC15array5Array3popGRPC14json10WriteFrameE(self.stack);
    const _p = _M0FP211zhanshishan9liwenjson11shrink__map(_M0FP211zhanshishan9liwenjson10frame__map(f));
    const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine11value__done(self, new _M0DTPC14json4Json6Object(_p));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _tmp = true;
  } else {
    if (f.after_comma) {
      const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 4, f.last_comma, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine6report(self, 8, _M0MP211zhanshishan9liwenjson6Engine8position(self), undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0MPC15array5Array3popGRPC14json10WriteFrameE(self.stack);
    const _p = _M0FP211zhanshishan9liwenjson13shrink__array(_M0FP211zhanshishan9liwenjson12frame__items(f));
    const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine11value__done(self, new _M0DTPC14json4Json5Array(_p));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _tmp = true;
  }
  return new _M0DTPC16result6ResultGbRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_tmp);
}
function _M0MP211zhanshishan9liwenjson6Engine14finish__engine(self) {
  self.finishing = true;
  _L: {
    _L$2: {
      const _bind = self.phase;
      switch (_bind) {
        case 3: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error55zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidState("finish called on a finished parser"));
  }
  if (self.utf8_need !== 0) {
    self.utf8_need = 0;
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eInvalidUtf8(self.utf8_start));
  }
  self.snap_stamp = self.snap_stamp + 1 | 0;
  if (self.concat_pending) {
    self.concat_pending = false;
    const _bind = _M0MP211zhanshishan9liwenjson6Engine6report(self, 15, self.concat_pos, undefined, _M0DTPC16option6OptionGORP211zhanshishan9liwenjson8SeverityE4None__, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = _M0MP211zhanshishan9liwenjson6Engine15finalize__token(self);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  let unwound = false;
  while (true) {
    if (self.stack.len > 0) {
      const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine11unwind__top(self);
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      if (_tmp) {
        unwound = true;
      }
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = self.root;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine14retry__prelude(self);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      self.phase = 4;
      if (!self.saw_content && !unwound) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(_M0DTPC15error5Error53zhanshishan_2fliwenjson_2eLIWENJSONError_2eEmptyInput__);
      }
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(self.nojson_pos.offset));
    } else {
      const _Some = _bind$4;
      const _result = _Some;
      self.phase = 3;
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_result);
    }
  } else {
    const _Some = _bind$2;
    const _value = _Some;
    self.phase = 3;
    let text;
    if (self.opts.want_text) {
      const _bind$3 = _M0FP211zhanshishan9liwenjson15render__checked(_value, self.opts.indent, self.opts.max_output_len);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        text = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      text = "";
    }
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson11FinalResult(text, _value, self.reps, 2, self.repairs_truncated, self.exactness, self.ambiguous));
  }
}
function _M0MP211zhanshishan9liwenjson6Engine14retry__prelude(self) {
  if (!self.opts.skip_prose || (self.prose_overflow || (!self.saw_content || self.prose_buf.len === 0))) {
    return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _tmp = self.opts;
  const retry = _M0MP211zhanshishan9liwenjson6Engine4make(new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, _tmp.max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, false, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, _tmp.collect_deltas, _tmp.reject_ambiguous, _tmp.max_output_len));
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = self.prose_buf;
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const u = _bind$3[_];
          const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine4step(retry, u);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            const _err = _bind$4;
            _try_err = _err._0;
            break _L$2;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0MP211zhanshishan9liwenjson6Engine14finish__engine(retry);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        result = _ok._0;
      } else {
        const _err = _bind$4;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    _L$3: {
      switch (_try_err.$tag) {
        case 18: {
          break _L$3;
        }
        case 19: {
          break _L$3;
        }
        default: {
          return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(_try_err);
        }
      }
    }
    return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (retry.saw_dropped_content) {
    return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind = _M0MP211zhanshishan9liwenjson6Engine13drain__deltas(retry);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      _M0MP211zhanshishan9liwenjson6Engine17push__delta__path(self, d);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.root = result.value;
  if (_M0MP211zhanshishan9liwenjson9Exactness4rank(result.exactness) > _M0MP211zhanshishan9liwenjson9Exactness4rank(self.exactness)) {
    self.exactness = result.exactness;
  }
  if (result.ambiguous) {
    self.ambiguous = true;
  }
  if (self.opts.collect_repairs) {
    const _bind$4 = result.repairs;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const r = _bind$6[_];
        if (self.reps.len < self.opts.max_repairs) {
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(self.reps, r);
        } else {
          self.repairs_truncated = true;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (result.repairs_truncated) {
    self.repairs_truncated = true;
  }
  return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(result);
}
function _M0MP211zhanshishan9liwenjson13PartialParser6finish(self) {
  let _err;
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson6Engine14finish__engine(self.engine);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err$2 = _bind;
      _err = _err$2._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_tmp);
  }
  self.engine.phase = 4;
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(_err);
}
function _M0MP211zhanshishan9liwenjson15SemanticWatcher6finish(self) {
  const _bind = _M0MP211zhanshishan9liwenjson13PartialParser6finish(self.parser);
  let fin;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    fin = _ok._0;
  } else {
    return _bind;
  }
  self.in_finish = true;
  const _bind$2 = _M0MP211zhanshishan9liwenjson13PartialParser13drain__deltas(self.parser);
  let _bind$3;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _bind$3 = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      _M0MP211zhanshishan9liwenjson15SemanticWatcher9on__delta(self, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.in_finish = false;
  self.cur_at = -1;
  self.value = _M0FP211zhanshishan9liwenjson10copy__json(fin.value);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < self.watched.len) {
      const _bind$6 = self.settled;
      if (i < 0 || i >= _bind$6.len) {
        $panic();
      }
      if (!_bind$6.buf[i]) {
        _M0MP211zhanshishan9liwenjson15SemanticWatcher6settle(self, i);
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.settled_at < 0 && self.settled_count === self.watched.len) {
    self.settled_at = self.bytes;
  }
  if (self.syntax_at < 0) {
    self.syntax_at = self.bytes;
  }
  if (!self.conflict) {
    self.checked = true;
    _M0MP211zhanshishan9liwenjson15SemanticWatcher6decide(self);
  } else {
    if (!_M0MP211zhanshishan9liwenjson15SemanticWatcher7verdict(self).ok) {
      _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
    }
  }
  if (!self.concluded) {
    _M0MP211zhanshishan9liwenjson15SemanticWatcher17conclude__invalid(self);
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11FinalResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(fin);
}
function _M0FP211zhanshishan9liwenjson10auto__step(n, step) {
  if (step > 0) {
    return step;
  } else {
    const auto = n / 1000 | 0;
    return auto < 1 ? 1 : auto;
  }
}
function _M0FP211zhanshishan9liwenjson8permille(part, whole) {
  if (whole <= 0) {
    return 1000;
  } else {
    const _tmp = BigInt.asUintN(64, BigInt(whole));
    if (_tmp === 0n) {
      $panic();
    }
    return Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(part)) * 1000n)) / BigInt.asIntN(64, _tmp)))) | 0;
  }
}
function _M0FP211zhanshishan9liwenjson16watch__readiness(input, schema, chunk, options) {
  const n = input.length;
  let _tmp;
  if (chunk === undefined) {
    _tmp = 0;
  } else {
    const _Some = chunk;
    _tmp = _Some;
  }
  const size = _M0FP211zhanshishan9liwenjson10auto__step(n, _tmp);
  const _bind = _M0MP211zhanshishan9liwenjson15SemanticWatcher3new(schema, options);
  let w;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    w = _ok._0;
  } else {
    return _bind;
  }
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtE([], 0);
  let i = 0;
  while (true) {
    if (i < n) {
      const next = (i + size | 0) > n ? n : i + size | 0;
      const _bind$2 = _M0MP211zhanshishan9liwenjson15SemanticWatcher4feed(w, _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input, i, next)));
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
      i = next;
      const _bind$3 = _M0MP211zhanshishan9liwenjson15SemanticWatcher17drain__events__at(w);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const pair = _bind$5[_];
          const _e = pair._0;
          const _at = pair._1;
          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0TP211zhanshishan9liwenjson16ReadinessEventAt(_e, _M0FP211zhanshishan9liwenjson8permille(_at, n)));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  let _try_err;
  _L: {
    _L$2: {
      const _bind$2 = _M0MP211zhanshishan9liwenjson15SemanticWatcher6finish(w);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson15SemanticWatcher17drain__events__at(w);
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const pair = _bind$4[_];
      const _e = pair._0;
      const _at = pair._1;
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0TP211zhanshishan9liwenjson16ReadinessEventAt(_e, _at < 0 ? -1 : _M0FP211zhanshishan9liwenjson8permille(_at, n)));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson16ReadinessEventAtERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(out);
}
function _M0MP211zhanshishan9liwenjson11Constraints4none() {
  return new _M0TP211zhanshishan9liwenjson11Constraints(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, false);
}
function _M0MP211zhanshishan9liwenjson11Constraints14bound__problem(self) {
  const _bind = self.min_length;
  const _bind$2 = self.max_length;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _lo = _Some;
    if (_bind$2 === undefined) {
    } else {
      const _Some$2 = _bind$2;
      const _hi = _Some$2;
      if (_lo > _hi) {
        return _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5034;
      }
    }
  }
  const _bind$3 = self.minimum;
  const _bind$4 = self.maximum;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _lo = _Some;
    if (_bind$4 === undefined) {
    } else {
      const _Some$2 = _bind$4;
      const _hi = _Some$2;
      if (_M0MP211zhanshishan9liwenjson3Dec7compare(_lo, _hi) > 0) {
        return _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5035;
      }
    }
  }
  const _bind$5 = self.minimum;
  const _bind$6 = self.exclusive_maximum;
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _lo = _Some;
    if (_bind$6 === undefined) {
    } else {
      const _Some$2 = _bind$6;
      const _hi = _Some$2;
      if (_M0MP211zhanshishan9liwenjson3Dec7compare(_lo, _hi) >= 0) {
        return _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5036;
      }
    }
  }
  const _bind$7 = self.exclusive_minimum;
  const _bind$8 = self.maximum;
  if (_bind$7 === undefined) {
  } else {
    const _Some = _bind$7;
    const _lo = _Some;
    if (_bind$8 === undefined) {
    } else {
      const _Some$2 = _bind$8;
      const _hi = _Some$2;
      if (_M0MP211zhanshishan9liwenjson3Dec7compare(_lo, _hi) >= 0) {
        return _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5037;
      }
    }
  }
  const _bind$9 = self.exclusive_minimum;
  const _bind$10 = self.exclusive_maximum;
  if (_bind$9 === undefined) {
  } else {
    const _Some = _bind$9;
    const _lo = _Some;
    if (_bind$10 === undefined) {
    } else {
      const _Some$2 = _bind$10;
      const _hi = _Some$2;
      if (_M0MP211zhanshishan9liwenjson3Dec7compare(_lo, _hi) >= 0) {
        return _M0MP211zhanshishan9liwenjson11Constraints14bound__problemN6constrS5038;
      }
    }
  }
  return undefined;
}
function _M0FP211zhanshishan9liwenjson12sp__skip__ws(p) {
  while (true) {
    if (p.i < p.text.length) {
      const _tmp = p.text;
      const _tmp$2 = p.i;
      const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
      if (c === 32 || (c === 9 || (c === 10 || c === 13))) {
        p.i = p.i + 1 | 0;
      } else {
        return;
      }
      continue;
    } else {
      return;
    }
  }
}
function _M0FP211zhanshishan9liwenjson6sp__at(p, word) {
  const n = word.length;
  if ((p.i + n | 0) > p.text.length) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < n) {
      const _tmp$2 = p.text;
      const _tmp$3 = p.i + k | 0;
      const a = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob();
      const b = k >>> 0 < word.length ? word.charCodeAt(k) : $oob();
      const fold = a >= 65 && a <= 90 ? a | 32 : a;
      if (fold !== b && a !== b) {
        return false;
      }
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson14guard__no__dup(members) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < members.len) {
      let _tmp$2 = i + 1 | 0;
      while (true) {
        const j = _tmp$2;
        if (j < members.len) {
          if (i < 0 || i >= members.len) {
            $panic();
          }
          const _tmp$3 = members.buf[i].key;
          if (j < 0 || j >= members.len) {
            $panic();
          }
          if (_tmp$3 === members.buf[j].key) {
            if (i < 0 || i >= members.len) {
              $panic();
            }
            return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`schema: member \`${members.buf[i].key}\` is declared twice`));
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0FP211zhanshishan9liwenjson7sp__key(p) {
  const n = p.text.length;
  let _tmp;
  if (p.i < n) {
    const _tmp$2 = p.text;
    const _tmp$3 = p.i;
    _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob()) === 34;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    p.i = p.i + 1 | 0;
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    while (true) {
      let _tmp$2;
      if (p.i < n) {
        const _tmp$3 = p.text;
        const _tmp$4 = p.i;
        _tmp$2 = (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob()) !== 34;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _tmp$3 = p.text;
        const _tmp$4 = p.i;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob());
        p.i = p.i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (p.i >= n) {
      return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" quoted member name is never closed"));
    }
    p.i = p.i + 1 | 0;
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(sb.val);
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (p.i < n) {
      const _tmp$2 = p.text;
      const _tmp$3 = p.i;
      const c = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob();
      if (c === 58 || (c === 32 || (c === 9 || (c === 10 || c === 13)))) {
        break;
      }
      const _tmp$4 = p.text;
      const _tmp$5 = p.i;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _tmp$5 >>> 0 < _tmp$4.length ? _tmp$4.charCodeAt(_tmp$5) : $oob());
      p.i = p.i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (sb.val === "") {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" a member name cannot be empty"));
  }
  return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(sb.val);
}
function _M0FP211zhanshishan9liwenjson12name__eq__ci(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < a.length) {
      const x = i >>> 0 < a.length ? a.charCodeAt(i) : $oob();
      const y = i >>> 0 < b.length ? b.charCodeAt(i) : $oob();
      const fx = x >= 65 && x <= 90 ? x | 32 : x;
      const fy = y >= 65 && y <= 90 ? y | 32 : y;
      if (fx !== fy) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211zhanshishan9liwenjson14sp__char__text(u) {
  const _bind = u;
  switch (_bind) {
    case 10: {
      return "\\n";
    }
    case 9: {
      return "\\t";
    }
    case 13: {
      return "\\r";
    }
    default: {
      return _M0IPC14char4CharPB4Show10to__string(u);
    }
  }
}
function _M0FP211zhanshishan9liwenjson20sp__constraint__name(p) {
  const n = p.text.length;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (p.i < n) {
      const _tmp = p.text;
      const _tmp$2 = p.i;
      const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
      if (c >= 65 && c <= 90 || c >= 97 && c <= 122) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
        p.i = p.i + 1 | 0;
      } else {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  const name = sb.val;
  if (name === "") {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: expected a constraint name at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}`));
  }
  return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(name);
}
function _M0FP211zhanshishan9liwenjson26sp__constraint__bare__word(p) {
  const n = p.text.length;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (p.i < n) {
      const _tmp = p.text;
      const _tmp$2 = p.i;
      const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
      if (c >= 65 && c <= 90 || c >= 97 && c <= 122) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
        p.i = p.i + 1 | 0;
      } else {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson12guard__class(inner, open) {
  const n = inner.length;
  let i = 0;
  let prev_escape = false;
  if (n === 0) {
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: an empty character class matches nothing, at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
  }
  if ((0 >>> 0 < inner.length ? inner.charCodeAt(0) : $oob()) === 94) {
    i = 1;
    if (i >= n) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`[^]\` negates an empty character class, at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
    }
  }
  while (true) {
    if (i < n) {
      const _tmp = i;
      const c = _tmp >>> 0 < inner.length ? inner.charCodeAt(_tmp) : $oob();
      if (c === 92) {
        if ((i + 1 | 0) >= n) {
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`\\\` ends the character class of \`pattern\` at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
        }
        const _tmp$2 = i + 1 | 0;
        const e = _tmp$2 >>> 0 < inner.length ? inner.charCodeAt(_tmp$2) : $oob();
        if (!(e === 92 || (e === 93 || (e === 45 || (e === 94 || (e === 110 || (e === 116 || (e === 114 || (e === 100 || (e === 119 || e === 115)))))))))) {
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`\\${_M0IPC14char4CharPB4Show10to__string(e)}\` is not a character class escape at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}; the language has \\\\ \\] \\- \\^ \\n \\t \\r \\d \\w \\s`));
        }
        prev_escape = true;
        i = i + 2 | 0;
        continue;
      }
      if (c === 45 && (i > 0 && (i + 1 | 0) < n)) {
        if (prev_escape) {
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: a character class range cannot start at an escape, at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
        }
        const _tmp$2 = i + 1 | 0;
        const hi = _tmp$2 >>> 0 < inner.length ? inner.charCodeAt(_tmp$2) : $oob();
        if (hi === 92) {
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: a character class range cannot end at an escape, at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
        }
        const _tmp$3 = i - 1 | 0;
        if ((_tmp$3 >>> 0 < inner.length ? inner.charCodeAt(_tmp$3) : $oob()) > hi) {
          return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: the character class range at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)} is inverted`));
        }
        prev_escape = false;
        i = i + 2 | 0;
        continue;
      }
      prev_escape = false;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
}
function _M0FP211zhanshishan9liwenjson21sp__constraint__class(p) {
  const n = p.text.length;
  let _tmp;
  if (p.i >= n) {
    _tmp = true;
  } else {
    const _tmp$2 = p.text;
    const _tmp$3 = p.i;
    _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob()) !== 91;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`pattern\` accepts a character class \`[...]\` and nothing else, at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}`));
  }
  const open = p.i;
  p.i = p.i + 1 | 0;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    let _tmp$2;
    if (p.i < n) {
      const _tmp$3 = p.text;
      const _tmp$4 = p.i;
      _tmp$2 = (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob()) !== 93;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      const _tmp$3 = p.text;
      const _tmp$4 = p.i;
      const c = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob();
      if (c === 92 && (p.i + 1 | 0) < n) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
        const _tmp$5 = p.text;
        const _tmp$6 = p.i + 1 | 0;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, _tmp$6 >>> 0 < _tmp$5.length ? _tmp$5.charCodeAt(_tmp$6) : $oob());
        p.i = p.i + 2 | 0;
        continue;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
      p.i = p.i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (p.i >= n) {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: the character class of \`pattern\` is never closed at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
  }
  p.i = p.i + 1 | 0;
  const inner = sb.val;
  const _bind = _M0FP211zhanshishan9liwenjson12guard__class(inner, open);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(inner);
}
function _M0FP211zhanshishan9liwenjson18sp__scan__brackets(p, start) {
  const n = p.text.length;
  let i = start;
  let depth = 0;
  while (true) {
    if (i < n) {
      const _tmp = p.text;
      const _tmp$2 = i;
      const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
      if (c === 34) {
        i = i + 1 | 0;
        while (true) {
          if (i < n) {
            const _tmp$3 = p.text;
            const _tmp$4 = i;
            const q = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob();
            if (q === 92) {
              i = i + 2 | 0;
              continue;
            }
            if (q === 34) {
              i = i + 1 | 0;
              break;
            }
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      if (c === 91 || c === 123) {
        depth = depth + 1 | 0;
      } else {
        if (c === 93 || c === 125) {
          depth = depth - 1 | 0;
          if (depth <= 0) {
            return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(i + 1 | 0);
          }
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: the array of \`enum\` is never closed at offset ${_M0MPC13int3Int18to__string_2einner(start, 10)}`));
}
function _M0FP211zhanshishan9liwenjson20sp__constraint__enum(p, base) {
  const n = p.text.length;
  let _tmp;
  if (p.i >= n) {
    _tmp = true;
  } else {
    const _tmp$2 = p.text;
    const _tmp$3 = p.i;
    _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob()) !== 91;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` expects a JSON array of literals at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}`));
  }
  const open = p.i;
  const _bind = _M0FP211zhanshishan9liwenjson18sp__scan__brackets(p, open);
  let close;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    close = _ok._0;
  } else {
    return _bind;
  }
  const slice = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(p.text, open, close));
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(slice, 0, slice.length), 128, false, true);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        parsed = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` is not a valid JSON array at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
  }
  let items;
  if (parsed.$tag === 5) {
    const _Array = parsed;
    items = _Array._0;
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` expects a JSON array at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
  }
  if (items.len === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` needs at least one value at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
  }
  const _bind$2 = items.len;
  const _bind$3 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const v = _bind$3[_];
      const _bind$4 = _M0MP211zhanshishan9liwenjson6Schema9structure(base);
      let is_scalar;
      switch (_bind$4.$tag) {
        case 7: {
          is_scalar = false;
          break;
        }
        case 6: {
          is_scalar = false;
          break;
        }
        case 0: {
          is_scalar = false;
          break;
        }
        default: {
          is_scalar = true;
        }
      }
      switch (v.$tag) {
        case 0: {
          break;
        }
        case 1: {
          break;
        }
        case 2: {
          break;
        }
        case 3: {
          break;
        }
        case 4: {
          break;
        }
        default: {
          if (is_scalar) {
            return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` admits only scalar literals at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
          }
        }
      }
      if (!_M0FP211zhanshishan9liwenjson13kind__accepts(base, v)) {
        return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`enum\` value ${_M0MPC14json4Json17stringify_2einner(v, false, 0, undefined)} is not a ${_M0MP211zhanshishan9liwenjson6Schema4name(base)}, at offset ${_M0MPC13int3Int18to__string_2einner(open, 10)}`));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  p.i = close;
  return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(items);
}
function _M0FP211zhanshishan9liwenjson22is__json__number__text(text) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(text, 0, text.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return false;
  }
  if (parsed.$tag === 3) {
    return true;
  } else {
    return false;
  }
}
function _M0FP211zhanshishan9liwenjson21sp__constraint__token(p) {
  const n = p.text.length;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (p.i < n) {
      const _tmp = p.text;
      const _tmp$2 = p.i;
      const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
      if (c >= 48 && c <= 57 || (c === 45 || (c === 43 || (c === 46 || (c === 101 || c === 69))))) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
        p.i = p.i + 1 | 0;
      } else {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson22sp__constraint__number(p, name) {
  const at = p.i;
  const tok = _M0FP211zhanshishan9liwenjson21sp__constraint__token(p);
  if (tok === "" || !_M0FP211zhanshishan9liwenjson22is__json__number__text(tok)) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`${name}\` expects a number at offset ${_M0MPC13int3Int18to__string_2einner(at, 10)}${tok === "" ? "" : `: \`${tok}\``}`));
  }
  const _bind = _M0MP211zhanshishan9liwenjson3Dec5parse(tok);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`${name}\` expects a number at offset ${_M0MPC13int3Int18to__string_2einner(at, 10)}: \`${tok}\``));
  } else {
    const _Some = _bind;
    const _d = _Some;
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_d);
  }
}
function _M0MP211zhanshishan9liwenjson3Dec13length__value(self) {
  if (self.negative || !(self.digits === "0" || self.exp >= 0)) {
    return undefined;
  }
  let acc = 0n;
  const n = self.digits.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = BigInt.asUintN(64, acc * 10n);
      const _tmp$3 = self.digits;
      acc = BigInt.asUintN(64, _tmp$2 + BigInt.asUintN(64, BigInt((i >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(i) : $oob()) - 48 | 0)));
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 2147483647n)) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < self.exp) {
      acc = BigInt.asUintN(64, acc * 10n);
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 2147483647n)) {
        return undefined;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Number(BigInt.asIntN(32, acc)) | 0;
}
function _M0FP211zhanshishan9liwenjson22sp__constraint__length(p, name) {
  const at = p.i;
  const _bind = _M0FP211zhanshishan9liwenjson22sp__constraint__number(p, name);
  let d;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    d = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson3Dec13length__value(d);
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`${name}\` expects a non-negative integer at offset ${_M0MPC13int3Int18to__string_2einner(at, 10)}: \`${_M0FP211zhanshishan9liwenjson24constraint__number__text(d)}\``));
  } else {
    const _Some = _bind$2;
    const _n = _Some;
    return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_n);
  }
}
function _M0FP211zhanshishan9liwenjson21sp__constraint__value(p, name, base, name_at, out) {
  const kind = _M0MP211zhanshishan9liwenjson6Schema4name(base);
  if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "minimum") || (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "exclusiveMinimum") || (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "maximum") || _M0FP211zhanshishan9liwenjson12name__eq__ci(name, "exclusiveMaximum")))) {
    let _tmp;
    const _p = "number";
    if (!(kind === _p)) {
      const _p$2 = "integer";
      _tmp = !(kind === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`${name}\` applies to \`number\` and \`integer\`, not to \`${kind}\`, at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}`));
    }
    const _bind = _M0FP211zhanshishan9liwenjson22sp__constraint__number(p, name);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      return _bind;
    }
    if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "minimum")) {
      out.minimum = d;
    } else {
      if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "exclusiveMinimum")) {
        out.exclusive_minimum = d;
      } else {
        if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "maximum")) {
          out.maximum = d;
        } else {
          out.exclusive_maximum = d;
        }
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "minLength") || _M0FP211zhanshishan9liwenjson12name__eq__ci(name, "maxLength")) {
    const _p = "string";
    if (!(kind === _p)) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`${name}\` applies to \`string\`, not to \`${kind}\`, at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}`));
    }
    const _bind = _M0FP211zhanshishan9liwenjson22sp__constraint__length(p, name);
    let len;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      len = _ok._0;
    } else {
      return _bind;
    }
    if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "minLength")) {
      out.min_length = len;
    } else {
      out.max_length = len;
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "additionalProperties")) {
    const _p = "object";
    if (!(kind === _p)) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`additionalProperties\` applies to \`object\`, not to \`${kind}\`, at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}`));
    }
    const value = _M0FP211zhanshishan9liwenjson26sp__constraint__bare__word(p);
    if (_M0FP211zhanshishan9liwenjson12name__eq__ci(value, "false")) {
      out.additional_properties_closed = true;
    } else {
      if (_M0FP211zhanshishan9liwenjson12name__eq__ci(value, "true")) {
        out.additional_properties_closed = false;
      } else {
        return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`additionalProperties\` expects \`true\` or \`false\` at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}, got \`${value}\``));
      }
    }
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "enum")) {
    const _bind = _M0FP211zhanshishan9liwenjson20sp__constraint__enum(p, base);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    out.enum_values = _tmp;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  if (_M0FP211zhanshishan9liwenjson12name__eq__ci(name, "pattern")) {
    const _p = "string";
    if (!(kind === _p)) {
      return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: \`pattern\` applies to \`string\`, not to \`${kind}\`, at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}`));
    }
    const _bind = _M0FP211zhanshishan9liwenjson21sp__constraint__class(p);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    out.pattern = _tmp;
    return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: unknown constraint \`${name}\` at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}; the language has minimum, exclusiveMinimum, maximum, exclusiveMaximum, minLength, maxLength, enum, pattern and additionalProperties`));
}
function _M0FP211zhanshishan9liwenjson15sp__constraints(p, base) {
  const n = p.text.length;
  p.i = p.i + 1 | 0;
  const out = _M0MP211zhanshishan9liwenjson11Constraints4none();
  const seen = new _M0TPB5ArrayGsE([], 0);
  while (true) {
    _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
    if (p.i >= n) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" `(` of the constraint list is never closed"));
    }
    const _tmp = p.text;
    const _tmp$2 = p.i;
    if ((_tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob()) === 41) {
      p.i = p.i + 1 | 0;
      break;
    }
    const name_at = p.i;
    const _bind = _M0FP211zhanshishan9liwenjson20sp__constraint__name(p);
    let name;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      name = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = seen.len;
    const _bind$3 = seen.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const previous = _bind$3[_];
        if (_M0FP211zhanshishan9liwenjson12name__eq__ci(previous, name)) {
          return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: duplicate constraint \`${name}\` at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}; write each constraint once`));
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(seen, name);
    _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
    let _tmp$4;
    if (p.i >= n) {
      _tmp$4 = true;
    } else {
      const _tmp$5 = p.text;
      const _tmp$6 = p.i;
      _tmp$4 = (_tmp$6 >>> 0 < _tmp$5.length ? _tmp$5.charCodeAt(_tmp$6) : $oob()) !== 58;
    }
    if (_tmp$4) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: constraint \`${name}\` has no \`:\` at offset ${_M0MPC13int3Int18to__string_2einner(name_at, 10)}`));
    }
    p.i = p.i + 1 | 0;
    _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
    const _bind$4 = _M0FP211zhanshishan9liwenjson21sp__constraint__value(p, name, base, name_at, out);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
    if (p.i >= n) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" `(` of the constraint list is never closed"));
    }
    const _tmp$5 = p.text;
    const _tmp$6 = p.i;
    const d = _tmp$6 >>> 0 < _tmp$5.length ? _tmp$5.charCodeAt(_tmp$6) : $oob();
    if (d === 44 || d === 59) {
      p.i = p.i + 1 | 0;
    } else {
      if (d === 41) {
        p.i = p.i + 1 | 0;
        break;
      } else {
        const _tmp$7 = p.text;
        const _tmp$8 = p.i;
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: unexpected \`${_M0FP211zhanshishan9liwenjson14sp__char__text(_tmp$8 >>> 0 < _tmp$7.length ? _tmp$7.charCodeAt(_tmp$8) : $oob())}\` in a constraint list at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}; expected \`,\`, \`;\` or \`)\``));
      }
    }
    continue;
  }
  const _bind = _M0MP211zhanshishan9liwenjson11Constraints14bound__problem(out);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _message = _Some;
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` schema: ${_message}`));
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(out);
}
function _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, base) {
  let _tmp;
  if (p.i >= p.text.length) {
    _tmp = true;
  } else {
    const _tmp$2 = p.text;
    const _tmp$3 = p.i;
    _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(_tmp$3) : $oob()) !== 40;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(base);
  }
  const _bind = _M0FP211zhanshishan9liwenjson15sp__constraints(p, base);
  let c;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    c = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0MP211zhanshishan9liwenjson11Constraints9is__empty(c) ? base : new _M0DTP211zhanshishan9liwenjson6Schema11Constrained(base, c));
}
function _M0FP211zhanshishan9liwenjson10sp__schema(p) {
  if (p.depth > 256) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`schema: declaration nests deeper than ${_M0MPC13int3Int18to__string_2einner(256, 10)} levels`));
  }
  p.depth = p.depth + 1 | 0;
  const _bind = _M0FP211zhanshishan9liwenjson16sp__schema__body(p);
  let s;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    s = _ok._0;
  } else {
    return _bind;
  }
  p.depth = p.depth - 1 | 0;
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(s);
}
function _M0FP211zhanshishan9liwenjson16sp__schema__body(p) {
  _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
  const n = p.text.length;
  if (p.i >= n) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" unexpected end of declaration"));
  }
  const _tmp = p.text;
  const _tmp$2 = p.i;
  const c = _tmp$2 >>> 0 < _tmp.length ? _tmp.charCodeAt(_tmp$2) : $oob();
  if (c === 123) {
    p.i = p.i + 1 | 0;
    const members = new _M0TPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberE([], 0);
    while (true) {
      _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
      if (p.i >= n) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" `{` is never closed"));
      }
      const _tmp$3 = p.text;
      const _tmp$4 = p.i;
      if ((_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3.charCodeAt(_tmp$4) : $oob()) === 125) {
        p.i = p.i + 1 | 0;
        break;
      }
      let required = true;
      const _tmp$5 = p.text;
      const _tmp$6 = p.i;
      if ((_tmp$6 >>> 0 < _tmp$5.length ? _tmp$5.charCodeAt(_tmp$6) : $oob()) === 33) {
        p.i = p.i + 1 | 0;
      } else {
        const _tmp$7 = p.text;
        const _tmp$8 = p.i;
        if ((_tmp$8 >>> 0 < _tmp$7.length ? _tmp$7.charCodeAt(_tmp$8) : $oob()) === 63) {
          required = false;
          p.i = p.i + 1 | 0;
        }
      }
      _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
      const _bind = _M0FP211zhanshishan9liwenjson7sp__key(p);
      let key;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        key = _ok._0;
      } else {
        return _bind;
      }
      _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
      let _tmp$7;
      if (p.i >= n) {
        _tmp$7 = true;
      } else {
        const _tmp$8 = p.text;
        const _tmp$9 = p.i;
        _tmp$7 = (_tmp$9 >>> 0 < _tmp$8.length ? _tmp$8.charCodeAt(_tmp$9) : $oob()) !== 58;
      }
      if (_tmp$7) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(` member \`${key}\` has no \`:\``));
      }
      p.i = p.i + 1 | 0;
      const _bind$2 = _M0FP211zhanshishan9liwenjson10sp__schema(p);
      let inner;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        inner = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(members, new _M0TP211zhanshishan9liwenjson12SchemaMember(key, required, inner));
      _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
      if (p.i < n) {
        const _tmp$8 = p.text;
        const _tmp$9 = p.i;
        const d = _tmp$9 >>> 0 < _tmp$8.length ? _tmp$8.charCodeAt(_tmp$9) : $oob();
        if (d === 44 || d === 59) {
          p.i = p.i + 1 | 0;
        }
      }
      continue;
    }
    const _bind = _M0FP211zhanshishan9liwenjson14guard__no__dup(members);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, new _M0DTP211zhanshishan9liwenjson6Schema3Obj(members));
  } else {
    if (c === 91) {
      p.i = p.i + 1 | 0;
      const _bind = _M0FP211zhanshishan9liwenjson10sp__schema(p);
      let inner;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        inner = _ok._0;
      } else {
        return _bind;
      }
      _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
      let _tmp$3;
      if (p.i >= n) {
        _tmp$3 = true;
      } else {
        const _tmp$4 = p.text;
        const _tmp$5 = p.i;
        _tmp$3 = (_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4.charCodeAt(_tmp$5) : $oob()) !== 93;
      }
      if (_tmp$3) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" `[` is never closed"));
      }
      p.i = p.i + 1 | 0;
      return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, new _M0DTP211zhanshishan9liwenjson6Schema3Arr(inner));
    } else {
      if (c === 34) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(" expected a type or `{`, found a quoted string"));
      } else {
        if (_M0FP211zhanshishan9liwenjson6sp__at(p, "any")) {
          p.i = p.i + 3 | 0;
          return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema3Any__);
        } else {
          if (_M0FP211zhanshishan9liwenjson6sp__at(p, "null")) {
            p.i = p.i + 4 | 0;
            return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema4Null__);
          } else {
            if (_M0FP211zhanshishan9liwenjson6sp__at(p, "boolean")) {
              p.i = p.i + 7 | 0;
              return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema4Bool__);
            } else {
              if (_M0FP211zhanshishan9liwenjson6sp__at(p, "bool")) {
                p.i = p.i + 4 | 0;
                return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema4Bool__);
              } else {
                if (_M0FP211zhanshishan9liwenjson6sp__at(p, "integer")) {
                  p.i = p.i + 7 | 0;
                  return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema3Int__);
                } else {
                  if (_M0FP211zhanshishan9liwenjson6sp__at(p, "int")) {
                    p.i = p.i + 3 | 0;
                    return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema3Int__);
                  } else {
                    if (_M0FP211zhanshishan9liwenjson6sp__at(p, "number")) {
                      p.i = p.i + 6 | 0;
                      return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema3Num__);
                    } else {
                      if (_M0FP211zhanshishan9liwenjson6sp__at(p, "string")) {
                        p.i = p.i + 6 | 0;
                        return _M0FP211zhanshishan9liwenjson21sp__wrap__constraints(p, _M0DTP211zhanshishan9liwenjson6Schema3Str__);
                      } else {
                        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`schema: unknown type at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}: ${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(p.text, p.i, undefined))}`));
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson6Schema5parse(text) {
  const p = new _M0TP211zhanshishan9liwenjson12SchemaParser(text, 0, 0);
  const _bind = _M0FP211zhanshishan9liwenjson10sp__schema(p);
  let s;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    s = _ok._0;
  } else {
    return _bind;
  }
  _M0FP211zhanshishan9liwenjson12sp__skip__ws(p);
  if (p.i < text.length) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`schema: unexpected text after the declaration at offset ${_M0MPC13int3Int18to__string_2einner(p.i, 10)}`));
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(s);
}
function _M0FP211zhanshishan9liwenjson5parse(input, options) {
  let opts;
  if (options === undefined) {
    opts = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    opts = _Some;
  }
  const _bind = _M0MP211zhanshishan9liwenjson7Options8validate(opts);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const engine = _M0MP211zhanshishan9liwenjson6Engine4make(opts);
  const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine9feed__str(engine, input);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP211zhanshishan9liwenjson6Engine14finish__engine(engine);
  let fin;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    fin = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11ParseResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson11ParseResult(fin.value, fin.repairs, fin.completeness, fin.repairs_truncated, fin.exactness, fin.ambiguous));
}
function _M0FP211zhanshishan9liwenjson27syntax__readiness__permille(input, step) {
  const n = input.length;
  if (n === 0) {
    return -1;
  }
  let fin;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP211zhanshishan9liwenjson5parse(input, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        fin = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return -1;
  }
  let _tmp;
  if (step === undefined) {
    _tmp = 0;
  } else {
    const _Some = step;
    _tmp = _Some;
  }
  const st = _M0FP211zhanshishan9liwenjson10auto__step(n, _tmp);
  let parser;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0MP211zhanshishan9liwenjson13PartialParser3new(undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parser = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return -1;
  }
  let i = 0;
  while (true) {
    if (i < n) {
      const next = (i + st | 0) > n ? n : i + st | 0;
      let _try_err$3;
      _L$3: {
        _L$4: {
          const _bind = _M0MP211zhanshishan9liwenjson13PartialParser4feed(parser, _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input, i, next)));
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            const _err = _bind;
            _try_err$3 = _err._0;
            break _L$4;
          }
          break _L$3;
        }
        return -1;
      }
      i = next;
      const _bind = _M0MP211zhanshishan9liwenjson13PartialParser8snapshot(parser).value;
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _v = _Some;
        if (_M0FP211zhanshishan9liwenjson11json__equal(_v, fin.value)) {
          return _M0FP211zhanshishan9liwenjson8permille(i, n);
        }
      }
      continue;
    } else {
      break;
    }
  }
  return 1000;
}
function _M0FP211zhanshishan9liwenjson19semantic__readiness(input, schema, step, options) {
  let opts;
  if (options === undefined) {
    opts = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    opts = _Some;
  }
  const n = input.length;
  let _tmp;
  if (step === undefined) {
    _tmp = 0;
  } else {
    const _Some = step;
    _tmp = _Some;
  }
  const st = _M0FP211zhanshishan9liwenjson10auto__step(n, _tmp);
  const _bind = _M0MP211zhanshishan9liwenjson15SemanticWatcher3new(schema, options);
  let w;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    w = _ok._0;
  } else {
    return _bind;
  }
  if (n > 0) {
    const _bind$2 = _M0MP211zhanshishan9liwenjson15SemanticWatcher4feed(w, input);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson15SemanticWatcher6finish(w);
  let fin;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    fin = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP211zhanshishan9liwenjson6Schema15required__paths(schema, undefined, undefined);
  let required;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    required = _ok._0;
  } else {
    return _bind$3;
  }
  const none_required = required.len === 0;
  const _bind$4 = opts.duplicate_keys;
  let verdict;
  if (_bind$4 === 1) {
    const _bind$5 = _M0FP211zhanshishan9liwenjson5parse(input, opts);
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    verdict = _M0MP211zhanshishan9liwenjson6Schema8evaluate(schema, _tmp$2.value);
  } else {
    verdict = _M0MP211zhanshishan9liwenjson6Schema8evaluate(schema, fin.value);
  }
  const syntax = w.syntax_at < 0 ? 1000 : _M0FP211zhanshishan9liwenjson8permille(w.syntax_at, n);
  const settled = none_required ? 0 : w.settled_at < 0 ? 1000 : _M0FP211zhanshishan9liwenjson8permille(w.settled_at, n);
  const schema_perm = verdict.ok ? (none_required ? 0 : w.settled_at < 0 ? 1000 : _M0FP211zhanshishan9liwenjson8permille(w.settled_at, n)) : 1000;
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson17SemanticReadinessRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson17SemanticReadiness(syntax, schema_perm, settled, st, verdict));
}
function _M0FP211zhanshishan9liwenjson16field__readiness(input, step, options) {
  const n = input.length;
  const _bind = _M0FP211zhanshishan9liwenjson5parse(input, options);
  let fin;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    fin = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = fin.value;
  let finmap;
  if (_bind$2.$tag === 6) {
    const _Object = _bind$2;
    finmap = _Object._0;
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyE([], 0));
  }
  let _tmp;
  if (step === undefined) {
    _tmp = 0;
  } else {
    const _Some = step;
    _tmp = _Some;
  }
  const st = _M0FP211zhanshishan9liwenjson10auto__step(n, _tmp);
  const members = new _M0TPB5ArrayGsE([], 0);
  const specs = new _M0TPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberE([], 0);
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(finmap);
  while (true) {
    const _bind$3 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind$3 === undefined) {
      break;
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      const _k = _x._0;
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(members, _k);
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(specs, new _M0TP211zhanshishan9liwenjson12SchemaMember(_k, true, _M0DTP211zhanshishan9liwenjson6Schema3Any__));
      continue;
    }
  }
  const skeleton = new _M0DTP211zhanshishan9liwenjson6Schema3Obj(specs);
  const _bind$3 = _M0FP211zhanshishan9liwenjson16watch__readiness(input, skeleton, st, options);
  let events;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    events = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = [];
  const seen = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$4, 0, 0), undefined);
  const _bind$5 = events.len;
  const _bind$6 = events.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const e = _bind$6[_];
      _L: {
        const key = _M0MP211zhanshishan9liwenjson14ReadinessEvent4path(e.event);
        if (key === "" || _M0MPB3Map8containsGsiE(seen, key)) {
          break _L;
        }
        _L$2: {
          _L$3: {
            const _bind$7 = e.event;
            switch (_bind$7.$tag) {
              case 0: {
                break _L$3;
              }
              case 1: {
                break _L$3;
              }
            }
            break _L$2;
          }
          _M0MPB3Map3setGsiE(seen, key, e.permille < 0 ? 1000 : e.permille);
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyE([], 0);
  const _bind$7 = members.len;
  const _bind$8 = members.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const k = _bind$8[_];
      const _bind$9 = _M0MPB3Map3getGsiE(seen, k);
      if (_bind$9 === undefined) {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0TP211zhanshishan9liwenjson10FieldReady(k, 1000));
      } else {
        const _Some = _bind$9;
        const _p = _Some;
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, new _M0TP211zhanshishan9liwenjson10FieldReady(k, _p));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211zhanshishan9liwenjson10FieldReadyERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(out);
}
function _M0MP211zhanshishan9liwenjson12FieldTracker3new(keys) {
  const seen = new _M0TPB5ArrayGbE([], 0);
  const ready = new _M0TPB5ArrayGbE([], 0);
  const _bind = keys.len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      _M0MPC15array5Array4pushGbE(seen, false);
      _M0MPC15array5Array4pushGbE(ready, false);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP211zhanshishan9liwenjson12FieldTracker(_M0MPC15array5Array4copyGRPC14json4JsonE(keys), seen, ready);
}
function _M0FP211zhanshishan9liwenjson15delta__top__key(d) {
  if (d.path.len === 0) {
    return "";
  } else {
    const _bind = d.path;
    if (0 >= _bind.len) {
      $panic();
    }
    const _bind$2 = _bind.buf[0];
    if (_bind$2.$tag === 0) {
      const _Key = _bind$2;
      return _Key._0;
    } else {
      return "";
    }
  }
}
function _M0FP211zhanshishan9liwenjson15settled__scalar(d) {
  const _bind = d.value;
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x.$tag) {
      case 4: {
        const _String = _x;
        const _s = _String._0;
        const _p = "";
        return !(_s === _p);
      }
      case 5: {
        return false;
      }
      case 6: {
        return false;
      }
      default: {
        return true;
      }
    }
  }
}
function _M0MP211zhanshishan9liwenjson12FieldTracker4feed(self, d) {
  const top = _M0FP211zhanshishan9liwenjson15delta__top__key(d);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.watched.len) {
      let _tmp$2;
      const _bind = self.seen;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i]) {
        let _tmp$3;
        const _bind$2 = self.ready;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        if (!_bind$2.buf[i]) {
          let _tmp$4;
          const _p = "";
          if (!(top === _p)) {
            const _bind$3 = self.watched;
            if (i < 0 || i >= _bind$3.len) {
              $panic();
            }
            const _p$2 = _bind$3.buf[i];
            _tmp$4 = !(top === _p$2);
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$2 = self.ready;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _bind$2.buf[i] = true;
      }
      let _tmp$3;
      const _bind$2 = self.watched;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      if (top === _bind$2.buf[i]) {
        const _p = "";
        _tmp$3 = !(top === _p);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        const _bind$3 = self.seen;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        _bind$3.buf[i] = true;
        if (d.path.len === 1) {
          const _bind$4 = d.op;
          let settled;
          switch (_bind$4) {
            case 2: {
              settled = true;
              break;
            }
            case 0: {
              settled = _M0FP211zhanshishan9liwenjson15settled__scalar(d);
              break;
            }
            default: {
              settled = false;
            }
          }
          if (settled) {
            const _bind$5 = self.ready;
            if (i < 0 || i >= _bind$5.len) {
              $panic();
            }
            _bind$5.buf[i] = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP211zhanshishan9liwenjson12FieldTracker5ready(self, key) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.watched.len) {
      const _bind = self.watched;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i] === key) {
        const _bind$2 = self.ready;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[i];
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP211zhanshishan9liwenjson12FieldTracker12ready__count(self) {
  let n = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.watched.len) {
      const _bind = self.ready;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i]) {
        n = n + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy10permissive() {
  return new _M0TP211zhanshishan9liwenjson12SafetyPolicy("permissive", 0, 2, false, 0, 0, 0, 0, 512, 67108864, _M0MP211zhanshishan9liwenjson7RuleSet3all());
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy11interactive() {
  const _tmp = _M0MP211zhanshishan9liwenjson12SafetyPolicy10permissive();
  return new _M0TP211zhanshishan9liwenjson12SafetyPolicy("interactive", _tmp.mode, 1, _tmp.reject_ambiguous, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.multi_root, _tmp.max_depth, _tmp.max_input_len, _tmp.rules);
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy14for__execution() {
  const _tmp = _M0MP211zhanshishan9liwenjson12SafetyPolicy11interactive();
  return new _M0TP211zhanshishan9liwenjson12SafetyPolicy("execution", _tmp.mode, _tmp.max_loss, true, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.multi_root, _tmp.max_depth, _tmp.max_input_len, _tmp.rules);
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy10for__agent() {
  const _tmp = _M0MP211zhanshishan9liwenjson12SafetyPolicy14for__execution();
  return new _M0TP211zhanshishan9liwenjson12SafetyPolicy("agent", _tmp.mode, _tmp.max_loss, _tmp.reject_ambiguous, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.multi_root, 64, 1048576, _tmp.rules);
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy6strict() {
  const _tmp = _M0MP211zhanshishan9liwenjson12SafetyPolicy10permissive();
  return new _M0TP211zhanshishan9liwenjson12SafetyPolicy("strict", 1, _tmp.max_loss, _tmp.reject_ambiguous, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.multi_root, _tmp.max_depth, _tmp.max_input_len, _tmp.rules);
}
function _M0MP211zhanshishan9liwenjson12SafetyPolicy11to__options(self) {
  const _tmp = _M0MP211zhanshishan9liwenjson7Options7default();
  return new _M0TP211zhanshishan9liwenjson7Options(self.mode, self.max_depth, self.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, self.duplicate_keys, self.incomplete_number, self.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, _tmp.skip_prose, _tmp.quote_lookahead, self.multi_root, self.rules, _tmp.indent, _tmp.max_repairs, self.max_loss, _tmp.collect_deltas, self.reject_ambiguous, _tmp.max_output_len);
}
function _M0MP211zhanshishan9liwenjson7Options12with__policy(self, policy) {
  return new _M0TP211zhanshishan9liwenjson7Options(policy.mode, policy.max_depth, policy.max_input_len, self.max_token_len, self.max_prose_buffer, policy.duplicate_keys, policy.incomplete_number, policy.pending_key, self.non_finite, self.strip_fence, self.collect_repairs, self.want_text, self.skip_prose, self.quote_lookahead, policy.multi_root, policy.rules, self.indent, self.max_repairs, policy.max_loss, self.collect_deltas, policy.reject_ambiguous, self.max_output_len);
}
function _M0MP211zhanshishan9liwenjson10PlanAction4name(self) {
  switch (self) {
    case 0: {
      return "remove";
    }
    case 1: {
      return "insert";
    }
    case 2: {
      return "replace";
    }
    case 3: {
      return "normalize";
    }
    case 4: {
      return "merge";
    }
    default: {
      return "wrap";
    }
  }
}
function _M0FP211zhanshishan9liwenjson12plan__action(code) {
  switch (code) {
    case 0: {
      return 0;
    }
    case 1: {
      return 0;
    }
    case 2: {
      return 3;
    }
    case 3: {
      return 5;
    }
    case 4: {
      return 0;
    }
    case 5: {
      return 1;
    }
    case 6: {
      return 1;
    }
    case 7: {
      return 1;
    }
    case 8: {
      return 1;
    }
    case 9: {
      return 1;
    }
    case 10: {
      return 3;
    }
    case 11: {
      return 2;
    }
    case 12: {
      return 3;
    }
    case 13: {
      return 3;
    }
    case 14: {
      return 2;
    }
    case 15: {
      return 0;
    }
    case 16: {
      return 0;
    }
    case 17: {
      return 4;
    }
    case 18: {
      return 4;
    }
    case 19: {
      return 0;
    }
    case 20: {
      return 0;
    }
    default: {
      return 3;
    }
  }
}
function _M0MP211zhanshishan9liwenjson6PlanOp17information__loss(self) {
  const _bind = self.severity;
  if (_bind === 1) {
    return true;
  } else {
    return false;
  }
}
function _M0MP211zhanshishan9liwenjson10RepairCode4code(self) {
  const n = _M0MP211zhanshishan9liwenjson10RepairCode6number(self);
  return n < 10 ? `R00${_M0MPC13int3Int18to__string_2einner(n, 10)}` : `R0${_M0MPC13int3Int18to__string_2einner(n, 10)}`;
}
function _M0MP211zhanshishan9liwenjson10RepairCode4name(self) {
  switch (self) {
    case 0: {
      return "StripFence";
    }
    case 1: {
      return "StripComment";
    }
    case 2: {
      return "NormalizeQuote";
    }
    case 3: {
      return "QuoteBareWord";
    }
    case 4: {
      return "RemoveExtraComma";
    }
    case 5: {
      return "InsertComma";
    }
    case 6: {
      return "InsertColon";
    }
    case 7: {
      return "FillNull";
    }
    case 8: {
      return "CloseContainer";
    }
    case 9: {
      return "CloseString";
    }
    case 10: {
      return "FixNumber";
    }
    case 11: {
      return "ConvertLiteral";
    }
    case 12: {
      return "EscapeControl";
    }
    case 13: {
      return "FixEscape";
    }
    case 14: {
      return "MismatchedCloser";
    }
    case 15: {
      return "DropUnexpected";
    }
    case 16: {
      return "DropExtraCloser";
    }
    case 17: {
      return "MergeDuplicateKey";
    }
    case 18: {
      return "ConcatStrings";
    }
    case 19: {
      return "DropEllipsis";
    }
    case 20: {
      return "SkipProse";
    }
    default: {
      return "NormalizeLiteral";
    }
  }
}
function _M0MP211zhanshishan9liwenjson6PlanOp10of__repair(r) {
  let class$$;
  let value;
  _L: {
    if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(r.ambiguity)) {
      class$$ = "ambiguous";
      value = 0.5;
      break _L;
    } else {
      const _bind = r.severity;
      if (_bind === 1) {
        class$$ = "probable";
        value = 0.75;
        break _L;
      } else {
        class$$ = "certain";
        value = 1;
        break _L;
      }
    }
  }
  return new _M0TP211zhanshishan9liwenjson6PlanOp(_M0MP211zhanshishan9liwenjson10RepairCode4code(r.code), _M0MP211zhanshishan9liwenjson10RepairCode4name(r.code), _M0FP211zhanshishan9liwenjson12plan__action(r.code), r.position, r.severity, r.ambiguity, class$$, value, r.message);
}
function _M0MP211zhanshishan9liwenjson9Ambiguity4name(self) {
  switch (self) {
    case 0: {
      return "unambiguous";
    }
    case 1: {
      return "bare_word";
    }
    case 2: {
      return "adjacent_strings";
    }
    case 3: {
      return "concat_operator";
    }
    default: {
      return "trailing_content";
    }
  }
}
function _M0MP211zhanshishan9liwenjson11RefusalKind4name(self) {
  switch (self) {
    case 0: {
      return "none";
    }
    case 1: {
      return "syntax";
    }
    case 2: {
      return "schema_or_intent";
    }
    case 3: {
      return "host_declaration";
    }
    default: {
      return "provider";
    }
  }
}
function _M0MP211zhanshishan9liwenjson11RefusalKind15auto__retryable(self) {
  if (self === 1) {
    return true;
  } else {
    return false;
  }
}
function _M0MP211zhanshishan9liwenjson17ExecutionDecision8is__safe(self) {
  switch (self) {
    case 0: {
      return true;
    }
    case 1: {
      return true;
    }
    case 2: {
      return false;
    }
    case 3: {
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0FP211zhanshishan9liwenjson17classify__refusal(decision, error_code) {
  if (_M0MP211zhanshishan9liwenjson17ExecutionDecision8is__safe(decision)) {
    return 0;
  }
  if (error_code === "E070") {
    return 2;
  }
  return 1;
}
function _M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(self) {
  if (_M0MP211zhanshishan9liwenjson17ExecutionDecision8is__safe(self.decision)) {
    const _bind = self.value;
    return !(_bind === undefined);
  } else {
    return false;
  }
}
function _M0FP211zhanshishan9liwenjson14code__of__name(name) {
  let codes_buf = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  let codes_len = 22;
  const _bind = codes_len;
  const _bind$2 = codes_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (_M0MP211zhanshishan9liwenjson10RepairCode4name(c) === name) {
        return c;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 8;
}
function _M0FP211zhanshishan9liwenjson12rule__advice(code) {
  switch (code) {
    case 9: {
      return "Do not truncate string values.";
    }
    case 8: {
      return "Close every object and array you open.";
    }
    case 14: {
      return "Emit well-nested JSON: every `{` needs its `}` and every `[` its `]`.";
    }
    case 16: {
      return "Emit well-nested JSON: every `{` needs its `}` and every `[` its `]`.";
    }
    case 15: {
      return "Emit well-nested JSON: every `{` needs its `}` and every `[` its `]`.";
    }
    case 5: {
      return "Fix the commas: one between members and elements, none before a closer.";
    }
    case 4: {
      return "Fix the commas: one between members and elements, none before a closer.";
    }
    case 6: {
      return "Write every object member as `\"key\": value`.";
    }
    case 7: {
      return "Do not leave a value out after `:`.";
    }
    case 3: {
      return "Quote every string, including member names.";
    }
    case 2: {
      return "Use double quotes, not single quotes, around strings.";
    }
    case 10: {
      return "Use JSON values only: `true`, `false`, `null`, and numbers without a leading `+` or a trailing dot.";
    }
    case 21: {
      return "Use JSON values only: `true`, `false`, `null`, and numbers without a leading `+` or a trailing dot.";
    }
    case 11: {
      return "Use JSON values only: `true`, `false`, `null`, and numbers without a leading `+` or a trailing dot.";
    }
    case 12: {
      return "Escape control characters and stray backslashes inside strings.";
    }
    case 13: {
      return "Escape control characters and stray backslashes inside strings.";
    }
    case 17: {
      return "Do not repeat an object member.";
    }
    case 18: {
      return "Do not concatenate strings with `+`.";
    }
    case 0: {
      return "Return JSON only: no code fences, comments, prose or `...`.";
    }
    case 20: {
      return "Return JSON only: no code fences, comments, prose or `...`.";
    }
    case 1: {
      return "Return JSON only: no code fences, comments, prose or `...`.";
    }
    default: {
      return "Return JSON only: no code fences, comments, prose or `...`.";
    }
  }
}
function _M0FP211zhanshishan9liwenjson11advice__for(op) {
  const _bind = op.ambiguity;
  switch (_bind) {
    case 2: {
      return "Separate the two adjacent strings with a comma, or merge them into one string.";
    }
    case 3: {
      return "Remove the `+`, or merge the two strings into one string.";
    }
    case 1: {
      return "Quote the bare word, or spell it as a JSON literal.";
    }
    case 4: {
      return "Return exactly one JSON value.";
    }
    default: {
      return _M0FP211zhanshishan9liwenjson12rule__advice(_M0FP211zhanshishan9liwenjson14code__of__name(op.name));
    }
  }
}
function _M0MP211zhanshishan9liwenjson10RepairPlan11suggestions(self) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = self.repairs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const op = _bind$3[_];
      const advice = _M0FP211zhanshishan9liwenjson11advice__for(op);
      let _tmp$2;
      const _p = "";
      if (!(advice === _p)) {
        _tmp$2 = !_M0MPC15array5Array8containsGsE(out, advice);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, advice);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP211zhanshishan9liwenjson17ExecutionDecision4name(self) {
  switch (self) {
    case 0: {
      return "safe";
    }
    case 1: {
      return "cosmetic_repair";
    }
    case 2: {
      return "lossy_repair";
    }
    case 3: {
      return "ambiguous";
    }
    default: {
      return "invalid";
    }
  }
}
function _M0MP211zhanshishan9liwenjson9RetryHint14render__prompt(self, include_context) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "LIWENJSON refused the arguments: ";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = self.error_code;
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = " ";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = self.repair_code;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = " ";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = self.repair_name;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = " at line ";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = _M0MPC13int3Int18to__string_2einner(self.position.line, 10);
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = " column ";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = _M0MPC13int3Int18to__string_2einner(self.position.column, 10);
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = " (offset ";
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = _M0MPC13int3Int18to__string_2einner(self.position.offset, 10);
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = ").\nReason: ";
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = self.reason;
  sb.val = `${sb.val}${_p$14}`;
  if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(self.ambiguity)) {
    const _p$15 = "\nAmbiguity: ";
    sb.val = `${sb.val}${_p$15}`;
    const _p$16 = _M0MP211zhanshishan9liwenjson9Ambiguity4name(self.ambiguity);
    sb.val = `${sb.val}${_p$16}`;
  }
  let _tmp;
  if (include_context) {
    const _p$15 = self.context;
    const _p$16 = "";
    _tmp = !(_p$15 === _p$16);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _p$15 = "\nContext: ";
    sb.val = `${sb.val}${_p$15}`;
    const _p$16 = self.context;
    sb.val = `${sb.val}${_p$16}`;
    const _p$17 = "\n";
    sb.val = `${sb.val}${_p$17}`;
    let i = 0;
    while (true) {
      if (i < (self.caret + 9 | 0)) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 94);
  }
  const _p$15 = "\nRe-emit the arguments as valid JSON with exactly one reading.";
  sb.val = `${sb.val}${_p$15}`;
  return sb.val;
}
function _M0MP211zhanshishan9liwenjson9RetryHint10to__prompt(self) {
  return _M0MP211zhanshishan9liwenjson9RetryHint14render__prompt(self, false);
}
function _M0MP211zhanshishan9liwenjson10RepairPlan6prompt(self) {
  const _bind = self.retry_hint;
  if (_bind === undefined) {
    if (_M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(self)) {
      return "The output was accepted; no retry is needed.";
    } else {
      const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "LIWENJSON refused the output (";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = self.error_code;
      const _p$3 = "";
      if (!(_p$2 === _p$3)) {
        const _p$4 = self.error_code;
        sb.val = `${sb.val}${_p$4}`;
        const _p$5 = " ";
        sb.val = `${sb.val}${_p$5}`;
      }
      const _p$4 = _M0MP211zhanshishan9liwenjson17ExecutionDecision4name(self.decision);
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = self.error_message;
      const _p$6 = "";
      if (!(_p$5 === _p$6)) {
        const _p$7 = ": ";
        sb.val = `${sb.val}${_p$7}`;
        const _p$8 = self.error_message;
        sb.val = `${sb.val}${_p$8}`;
      }
      const _p$7 = ").";
      sb.val = `${sb.val}${_p$7}`;
      const _bind$2 = _M0MP211zhanshishan9liwenjson10RepairPlan11suggestions(self);
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const line = _bind$4[_];
          const _p$8 = "\n";
          sb.val = `${sb.val}${_p$8}`;
          sb.val = `${sb.val}${line}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = self.refusal_kind;
      if (_bind$5 === 2) {
        const _p$8 = "\nThe JSON is valid but conflicts with the declared fields; do not retry automatically or change the intended action. Ask the host or user to resolve it.";
        sb.val = `${sb.val}${_p$8}`;
      } else {
        const _p$8 = "\nRe-emit the arguments as valid JSON with exactly one reading.";
        sb.val = `${sb.val}${_p$8}`;
      }
      return sb.val;
    }
  } else {
    const _Some = _bind;
    const _h = _Some;
    return _M0MP211zhanshishan9liwenjson9RetryHint10to__prompt(_h);
  }
}
function _M0FP211zhanshishan9liwenjson17schema__violation(schema, value) {
  const v = _M0MP211zhanshishan9liwenjson6Schema8evaluate(schema, value);
  if (v.ok) {
    return "";
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = `the value does not satisfy the declared skeleton: ${_M0MPC13int3Int18to__string_2einner(v.satisfied, 10)}/${_M0MPC13int3Int18to__string_2einner(v.total, 10)} declared members`;
  sb.val = `${sb.val}${_p}`;
  if (v.missing.len > 0) {
    const _p$2 = "; missing ";
    sb.val = `${sb.val}${_p$2}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < v.missing.len) {
        if (i > 0) {
          const _p$3 = ", ";
          sb.val = `${sb.val}${_p$3}`;
        }
        const _bind = v.missing;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const _p$3 = _bind.buf[i];
        sb.val = `${sb.val}${_p$3}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (v.mismatched.len > 0) {
    const _p$2 = "; mismatch ";
    sb.val = `${sb.val}${_p$2}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < v.mismatched.len) {
        if (i > 0) {
          const _p$3 = ", ";
          sb.val = `${sb.val}${_p$3}`;
        }
        const _bind = v.mismatched;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const m = _bind.buf[i];
        const _p$3 = `${m.path} (expected ${m.expected}, got ${m.got})`;
        sb.val = `${sb.val}${_p$3}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson13check__schema(schema, value) {
  if (schema === undefined) {
    return new _M0TP211zhanshishan9liwenjson11SchemaCheck(0, 0, new _M0TPB5ArrayGsE([], 0), true, "");
  } else {
    const _Some = schema;
    const _s = _Some;
    const v = _M0MP211zhanshishan9liwenjson6Schema8evaluate(_s, value);
    return new _M0TP211zhanshishan9liwenjson11SchemaCheck(v.total, v.satisfied, v.missing, v.ok, v.ok ? "" : _M0FP211zhanshishan9liwenjson17schema__violation(_s, value));
  }
}
function _M0FP211zhanshishan9liwenjson6decide(repairs, exactness, ambiguous) {
  if (ambiguous) {
    return 3;
  } else {
    if (exactness === 2) {
      return 2;
    } else {
      _L: {
        if (repairs > 0) {
          break _L;
        } else {
          if (exactness === 1) {
            break _L;
          } else {
            return 0;
          }
        }
      }
      return 1;
    }
  }
}
function _M0FP211zhanshishan9liwenjson23input__was__valid__json(ops) {
  const _bind = ops.len;
  const _bind$2 = ops.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      const _p = op.rule;
      const _p$2 = "R018";
      if (!(_p === _p$2)) {
        return false;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP211zhanshishan9liwenjson17ExecutionDecision4rank(self) {
  switch (self) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    default: {
      return 4;
    }
  }
}
function _M0MP211zhanshishan9liwenjson17ExecutionDecision9worse__of(self, other) {
  return _M0MP211zhanshishan9liwenjson17ExecutionDecision4rank(other) > _M0MP211zhanshishan9liwenjson17ExecutionDecision4rank(self) ? other : self;
}
function _M0MP211zhanshishan9liwenjson11SchemaCheck8decision(self, base) {
  return self.ok ? base : _M0MP211zhanshishan9liwenjson17ExecutionDecision9worse__of(base, 4);
}
function _M0FP211zhanshishan9liwenjson15plan__of__final(fin, input, step, schema) {
  const ops = new _M0TPB5ArrayGRP211zhanshishan9liwenjson6PlanOpE([], 0);
  const _bind = fin.repairs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind$3[_];
      _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(ops, _M0MP211zhanshishan9liwenjson6PlanOp10of__repair(r));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const readiness = step > 0 ? _M0FP211zhanshishan9liwenjson27syntax__readiness__permille(input, step) : -1;
  const verdict = _M0FP211zhanshishan9liwenjson13check__schema(schema, fin.value);
  const decision = _M0MP211zhanshishan9liwenjson11SchemaCheck8decision(verdict, _M0FP211zhanshishan9liwenjson6decide(ops.len, fin.exactness, fin.ambiguous));
  const _tmp$2 = fin.text;
  let _tmp$3;
  if (decision === 4) {
    _tmp$3 = undefined;
  } else {
    _tmp$3 = fin.value;
  }
  return new _M0TP211zhanshishan9liwenjson10RepairPlan(_tmp$2, _tmp$3, ops, fin.repairs_truncated, fin.exactness, _M0FP211zhanshishan9liwenjson23input__was__valid__json(ops), fin.ambiguous, fin.completeness, decision, undefined, verdict.ok ? "" : "E070", verdict.message, readiness, verdict.total, verdict.satisfied, verdict.missing, _M0FP211zhanshishan9liwenjson17classify__refusal(decision, verdict.ok ? "" : "E070"));
}
function _M0MP211zhanshishan9liwenjson10RepairPlan15ambiguity__kind(self) {
  let syntactic = false;
  const _bind = self.repairs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const op = _bind$3[_];
      const _bind$4 = op.action;
      if (_bind$4 === 4) {
        if (_M0MP211zhanshishan9liwenjson6PlanOp17information__loss(op)) {
          return "semantic";
        } else {
          if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(op.ambiguity)) {
            syntactic = true;
          }
        }
      } else {
        if (_M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(op.ambiguity)) {
          syntactic = true;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return syntactic ? "syntactic" : "none";
}
function _M0MP211zhanshishan9liwenjson10RepairPlan9execution(self) {
  return _M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(self) ? "allowed" : "blocked";
}
function _M0FP211zhanshishan9liwenjson13decide__error(code) {
  switch (code) {
    case "E011": {
      return 3;
    }
    case "E010": {
      return 2;
    }
    default: {
      return 4;
    }
  }
}
function _M0MP211zhanshishan9liwenjson9Ambiguity7message(self) {
  switch (self) {
    case 0: {
      return "";
    }
    case 1: {
      return "bare word in value position may be a string or a host-language value";
    }
    case 2: {
      return "two adjacent strings may be two elements or one concatenated string";
    }
    case 3: {
      return "a plus sign between strings may concatenate or separate";
    }
    default: {
      return "text after the first root value may be a second document or prose";
    }
  }
}
function _M0MP211zhanshishan9liwenjson14LIWENJSONError4code(self) {
  switch (self.$tag) {
    case 19: {
      return "E001";
    }
    case 18: {
      return "E002";
    }
    case 17: {
      return "E010";
    }
    case 16: {
      return "E011";
    }
    case 15: {
      return "E020";
    }
    case 14: {
      return "E021";
    }
    case 13: {
      return "E022";
    }
    case 12: {
      return "E030";
    }
    case 11: {
      return "E040";
    }
    case 10: {
      return "E050";
    }
    case 9: {
      return "E060";
    }
    case 8: {
      return "E070";
    }
    default: {
      return "E023";
    }
  }
}
function _M0FP211zhanshishan9liwenjson13hint__context(text, offset, radius) {
  const n = text.length;
  const off = offset < 0 ? 0 : offset > n ? n : offset;
  const r = radius < 0 ? 0 : radius;
  const start = (off - r | 0) < 0 ? 0 : off - r | 0;
  const end = ((off + r | 0) + 1 | 0) > n ? n : (off + r | 0) + 1 | 0;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _M0IPB13StringBuilderPB6Logger11write__char(sb, i >>> 0 < text.length ? text.charCodeAt(i) : $oob());
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: sb.val, _1: off - start | 0 };
}
function _M0MP211zhanshishan9liwenjson9RetryHint9of__error(e, input, radius) {
  let r;
  if (radius === undefined) {
    r = 24;
  } else {
    const _Some = radius;
    r = _Some;
  }
  let code;
  let pos;
  let ambiguity;
  let reason;
  _L: {
    switch (e.$tag) {
      case 17: {
        const _StrictViolation = e;
        const _c = _StrictViolation._0;
        const _p = _StrictViolation._1;
        const _msg = _StrictViolation._2;
        code = _c;
        pos = _p;
        ambiguity = 0;
        reason = _msg;
        break _L;
      }
      case 16: {
        const _AmbiguousRepair = e;
        const _c$2 = _AmbiguousRepair._0;
        const _p$2 = _AmbiguousRepair._1;
        const _a = _AmbiguousRepair._2;
        code = _c$2;
        pos = _p$2;
        ambiguity = _a;
        reason = _M0MP211zhanshishan9liwenjson9Ambiguity7message(_a);
        break _L;
      }
      default: {
        return undefined;
      }
    }
  }
  let _bind;
  if (input === undefined) {
    _bind = _M0MP211zhanshishan9liwenjson9RetryHint9of__errorN5tupleS5487;
  } else {
    const _Some = input;
    const _text = _Some;
    _bind = _M0FP211zhanshishan9liwenjson13hint__context(_text, pos.offset, r);
  }
  const _context = _bind._0;
  const _caret = _bind._1;
  return new _M0TP211zhanshishan9liwenjson9RetryHint(_M0MP211zhanshishan9liwenjson14LIWENJSONError4code(e), _M0MP211zhanshishan9liwenjson10RepairCode4code(code), _M0MP211zhanshishan9liwenjson10RepairCode4name(code), pos, ambiguity, reason, _context, _caret);
}
function _M0MP211zhanshishan9liwenjson14LIWENJSONError11retry__hint(self, input, radius) {
  if (input === undefined) {
    if (radius === undefined) {
      return _M0MP211zhanshishan9liwenjson9RetryHint9of__error(self, undefined, undefined);
    } else {
      const _Some = radius;
      const _r = _Some;
      return _M0MP211zhanshishan9liwenjson9RetryHint9of__error(self, undefined, _r);
    }
  } else {
    const _Some = input;
    const _text = _Some;
    if (radius === undefined) {
      return _M0MP211zhanshishan9liwenjson9RetryHint9of__error(self, _text, undefined);
    } else {
      const _Some$2 = radius;
      const _r = _Some$2;
      return _M0MP211zhanshishan9liwenjson9RetryHint9of__error(self, _text, _r);
    }
  }
}
function _M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  switch (self.$tag) {
    case 19: {
      const _p = "E001 EmptyInput: input is empty or whitespace only";
      sb.val = `${sb.val}${_p}`;
      break;
    }
    case 18: {
      const _NoJsonFound = self;
      const _offset = _NoJsonFound._0;
      const _p$2 = "E002 NoJsonFound: no JSON value found at offset ";
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = _M0MPC13int3Int18to__string_2einner(_offset, 10);
      sb.val = `${sb.val}${_p$3}`;
      break;
    }
    case 17: {
      const _StrictViolation = self;
      const _code = _StrictViolation._0;
      const _pos = _StrictViolation._1;
      const _msg = _StrictViolation._2;
      const _p$4 = "E010 StrictViolation at ";
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = _M0MPC13int3Int18to__string_2einner(_pos.line, 10);
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = ":";
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = _M0MPC13int3Int18to__string_2einner(_pos.column, 10);
      sb.val = `${sb.val}${_p$7}`;
      const _p$8 = " (offset ";
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = _M0MPC13int3Int18to__string_2einner(_pos.offset, 10);
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = "): ";
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = _M0MP211zhanshishan9liwenjson10RepairCode4code(_code);
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = " ";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _M0MP211zhanshishan9liwenjson10RepairCode4name(_code);
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = ": ";
      sb.val = `${sb.val}${_p$14}`;
      sb.val = `${sb.val}${_msg}`;
      break;
    }
    case 16: {
      const _AmbiguousRepair = self;
      const _code$2 = _AmbiguousRepair._0;
      const _pos$2 = _AmbiguousRepair._1;
      const _ambiguity = _AmbiguousRepair._2;
      const _p$15 = "E011 AmbiguousRepair at ";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = _M0MPC13int3Int18to__string_2einner(_pos$2.line, 10);
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = ":";
      sb.val = `${sb.val}${_p$17}`;
      const _p$18 = _M0MPC13int3Int18to__string_2einner(_pos$2.column, 10);
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = " (offset ";
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = _M0MPC13int3Int18to__string_2einner(_pos$2.offset, 10);
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = "): ";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = _M0MP211zhanshishan9liwenjson10RepairCode4code(_code$2);
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = " ";
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = _M0MP211zhanshishan9liwenjson10RepairCode4name(_code$2);
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = ": ";
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = _M0MP211zhanshishan9liwenjson9Ambiguity7message(_ambiguity);
      sb.val = `${sb.val}${_p$26}`;
      break;
    }
    case 15: {
      const _DepthLimit = self;
      const _limit = _DepthLimit._0;
      const _offset$2 = _DepthLimit._1;
      const _p$27 = "E020 DepthLimit: nesting limit ";
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = _M0MPC13int3Int18to__string_2einner(_limit, 10);
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = " exceeded at offset ";
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = _M0MPC13int3Int18to__string_2einner(_offset$2, 10);
      sb.val = `${sb.val}${_p$30}`;
      break;
    }
    case 14: {
      const _SizeLimit = self;
      const _limit$2 = _SizeLimit._0;
      const _offset$3 = _SizeLimit._1;
      const _p$31 = "E021 SizeLimit: input limit ";
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = _M0MPC13int3Int18to__string_2einner(_limit$2, 10);
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = " exceeded at offset ";
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = _M0MPC13int3Int18to__string_2einner(_offset$3, 10);
      sb.val = `${sb.val}${_p$34}`;
      break;
    }
    case 13: {
      const _TokenLimit = self;
      const _limit$3 = _TokenLimit._0;
      const _offset$4 = _TokenLimit._1;
      const _p$35 = "E022 TokenLimit: token limit ";
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = _M0MPC13int3Int18to__string_2einner(_limit$3, 10);
      sb.val = `${sb.val}${_p$36}`;
      const _p$37 = " exceeded at offset ";
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = _M0MPC13int3Int18to__string_2einner(_offset$4, 10);
      sb.val = `${sb.val}${_p$38}`;
      break;
    }
    case 12: {
      const _InvalidState = self;
      const _msg$2 = _InvalidState._0;
      const _p$39 = "E030 InvalidState: ";
      sb.val = `${sb.val}${_p$39}`;
      sb.val = `${sb.val}${_msg$2}`;
      break;
    }
    case 11: {
      const _InvalidUtf8 = self;
      const _offset$5 = _InvalidUtf8._0;
      const _p$40 = "E040 InvalidUtf8: invalid UTF-8 byte at offset ";
      sb.val = `${sb.val}${_p$40}`;
      const _p$41 = _M0MPC13int3Int18to__string_2einner(_offset$5, 10);
      sb.val = `${sb.val}${_p$41}`;
      break;
    }
    case 10: {
      const _InvalidOption = self;
      const _msg$3 = _InvalidOption._0;
      const _p$42 = "E050 InvalidOption: ";
      sb.val = `${sb.val}${_p$42}`;
      sb.val = `${sb.val}${_msg$3}`;
      break;
    }
    case 9: {
      const _InvalidEvent = self;
      const _msg$4 = _InvalidEvent._0;
      const _p$43 = "E060 InvalidEvent: ";
      sb.val = `${sb.val}${_p$43}`;
      sb.val = `${sb.val}${_msg$4}`;
      break;
    }
    case 8: {
      const _SchemaError = self;
      const _msg$5 = _SchemaError._0;
      const _p$44 = "E070 SchemaError: ";
      sb.val = `${sb.val}${_p$44}`;
      sb.val = `${sb.val}${_msg$5}`;
      break;
    }
    default: {
      const _OutputLimit = self;
      const _limit$4 = _OutputLimit._0;
      const _p$45 = "E023 OutputLimit: rendered output exceeds ";
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = _M0MPC13int3Int18to__string_2einner(_limit$4, 10);
      sb.val = `${sb.val}${_p$46}`;
      const _p$47 = " bytes";
      sb.val = `${sb.val}${_p$47}`;
    }
  }
  return sb.val;
}
function _M0FP211zhanshishan9liwenjson15plan__of__error(e, input) {
  const code = _M0MP211zhanshishan9liwenjson14LIWENJSONError4code(e);
  let refused;
  switch (e.$tag) {
    case 17: {
      const _StrictViolation = e;
      const _c = _StrictViolation._0;
      const _p = _StrictViolation._1;
      const _m = _StrictViolation._2;
      refused = { _0: _c, _1: _p, _2: _m, _3: 0 };
      break;
    }
    case 16: {
      const _AmbiguousRepair = e;
      const _c$2 = _AmbiguousRepair._0;
      const _p$2 = _AmbiguousRepair._1;
      const _a = _AmbiguousRepair._2;
      refused = { _0: _c$2, _1: _p$2, _2: _M0MP211zhanshishan9liwenjson9Ambiguity7message(_a), _3: _a };
      break;
    }
    default: {
      refused = undefined;
    }
  }
  const ops = new _M0TPB5ArrayGRP211zhanshishan9liwenjson6PlanOpE([], 0);
  let exactness = 0;
  let ambiguous = false;
  if (refused === undefined) {
  } else {
    const _Some = refused;
    const _x = _Some;
    const _c$3 = _x._0;
    const _p$3 = _x._1;
    const _m$2 = _x._2;
    const _a$2 = _x._3;
    exactness = 2;
    ambiguous = _M0MP211zhanshishan9liwenjson9Ambiguity13is__ambiguous(_a$2);
    _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(ops, new _M0TP211zhanshishan9liwenjson6PlanOp(_M0MP211zhanshishan9liwenjson10RepairCode4code(_c$3), _M0MP211zhanshishan9liwenjson10RepairCode4name(_c$3), _M0FP211zhanshishan9liwenjson12plan__action(_c$3), _p$3, 1, _a$2, "refused", 0, _m$2));
  }
  const _tmp = exactness;
  let _tmp$2;
  if (refused === undefined) {
    _tmp$2 = false;
  } else {
    const _Some = refused;
    const _x = _Some;
    const _c$3 = _x._0;
    if (_c$3 === 17) {
      _tmp$2 = true;
    } else {
      _tmp$2 = false;
    }
  }
  return new _M0TP211zhanshishan9liwenjson10RepairPlan("", undefined, ops, false, _tmp, _tmp$2, ambiguous, 0, _M0FP211zhanshishan9liwenjson13decide__error(code), _M0MP211zhanshishan9liwenjson14LIWENJSONError11retry__hint(e, input, undefined), code, _M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(e), -1, 0, 0, new _M0TPB5ArrayGsE([], 0), _M0FP211zhanshishan9liwenjson17classify__refusal(_M0FP211zhanshishan9liwenjson13decide__error(code), code));
}
function _M0FP211zhanshishan9liwenjson13analyze__once(input, opts, step, schema) {
  const engine = _M0MP211zhanshishan9liwenjson6Engine4make(opts);
  const _bind = _M0MP211zhanshishan9liwenjson6Engine9feed__str(engine, input);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine14finish__engine(engine);
  let _tmp;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp = _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson10RepairPlanRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_M0FP211zhanshishan9liwenjson15plan__of__final(_tmp, input, step, schema));
}
function _M0FP211zhanshishan9liwenjson15is__valid__json(text) {
  if (!_M0FP211zhanshishan9liwenjson25is__well__formed__unicode(text)) {
    return false;
  }
  let _try_err;
  _L: {
    const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(text, 0, text.length), 128, false, false);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return true;
  }
  return false;
}
function _M0FP211zhanshishan9liwenjson17refused__no__json(e) {
  if (e.$tag === 18) {
    return true;
  } else {
    return false;
  }
}
function _M0FP211zhanshishan9liwenjson7analyze(input, options, readiness, schema) {
  let opts;
  if (options === undefined) {
    opts = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    opts = _Some;
  }
  let step;
  if (readiness === undefined) {
    step = 0;
  } else {
    const _Some = readiness;
    const _v = _Some;
    step = _v > 0 ? _v : 0;
  }
  let _try_err;
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson7Options8validate(opts);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0FP211zhanshishan9liwenjson13analyze__once(input, opts, step, schema);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      return _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
  }
  let retried = undefined;
  if (opts.skip_prose && (_M0FP211zhanshishan9liwenjson17refused__no__json(_try_err) && _M0FP211zhanshishan9liwenjson15is__valid__json(input))) {
    const again = new _M0TP211zhanshishan9liwenjson7Options(opts.mode, opts.max_depth, opts.max_input_len, opts.max_token_len, opts.max_prose_buffer, opts.duplicate_keys, opts.incomplete_number, opts.pending_key, opts.non_finite, opts.strip_fence, opts.collect_repairs, opts.want_text, false, opts.quote_lookahead, opts.multi_root, opts.rules, opts.indent, opts.max_repairs, opts.max_loss, opts.collect_deltas, opts.reject_ambiguous, opts.max_output_len);
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind = _M0FP211zhanshishan9liwenjson13analyze__once(input, again, step, schema);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err$2 = _err._0;
          break _L$3;
        }
        retried = _tmp;
        break _L$2;
      }
      retried = _M0FP211zhanshishan9liwenjson15plan__of__error(_try_err$2, input);
    }
  }
  const _bind = retried;
  if (_bind === undefined) {
    return _M0FP211zhanshishan9liwenjson15plan__of__error(_try_err, input);
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0MP211zhanshishan9liwenjson17ExecutionDecision5label(self) {
  switch (self) {
    case 0: {
      return "JSON/SCHEMA POLICY PASSED";
    }
    case 1: {
      return "JSON/SCHEMA POLICY PASSED (notation normalised)";
    }
    case 2: {
      return "REJECT (a value was changed)";
    }
    case 3: {
      return "BLOCKED (two readings)";
    }
    default: {
      return "REJECT (not repairable)";
    }
  }
}
function _M0FP211zhanshishan9liwenjson6render(v, indent) {
  const _bind = _M0FP211zhanshishan9liwenjson11render__raw(v, indent, 18446744073709551615n);
  return _bind._0;
}
function _M0MP211zhanshishan9liwenjson10RepairPlan20to__json__with__text(self, include_text) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = "decision";
  const _p$3 = _M0MP211zhanshishan9liwenjson17ExecutionDecision4name(self.decision);
  const _p$4 = `\"${_p$2}\":\"${_p$3}\"`;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = ",";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = "label";
  const _p$7 = _M0MP211zhanshishan9liwenjson17ExecutionDecision5label(self.decision);
  const _p$8 = `\"${_p$6}\":\"${_p$7}\"`;
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = ",";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = "exactness";
  const _p$11 = _M0MP211zhanshishan9liwenjson9Exactness4name(self.exactness);
  const _p$12 = `\"${_p$10}\":\"${_p$11}\"`;
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = ",\"ambiguous\":";
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = self.ambiguous;
  const _p$15 = _p$14 ? "true" : "false";
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = ",\"information_loss\":";
  sb.val = `${sb.val}${_p$16}`;
  const _bind = self.exactness;
  let _p$17;
  if (_bind === 2) {
    _p$17 = true;
  } else {
    _p$17 = false;
  }
  const _p$18 = _p$17 ? "true" : "false";
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = ",\"valid_json\":";
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = self.valid_json;
  const _p$21 = _p$20 ? "true" : "false";
  sb.val = `${sb.val}${_p$21}`;
  const _p$22 = ",\"normalized\":";
  sb.val = `${sb.val}${_p$22}`;
  const _p$23 = self.repairs.len > 0;
  const _p$24 = _p$23 ? "true" : "false";
  sb.val = `${sb.val}${_p$24}`;
  const _p$25 = ",";
  sb.val = `${sb.val}${_p$25}`;
  const _p$26 = "ambiguity";
  const _p$27 = _M0MP211zhanshishan9liwenjson10RepairPlan15ambiguity__kind(self);
  const _p$28 = `\"${_p$26}\":\"${_p$27}\"`;
  sb.val = `${sb.val}${_p$28}`;
  const _p$29 = ",";
  sb.val = `${sb.val}${_p$29}`;
  const _p$30 = "execution";
  const _p$31 = _M0MP211zhanshishan9liwenjson10RepairPlan9execution(self);
  const _p$32 = `\"${_p$30}\":\"${_p$31}\"`;
  sb.val = `${sb.val}${_p$32}`;
  const _p$33 = ",\"executable\":";
  sb.val = `${sb.val}${_p$33}`;
  const _p$34 = _M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(self);
  const _p$35 = _p$34 ? "true" : "false";
  sb.val = `${sb.val}${_p$35}`;
  const _p$36 = ",\"syntax_ready_permille\":";
  sb.val = `${sb.val}${_p$36}`;
  const _p$37 = _M0MPC13int3Int18to__string_2einner(self.readiness_permille, 10);
  sb.val = `${sb.val}${_p$37}`;
  const _p$38 = ",\"schema_total\":";
  sb.val = `${sb.val}${_p$38}`;
  const _p$39 = _M0MPC13int3Int18to__string_2einner(self.schema_total, 10);
  sb.val = `${sb.val}${_p$39}`;
  const _p$40 = ",\"schema_satisfied\":";
  sb.val = `${sb.val}${_p$40}`;
  const _p$41 = _M0MPC13int3Int18to__string_2einner(self.schema_satisfied, 10);
  sb.val = `${sb.val}${_p$41}`;
  const _p$42 = ",\"schema_missing\":[";
  sb.val = `${sb.val}${_p$42}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.schema_missing.len) {
      if (i > 0) {
        const _p$43 = ",";
        sb.val = `${sb.val}${_p$43}`;
      }
      const _bind$2 = self.schema_missing;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$43 = `\"${_M0FP211zhanshishan9liwenjson12json__escape(_bind$2.buf[i])}\"`;
      sb.val = `${sb.val}${_p$43}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$43 = "]";
  sb.val = `${sb.val}${_p$43}`;
  const _p$44 = ",\"error\":";
  sb.val = `${sb.val}${_p$44}`;
  if (self.error_code === "") {
    const _p$45 = "null";
    sb.val = `${sb.val}${_p$45}`;
  } else {
    const _p$45 = "{";
    sb.val = `${sb.val}${_p$45}`;
    const _p$46 = "code";
    const _p$47 = self.error_code;
    const _p$48 = `\"${_p$46}\":\"${_p$47}\"`;
    sb.val = `${sb.val}${_p$48}`;
    const _p$49 = ",";
    sb.val = `${sb.val}${_p$49}`;
    const _p$50 = "message";
    const _p$51 = _M0FP211zhanshishan9liwenjson12json__escape(self.error_message);
    const _p$52 = `\"${_p$50}\":\"${_p$51}\"`;
    sb.val = `${sb.val}${_p$52}`;
    const _p$53 = "}";
    sb.val = `${sb.val}${_p$53}`;
  }
  const _p$45 = ",\"repairs\":[";
  sb.val = `${sb.val}${_p$45}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < self.repairs.len) {
      const _bind$2 = self.repairs;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const op = _bind$2.buf[i];
      if (i > 0) {
        const _p$46 = ",";
        sb.val = `${sb.val}${_p$46}`;
      }
      const _p$46 = "{";
      sb.val = `${sb.val}${_p$46}`;
      const _p$47 = "rule";
      const _p$48 = op.rule;
      const _p$49 = `\"${_p$47}\":\"${_p$48}\"`;
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = ",";
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = "name";
      const _p$52 = op.name;
      const _p$53 = `\"${_p$51}\":\"${_p$52}\"`;
      sb.val = `${sb.val}${_p$53}`;
      const _p$54 = ",";
      sb.val = `${sb.val}${_p$54}`;
      const _p$55 = "action";
      const _p$56 = _M0MP211zhanshishan9liwenjson10PlanAction4name(op.action);
      const _p$57 = `\"${_p$55}\":\"${_p$56}\"`;
      sb.val = `${sb.val}${_p$57}`;
      const _p$58 = ",\"offset\":";
      sb.val = `${sb.val}${_p$58}`;
      const _p$59 = _M0MPC13int3Int18to__string_2einner(op.position.offset, 10);
      sb.val = `${sb.val}${_p$59}`;
      const _p$60 = ",\"line\":";
      sb.val = `${sb.val}${_p$60}`;
      const _p$61 = _M0MPC13int3Int18to__string_2einner(op.position.line, 10);
      sb.val = `${sb.val}${_p$61}`;
      const _p$62 = ",\"column\":";
      sb.val = `${sb.val}${_p$62}`;
      const _p$63 = _M0MPC13int3Int18to__string_2einner(op.position.column, 10);
      sb.val = `${sb.val}${_p$63}`;
      const _p$64 = ",";
      sb.val = `${sb.val}${_p$64}`;
      const _p$65 = "severity";
      const _bind$3 = op.severity;
      let _p$66;
      if (_bind$3 === 0) {
        _p$66 = "info";
      } else {
        _p$66 = "warning";
      }
      const _p$67 = `\"${_p$65}\":\"${_p$66}\"`;
      sb.val = `${sb.val}${_p$67}`;
      const _p$68 = ",";
      sb.val = `${sb.val}${_p$68}`;
      const _p$69 = "ambiguity";
      const _p$70 = _M0MP211zhanshishan9liwenjson9Ambiguity4name(op.ambiguity);
      const _p$71 = `\"${_p$69}\":\"${_p$70}\"`;
      sb.val = `${sb.val}${_p$71}`;
      const _p$72 = ",";
      sb.val = `${sb.val}${_p$72}`;
      const _p$73 = "confidence";
      const _p$74 = op.confidence_class;
      const _p$75 = `\"${_p$73}\":\"${_p$74}\"`;
      sb.val = `${sb.val}${_p$75}`;
      const _p$76 = ",\"confidence_value\":";
      sb.val = `${sb.val}${_p$76}`;
      const _p$77 = String(op.confidence);
      sb.val = `${sb.val}${_p$77}`;
      const _p$78 = ",\"information_loss\":";
      sb.val = `${sb.val}${_p$78}`;
      const _p$79 = _M0MP211zhanshishan9liwenjson6PlanOp17information__loss(op);
      const _p$80 = _p$79 ? "true" : "false";
      sb.val = `${sb.val}${_p$80}`;
      const _p$81 = ",";
      sb.val = `${sb.val}${_p$81}`;
      const _p$82 = "message";
      const _p$83 = _M0FP211zhanshishan9liwenjson12json__escape(op.message);
      const _p$84 = `\"${_p$82}\":\"${_p$83}\"`;
      sb.val = `${sb.val}${_p$84}`;
      const _p$85 = "}";
      sb.val = `${sb.val}${_p$85}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$46 = "],\"retry\":";
  sb.val = `${sb.val}${_p$46}`;
  if (_M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(self)) {
    const _p$47 = "null";
    sb.val = `${sb.val}${_p$47}`;
  } else {
    let code;
    let prompt;
    _L: {
      const _bind$2 = self.retry_hint;
      if (_bind$2 === undefined) {
        let _tmp$3;
        const _p$47 = self.error_code;
        const _p$48 = "";
        if (!(_p$47 === _p$48)) {
          _tmp$3 = self.error_code;
        } else {
          _tmp$3 = "E010";
        }
        code = _tmp$3;
        prompt = _M0MP211zhanshishan9liwenjson10RepairPlan6prompt(self);
        break _L;
      } else {
        const _Some = _bind$2;
        const _h = _Some;
        code = _h.error_code;
        prompt = _M0MP211zhanshishan9liwenjson9RetryHint10to__prompt(_h);
        break _L;
      }
    }
    const _p$47 = "code";
    const _tmp$3 = `\"${_p$47}\":\"${code}\"`;
    const _p$48 = "prompt";
    const _p$49 = _M0FP211zhanshishan9liwenjson12json__escape(prompt);
    const _p$50 = `{${_tmp$3},${`\"${_p$48}\":\"${_p$49}\"`}}`;
    sb.val = `${sb.val}${_p$50}`;
  }
  const _p$47 = ",\"refusal\":";
  sb.val = `${sb.val}${_p$47}`;
  const _bind$2 = self.refusal_kind;
  if (_bind$2 === 0) {
    const _p$48 = "null";
    sb.val = `${sb.val}${_p$48}`;
  } else {
    const _p$48 = "kind";
    const _p$49 = _M0MP211zhanshishan9liwenjson11RefusalKind4name(self.refusal_kind);
    const _tmp$3 = `\"${_p$48}\":\"${_p$49}\"`;
    const _p$50 = _M0MP211zhanshishan9liwenjson11RefusalKind15auto__retryable(self.refusal_kind);
    const _p$51 = `{${_tmp$3},\"auto_retry\":${_p$50 ? "true" : "false"}}`;
    sb.val = `${sb.val}${_p$51}`;
  }
  const _p$48 = ",\"business_authorized\":false";
  sb.val = `${sb.val}${_p$48}`;
  const _p$49 = ",\"repairs_truncated\":";
  sb.val = `${sb.val}${_p$49}`;
  const _p$50 = self.repairs_truncated;
  const _p$51 = _p$50 ? "true" : "false";
  sb.val = `${sb.val}${_p$51}`;
  const _p$52 = ",\"value\":";
  sb.val = `${sb.val}${_p$52}`;
  const _bind$3 = self.value;
  if (_bind$3 === undefined) {
    const _p$53 = "null";
    sb.val = `${sb.val}${_p$53}`;
  } else {
    const _Some = _bind$3;
    const _v = _Some;
    const _p$53 = _M0FP211zhanshishan9liwenjson6render(_v, 0);
    sb.val = `${sb.val}${_p$53}`;
  }
  if (include_text) {
    const _p$53 = ",\"text\":";
    sb.val = `${sb.val}${_p$53}`;
    const _p$54 = `\"${_M0FP211zhanshishan9liwenjson12json__escape(self.text)}\"`;
    sb.val = `${sb.val}${_p$54}`;
  }
  const _p$53 = "}";
  sb.val = `${sb.val}${_p$53}`;
  return sb.val;
}
function _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(self) {
  return _M0MP211zhanshishan9liwenjson10RepairPlan20to__json__with__text(self, true);
}
function _M0MP211zhanshishan9liwenjson7Options8for__llm() {
  const _tmp = _M0MP211zhanshishan9liwenjson7Options7default();
  return new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, _tmp.max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, _tmp.skip_prose, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, true, _tmp.reject_ambiguous, _tmp.max_output_len);
}
function _M0MP211zhanshishan9liwenjson7Options10for__agent() {
  const _tmp = _M0MP211zhanshishan9liwenjson12SafetyPolicy11to__options(_M0MP211zhanshishan9liwenjson12SafetyPolicy10for__agent());
  return new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, _tmp.max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, true, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, true, _tmp.reject_ambiguous, _tmp.max_output_len);
}
function _M0FP211zhanshishan9liwenjson24json__schema__annotation(key) {
  return key === "title" || (key === "description" || (key === "default" || (key === "examples" || (key === "$schema" || (key === "$id" || (key === "$comment" || (key === "deprecated" || (key === "readOnly" || key === "writeOnly"))))))));
}
function _M0FP211zhanshishan9liwenjson25json__schema__unsupported(key) {
  return new _M0DTPC16result6ResultGuRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: unsupported keyword \`${key}\`; supported: type, properties, required, items, enum, const, minimum, maximum, exclusiveMinimum, exclusiveMaximum, minLength, maxLength, pattern, additionalProperties`));
}
function _M0FP211zhanshishan9liwenjson20json__schema__number(v, key) {
  if (v.$tag === 3) {
    const _bind = _M0FP211zhanshishan9liwenjson11number__dec(v);
    if (_bind === undefined) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${key}\` cannot be normalised exactly`));
    } else {
      const _Some = _bind;
      const _d = _Some;
      if (_M0MP211zhanshishan9liwenjson3Dec4text(_d).length === 0) {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${key}\` cannot be normalised exactly`));
      } else {
        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_d);
      }
    }
  } else {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson3DecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${key}\` must be a number`));
  }
}
function _M0FP211zhanshishan9liwenjson18json__schema__uint(v, key) {
  const _bind = _M0FP211zhanshishan9liwenjson20json__schema__number(v, key);
  let d;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    d = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson3Dec13length__value(d);
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${key}\` must be a non-negative integer no greater than 2147483647`));
  } else {
    const _Some = _bind$2;
    const _n = _Some;
    return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_n);
  }
}
function _M0FP211zhanshishan9liwenjson20json__schema__string(v, key) {
  if (v.$tag === 4) {
    const _String = v;
    const _s = _String._0;
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_s);
  } else {
    return new _M0DTPC16result6ResultGsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${key}\` must be a string`));
  }
}
function _M0FP211zhanshishan9liwenjson22json__schema__required(v) {
  const _bind = [];
  const out = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  if (v.$tag === 5) {
    const _Array = v;
    const _items = _Array._0;
    const _bind$2 = _items.len;
    const _bind$3 = _items.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item = _bind$3[_];
        const _bind$4 = _M0FP211zhanshishan9liwenjson20json__schema__string(item, "required");
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPB3Map3setGsbE(out, _tmp$2, true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    return new _M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `required` must be an array of strings"));
  }
  return new _M0DTPC16result6ResultGRPB3MapGsbERP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(out);
}
function _M0FP211zhanshishan9liwenjson29json__schema__quantifier__int(s) {
  if ((s.end - s.start | 0) === 0) {
    return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: empty quantifier bound"));
  }
  let n = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < (s.end - s.start | 0)) {
      if (i < 0 || i >= (s.end - s.start | 0)) {
        $panic();
      }
      const c = s.str.charCodeAt(s.start + i | 0);
      if (c < 48 || c > 57) {
        return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: quantifier bounds must be decimal integers"));
      }
      const digit = c - 48 | 0;
      if (n > ((2147483647 - digit | 0) / 10 | 0)) {
        return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: quantifier bound exceeds 2147483647 and cannot be represented"));
      }
      n = (Math.imul(n, 10) | 0) + digit | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(n);
}
function _M0FP211zhanshishan9liwenjson21json__schema__pattern(s) {
  const n = s.length;
  let _tmp;
  if (n < 4) {
    _tmp = true;
  } else {
    let _tmp$2;
    if ((0 >>> 0 < s.length ? s.charCodeAt(0) : $oob()) !== 94) {
      _tmp$2 = true;
    } else {
      const _tmp$3 = n - 1 | 0;
      _tmp$2 = (_tmp$3 >>> 0 < s.length ? s.charCodeAt(_tmp$3) : $oob()) !== 36;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `pattern` must be an anchored character class such as `^[a-z0-9_]*$`; unanchored or general regular expressions are not supported"));
  }
  const body = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(s, 1, n - 1 | 0));
  if (body.length < 2 || (0 >>> 0 < body.length ? body.charCodeAt(0) : $oob()) !== 91) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `pattern` must be a single character class"));
  }
  let close = 1;
  while (true) {
    let _tmp$2;
    if (close < body.length) {
      const _tmp$3 = close;
      _tmp$2 = (_tmp$3 >>> 0 < body.length ? body.charCodeAt(_tmp$3) : $oob()) !== 93;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      close = close + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (close >= body.length) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `pattern` has an unterminated class"));
  }
  const inner = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(body, 1, close));
  if (_M0MPC16string6String8contains(inner, _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5666) || _M0MPC16string6String8contains(inner, _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5667)) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `pattern` character classes may not contain escapes or nested classes"));
  }
  const rest = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(body, close + 1 | 0, undefined));
  let min_len;
  let max_len;
  _L: {
    if (rest === "") {
      min_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5668;
      max_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5669;
      break _L;
    } else {
      if (rest === "*") {
        min_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5670;
        max_len = undefined;
        break _L;
      } else {
        if (rest === "+") {
          min_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5671;
          max_len = undefined;
          break _L;
        } else {
          if (rest === "?") {
            min_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5672;
            max_len = _M0FP211zhanshishan9liwenjson21json__schema__patternN6constrS5673;
            break _L;
          } else {
            let _tmp$2;
            if (rest.length >= 2) {
              let _tmp$3;
              if ((0 >>> 0 < rest.length ? rest.charCodeAt(0) : $oob()) === 123) {
                const _tmp$4 = rest.length - 1 | 0;
                _tmp$3 = (_tmp$4 >>> 0 < rest.length ? rest.charCodeAt(_tmp$4) : $oob()) === 125;
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              const spec = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(rest, 1, rest.length - 1 | 0));
              const parts = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(spec, _M0FP211zhanshishan9liwenjson21json__schema__patternN6recordS5674));
              if (parts.len === 1) {
                if (0 >= parts.len) {
                  $panic();
                }
                const _bind = _M0FP211zhanshishan9liwenjson29json__schema__quantifier__int(parts.buf[0]);
                let k;
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  k = _ok._0;
                } else {
                  return _bind;
                }
                min_len = k;
                max_len = k;
                break _L;
              } else {
                if (parts.len === 2) {
                  if (0 >= parts.len) {
                    $panic();
                  }
                  const _bind = _M0FP211zhanshishan9liwenjson29json__schema__quantifier__int(parts.buf[0]);
                  let lo;
                  if (_bind.$tag === 1) {
                    const _ok = _bind;
                    lo = _ok._0;
                  } else {
                    return _bind;
                  }
                  if (1 >= parts.len) {
                    $panic();
                  }
                  const _bind$2 = parts.buf[1];
                  if ((_bind$2.end - _bind$2.start | 0) === 0) {
                    min_len = lo;
                    max_len = undefined;
                    break _L;
                  } else {
                    if (1 >= parts.len) {
                      $panic();
                    }
                    const _bind$3 = _M0FP211zhanshishan9liwenjson29json__schema__quantifier__int(parts.buf[1]);
                    let hi;
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      hi = _ok._0;
                    } else {
                      return _bind$3;
                    }
                    if (hi < lo) {
                      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: quantifier upper bound is below its lower bound"));
                    }
                    min_len = lo;
                    max_len = hi;
                    break _L;
                  }
                } else {
                  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: malformed quantifier"));
                }
              }
            } else {
              return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: unsupported \`pattern\` quantifier \`${rest}\``));
            }
          }
        }
      }
    }
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson11PatternSpecRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson11PatternSpec(inner, min_len, max_len));
}
function _M0FP211zhanshishan9liwenjson25json__schema__constraints(obj, kind) {
  const c = _M0MP211zhanshishan9liwenjson11Constraints4none();
  let any = false;
  let pattern_spec = undefined;
  let const_value = undefined;
  let enum_values = undefined;
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(obj);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _key = _x._0;
      const _value = _x._1;
      if (_key === "enum") {
        if (_value.$tag === 5) {
          const _Array = _value;
          const _items = _Array._0;
          if (_items.len === 0) {
            return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `enum` must have at least one value; an empty `enum` can never be satisfied"));
          }
          enum_values = _M0MPC15array5Array4copyGRPC14json4JsonE(_items);
        } else {
          return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `enum` must be an array"));
        }
      } else {
        if (_key === "const") {
          const_value = _value;
        } else {
          if (_key === "minimum") {
            const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__number(_value, _key);
            let _tmp;
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _tmp = _ok._0;
            } else {
              return _bind$2;
            }
            c.minimum = _tmp;
            any = true;
          } else {
            if (_key === "exclusiveMinimum") {
              const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__number(_value, _key);
              let _tmp;
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _tmp = _ok._0;
              } else {
                return _bind$2;
              }
              c.exclusive_minimum = _tmp;
              any = true;
            } else {
              if (_key === "maximum") {
                const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__number(_value, _key);
                let _tmp;
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _tmp = _ok._0;
                } else {
                  return _bind$2;
                }
                c.maximum = _tmp;
                any = true;
              } else {
                if (_key === "exclusiveMaximum") {
                  const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__number(_value, _key);
                  let _tmp;
                  if (_bind$2.$tag === 1) {
                    const _ok = _bind$2;
                    _tmp = _ok._0;
                  } else {
                    return _bind$2;
                  }
                  c.exclusive_maximum = _tmp;
                  any = true;
                } else {
                  if (_key === "additionalProperties") {
                    if (_value.$tag === 2) {
                      c.additional_properties_closed = true;
                      any = true;
                    }
                  } else {
                    if (_key === "minLength") {
                      const _bind$2 = _M0FP211zhanshishan9liwenjson18json__schema__uint(_value, _key);
                      let _tmp;
                      if (_bind$2.$tag === 1) {
                        const _ok = _bind$2;
                        _tmp = _ok._0;
                      } else {
                        return _bind$2;
                      }
                      c.min_length = _tmp;
                      any = true;
                    } else {
                      if (_key === "maxLength") {
                        const _bind$2 = _M0FP211zhanshishan9liwenjson18json__schema__uint(_value, _key);
                        let _tmp;
                        if (_bind$2.$tag === 1) {
                          const _ok = _bind$2;
                          _tmp = _ok._0;
                        } else {
                          return _bind$2;
                        }
                        c.max_length = _tmp;
                        any = true;
                      } else {
                        if (_key === "pattern") {
                          const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__string(_value, _key);
                          let _tmp;
                          if (_bind$2.$tag === 1) {
                            const _ok = _bind$2;
                            _tmp = _ok._0;
                          } else {
                            return _bind$2;
                          }
                          const _bind$3 = _M0FP211zhanshishan9liwenjson21json__schema__pattern(_tmp);
                          let spec;
                          if (_bind$3.$tag === 1) {
                            const _ok = _bind$3;
                            spec = _ok._0;
                          } else {
                            return _bind$3;
                          }
                          c.pattern = spec.class_text;
                          pattern_spec = spec;
                          any = true;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      continue;
    }
  }
  const _bind = const_value;
  const _bind$2 = enum_values;
  if (_bind === undefined) {
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _items = _Some;
      c.enum_values = _items;
      any = true;
    }
  } else {
    const _Some = _bind;
    const _k = _Some;
    if (_bind$2 === undefined) {
      c.enum_values = new _M0TPB5ArrayGRPC14json4JsonE([_k], 1);
      any = true;
    } else {
      const _Some$2 = _bind$2;
      const _items = _Some$2;
      let hit = false;
      const _bind$3 = _items.len;
      const _bind$4 = _items.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const v = _bind$4[_];
          if (_M0FP211zhanshishan9liwenjson11json__equal(v, _k)) {
            hit = true;
            break;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!hit) {
        return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`const\` ${_M0MPC14json4Json17stringify_2einner(_k, false, 0, undefined)} is not one of the declared \`enum\` values; the declaration can never be satisfied`));
      }
      c.enum_values = new _M0TPB5ArrayGRPC14json4JsonE([_k], 1);
      any = true;
    }
  }
  const _bind$3 = pattern_spec;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _spec = _Some;
    const _bind$4 = c.min_length;
    const _bind$5 = _spec.min_len;
    let lo;
    if (_bind$4 === undefined) {
      lo = _bind$5;
    } else {
      const _Some$2 = _bind$4;
      const _a = _Some$2;
      if (_bind$5 === undefined) {
        lo = _a;
      } else {
        const _Some$3 = _bind$5;
        const _b = _Some$3;
        lo = _a > _b ? _a : _b;
      }
    }
    const _bind$6 = c.max_length;
    const _bind$7 = _spec.max_len;
    let hi;
    if (_bind$6 === undefined) {
      hi = _bind$7;
    } else {
      const _Some$2 = _bind$6;
      const _a = _Some$2;
      if (_bind$7 === undefined) {
        hi = _a;
      } else {
        const _Some$3 = _bind$7;
        const _b = _Some$3;
        hi = _a < _b ? _a : _b;
      }
    }
    if (lo === undefined) {
    } else {
      const _Some$2 = lo;
      const _a = _Some$2;
      if (hi === undefined) {
      } else {
        const _Some$3 = hi;
        const _b = _Some$3;
        if (_a > _b) {
          return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `pattern` quantifier and length bounds cannot be satisfied together"));
        }
      }
    }
    let _tmp;
    _L: {
      _L$2: {
        if (lo === undefined) {
          break _L$2;
        } else {
          const _Some$2 = lo;
          const _x = _Some$2;
          if (_x === 0) {
            _tmp = undefined;
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      _tmp = lo;
    }
    c.min_length = _tmp;
    c.max_length = hi;
  }
  if (!any) {
    return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(undefined);
  }
  const _bind$4 = _M0MP211zhanshishan9liwenjson11Constraints14bound__problem(c);
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _message = _Some;
    return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: ${_message}`));
  }
  const _bind$5 = c.minimum;
  let has_number_constraint;
  if (_bind$5 === undefined) {
    const _bind$6 = c.maximum;
    if (_bind$6 === undefined) {
      const _bind$7 = c.exclusive_minimum;
      if (_bind$7 === undefined) {
        const _bind$8 = c.exclusive_maximum;
        has_number_constraint = !(_bind$8 === undefined);
      } else {
        has_number_constraint = true;
      }
    } else {
      has_number_constraint = true;
    }
  } else {
    has_number_constraint = true;
  }
  const _bind$6 = c.min_length;
  let has_string_constraint;
  if (_bind$6 === undefined) {
    const _bind$7 = c.max_length;
    if (_bind$7 === undefined) {
      const _bind$8 = c.pattern;
      has_string_constraint = !(_bind$8 === undefined);
    } else {
      has_string_constraint = true;
    }
  } else {
    has_string_constraint = true;
  }
  if (c.additional_properties_closed) {
    const _bind$7 = _M0MP211zhanshishan9liwenjson6Schema9structure(kind);
    if (_bind$7.$tag === 7) {
    } else {
      return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `additionalProperties` applies to `type: \"object\"` only"));
    }
  }
  _L: {
    _L$2: {
      switch (kind.$tag) {
        case 4: {
          break _L$2;
        }
        case 3: {
          break _L$2;
        }
        case 5: {
          if (has_number_constraint) {
            return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: numeric constraints apply to numbers, not strings"));
          }
          break;
        }
        default: {
          if (has_number_constraint || has_string_constraint) {
            return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: value constraints are not supported on this kind"));
          }
        }
      }
      break _L;
    }
    if (has_string_constraint) {
      return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: length/pattern constraints apply to strings, not numbers"));
    }
  }
  return new _M0DTPC16result6ResultGORP211zhanshishan9liwenjson11ConstraintsRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(c);
}
function _M0FP211zhanshishan9liwenjson22json__schema__node__at(v, depth) {
  if (depth > 256) {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: declaration nests deeper than ${_M0MPC13int3Int18to__string_2einner(256, 10)} levels`));
  }
  if (v.$tag === 6) {
    const _Object = v;
    const _obj = _Object._0;
    const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_obj);
    _L: while (true) {
      const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _key = _x._0;
        const _value = _x._1;
        if (_M0FP211zhanshishan9liwenjson24json__schema__annotation(_key) || (_key === "type" || (_key === "properties" || (_key === "required" || (_key === "items" || (_key === "enum" || (_key === "const" || (_key === "minimum" || (_key === "maximum" || (_key === "exclusiveMinimum" || (_key === "exclusiveMaximum" || (_key === "minLength" || (_key === "maxLength" || _key === "pattern"))))))))))))) {
          continue;
        }
        if (_key === "additionalProperties") {
          switch (_value.$tag) {
            case 1: {
              continue _L;
            }
            case 2: {
              continue _L;
            }
            default: {
              return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `additionalProperties` must be a boolean"));
            }
          }
        }
        if (_key === "format" || (_key === "contentEncoding" || _key === "contentMediaType")) {
          return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: \`${_key}\` is not checked by LIWENJSON; remove it (it would otherwise read as a guarantee) or validate it in the host`));
        }
        const _bind$2 = _M0FP211zhanshishan9liwenjson25json__schema__unsupported(_key);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        continue;
      }
    }
    let kind_name = "";
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "type");
    if (_bind === undefined) {
      if (_M0MPB3Map8containsGsRPC14json4JsonE(_obj, "properties") || _M0MPB3Map8containsGsRPC14json4JsonE(_obj, "required")) {
        kind_name = "object";
      }
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 4: {
          const _String = _x;
          const _s = _String._0;
          kind_name = _s;
          break;
        }
        case 5: {
          const _Array = _x;
          const _items = _Array._0;
          if (_items.len !== 1) {
            return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `type` arrays are not supported; use a single type"));
          }
          if (0 >= _items.len) {
            $panic();
          }
          const _bind$2 = _M0FP211zhanshishan9liwenjson20json__schema__string(_items.buf[0], "type");
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            return _bind$2;
          }
          kind_name = _tmp;
          break;
        }
        default: {
          return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `type` must be a string"));
        }
      }
    }
    let _tmp;
    if (_M0MPB3Map8containsGsRPC14json4JsonE(_obj, "items")) {
      const _p = kind_name;
      const _p$2 = "array";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `items` requires `type: \"array\"`; the skeleton cannot express \"if this is an array\""));
    }
    let _tmp$2;
    if (_M0MPB3Map8containsGsRPC14json4JsonE(_obj, "properties") || _M0MPB3Map8containsGsRPC14json4JsonE(_obj, "required")) {
      const _p = kind_name;
      const _p$2 = "object";
      _tmp$2 = !(_p === _p$2);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `properties`/`required` require `type: \"object\"`"));
    }
    let base;
    if (kind_name === "" || kind_name === "any") {
      base = _M0DTP211zhanshishan9liwenjson6Schema3Any__;
    } else {
      if (kind_name === "null") {
        base = _M0DTP211zhanshishan9liwenjson6Schema4Null__;
      } else {
        if (kind_name === "boolean") {
          base = _M0DTP211zhanshishan9liwenjson6Schema4Bool__;
        } else {
          if (kind_name === "number") {
            base = _M0DTP211zhanshishan9liwenjson6Schema3Num__;
          } else {
            if (kind_name === "integer") {
              base = _M0DTP211zhanshishan9liwenjson6Schema3Int__;
            } else {
              if (kind_name === "string") {
                base = _M0DTP211zhanshishan9liwenjson6Schema3Str__;
              } else {
                if (kind_name === "array") {
                  const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "items");
                  let item;
                  if (_bind$2 === undefined) {
                    item = _M0DTP211zhanshishan9liwenjson6Schema3Any__;
                  } else {
                    const _Some = _bind$2;
                    const _s = _Some;
                    const _bind$3 = _M0FP211zhanshishan9liwenjson22json__schema__node__at(_s, depth + 1 | 0);
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      item = _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                  base = new _M0DTP211zhanshishan9liwenjson6Schema3Arr(item);
                } else {
                  if (kind_name === "object") {
                    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "required");
                    let required;
                    if (_bind$2 === undefined) {
                      const _bind$3 = [];
                      required = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
                    } else {
                      const _Some = _bind$2;
                      const _r = _Some;
                      const _bind$3 = _M0FP211zhanshishan9liwenjson22json__schema__required(_r);
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        required = _ok._0;
                      } else {
                        return _bind$3;
                      }
                    }
                    const members = new _M0TPB5ArrayGRP211zhanshishan9liwenjson12SchemaMemberE([], 0);
                    const _bind$3 = [];
                    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
                    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "properties");
                    if (_bind$4 === undefined) {
                    } else {
                      const _Some = _bind$4;
                      const _x = _Some;
                      if (_x.$tag === 6) {
                        const _Object$2 = _x;
                        const _props = _Object$2._0;
                        const _it$2 = _M0MPB3Map5iter2GsRPC14json4JsonE(_props);
                        while (true) {
                          const _bind$5 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it$2);
                          if (_bind$5 === undefined) {
                            break;
                          } else {
                            const _Some$2 = _bind$5;
                            const _x$2 = _Some$2;
                            const _key = _x$2._0;
                            const _sub = _x$2._1;
                            const _tmp$3 = _M0MPC16option6Option10unwrap__orGbE(_M0MPB3Map3getGsbE(required, _key), false);
                            const _bind$6 = _M0FP211zhanshishan9liwenjson22json__schema__node__at(_sub, depth + 1 | 0);
                            let _tmp$4;
                            if (_bind$6.$tag === 1) {
                              const _ok = _bind$6;
                              _tmp$4 = _ok._0;
                            } else {
                              return _bind$6;
                            }
                            _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(members, new _M0TP211zhanshishan9liwenjson12SchemaMember(_key, _tmp$3, _tmp$4));
                            _M0MPB3Map3setGsbE(seen, _key, true);
                            continue;
                          }
                        }
                      } else {
                        return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: `properties` must be an object"));
                      }
                    }
                    const _it$2 = _M0MPB3Map5iter2GsbE(required);
                    while (true) {
                      const _bind$5 = _M0MPB5Iter24nextGsbE(_it$2);
                      if (_bind$5 === undefined) {
                        break;
                      } else {
                        const _Some = _bind$5;
                        const _x = _Some;
                        const _key = _x._0;
                        if (!_M0MPC16option6Option10unwrap__orGbE(_M0MPB3Map3getGsbE(seen, _key), false)) {
                          const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "additionalProperties");
                          if (_bind$6 === undefined) {
                          } else {
                            const _Some$2 = _bind$6;
                            const _x$2 = _Some$2;
                            if (_x$2.$tag === 2) {
                              return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: a required member is not declared in `properties` while `additionalProperties` is false"));
                            }
                          }
                          _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(members, new _M0TP211zhanshishan9liwenjson12SchemaMember(_key, true, _M0DTP211zhanshishan9liwenjson6Schema3Any__));
                        }
                        continue;
                      }
                    }
                    base = new _M0DTP211zhanshishan9liwenjson6Schema3Obj(members);
                  } else {
                    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError(`json schema: unknown type \`${kind_name}\``));
                  }
                }
              }
            }
          }
        }
      }
    }
    const _bind$2 = _M0FP211zhanshishan9liwenjson25json__schema__constraints(_obj, base);
    let _bind$3;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _bind$3 = _ok._0;
    } else {
      return _bind$2;
    }
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(base);
    } else {
      const _Some = _bind$3;
      const _c = _Some;
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0DTP211zhanshishan9liwenjson6Schema11Constrained(base, _c));
    }
  } else {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: a schema node must be an object with a `type`, `properties`, `items`, `enum` or `const`"));
  }
}
function _M0FP211zhanshishan9liwenjson18json__schema__node(v) {
  return _M0FP211zhanshishan9liwenjson22json__schema__node__at(v, 0);
}
function _M0MP211zhanshishan9liwenjson6Schema19parse__json__schema(text) {
  let value;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(text, 0, text.length), 128, false, true);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        value = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson6SchemaRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eSchemaError("json schema: input is not valid JSON"));
  }
  return _M0FP211zhanshishan9liwenjson18json__schema__node(value);
}
function _M0IP211zhanshishan9liwenjson3DecPB2Eq5equal(self, other) {
  return _M0MP211zhanshishan9liwenjson3Dec7compare(self, other) === 0;
}
function _M0MP211zhanshishan9liwenjson7DeltaOp4name(self) {
  switch (self) {
    case 0: {
      return "set";
    }
    case 1: {
      return "append_text";
    }
    default: {
      return "close";
    }
  }
}
function _M0MP211zhanshishan9liwenjson5Delta7pointer(self) {
  return _M0FP211zhanshishan9liwenjson17pointer__of__path(self.path);
}
function _M0FP211zhanshishan9liwenjson12repair__once(input, opts) {
  const engine = _M0MP211zhanshishan9liwenjson6Engine4make(opts);
  const _bind = _M0MP211zhanshishan9liwenjson6Engine9feed__str(engine, input);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP211zhanshishan9liwenjson6Engine14finish__engine(engine);
  let fin;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    fin = _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(new _M0TP211zhanshishan9liwenjson12RepairResult(fin.text, fin.repairs, fin.completeness, fin.repairs_truncated, fin.exactness, fin.ambiguous));
}
function _M0FP211zhanshishan9liwenjson6repair(input, options) {
  let opts;
  if (options === undefined) {
    opts = _M0MP211zhanshishan9liwenjson7Options7default();
  } else {
    const _Some = options;
    opts = _Some;
  }
  const _bind = _M0MP211zhanshishan9liwenjson7Options8validate(opts);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  let _try_err;
  _L: {
    const _bind$2 = _M0FP211zhanshishan9liwenjson12repair__once(input, opts);
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE2Ok(_tmp);
  }
  if (_try_err.$tag === 18) {
    const _NoJsonFound = _try_err;
    const _off = _NoJsonFound._0;
    if (opts.skip_prose && _M0FP211zhanshishan9liwenjson15is__valid__json(input)) {
      return _M0FP211zhanshishan9liwenjson12repair__once(input, new _M0TP211zhanshishan9liwenjson7Options(opts.mode, opts.max_depth, opts.max_input_len, opts.max_token_len, opts.max_prose_buffer, opts.duplicate_keys, opts.incomplete_number, opts.pending_key, opts.non_finite, opts.strip_fence, opts.collect_repairs, opts.want_text, false, opts.quote_lookahead, opts.multi_root, opts.rules, opts.indent, opts.max_repairs, opts.max_loss, opts.collect_deltas, opts.reject_ambiguous, opts.max_output_len));
    } else {
      return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(new _M0DTPC15error5Error54zhanshishan_2fliwenjson_2eLIWENJSONError_2eNoJsonFound(_off));
    }
  } else {
    return new _M0DTPC16result6ResultGRP211zhanshishan9liwenjson12RepairResultRP211zhanshishan9liwenjson14LIWENJSONErrorE3Err(_try_err);
  }
}
function _M0FP411zhanshishan9liwenjson8examples3web12repair__text(input) {
  let _try_err;
  _L: {
    const _bind = _M0FP211zhanshishan9liwenjson6repair(input, undefined);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return _tmp.text;
  }
  return `ERROR: ${_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err)}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web12report__text(input) {
  let _try_err;
  _L: {
    const _bind = _M0FP211zhanshishan9liwenjson6repair(input, undefined);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const repairs = _tmp.repairs;
    if (repairs.len === 0) {
      return "-";
    }
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < repairs.len) {
        if (i < 0 || i >= repairs.len) {
          $panic();
        }
        const r = repairs.buf[i];
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
        }
        const _p = _M0MP211zhanshishan9liwenjson10RepairCode4code(r.code);
        sb.val = `${sb.val}${_p}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        const _p$2 = _M0MPC13int3Int18to__string_2einner(r.position.line, 10);
        sb.val = `${sb.val}${_p$2}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 58);
        const _p$3 = _M0MPC13int3Int18to__string_2einner(r.position.column, 10);
        sb.val = `${sb.val}${_p$3}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        const _p$4 = r.message;
        sb.val = `${sb.val}${_p$4}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return sb.val;
  }
  return `ERROR: ${_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err)}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web14snapshot__text(input, upto) {
  let _try_err;
  _L: {
    const n = upto < 0 ? 0 : upto > input.length ? input.length : upto;
    const _bind = _M0MP211zhanshishan9liwenjson13PartialParser3new(undefined);
    let parser;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      parser = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson13PartialParser4feed(parser, _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input, 0, n)));
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const snap = _M0MP211zhanshishan9liwenjson13PartialParser8snapshot(parser);
    const _bind$3 = snap.value;
    let value;
    if (_bind$3 === undefined) {
      value = "-";
    } else {
      const _Some = _bind$3;
      const _v = _Some;
      value = _M0MPC14json4Json17stringify_2einner(_v, false, 0, undefined);
    }
    const _bind$4 = snap.completeness;
    let state;
    switch (_bind$4) {
      case 0: {
        state = "Empty";
        break;
      }
      case 1: {
        state = "Partial";
        break;
      }
      default: {
        state = "Complete";
      }
    }
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    sb.val = `${sb.val}${value}`;
    const _p = " | ";
    sb.val = `${sb.val}${_p}`;
    sb.val = `${sb.val}${state}`;
    const _p$2 = " | ";
    sb.val = `${sb.val}${_p$2}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < snap.open_path.len) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
        }
        const _bind$5 = snap.open_path;
        if (i < 0 || i >= _bind$5.len) {
          $panic();
        }
        const _bind$6 = _bind$5.buf[i];
        if (_bind$6.$tag === 0) {
          const _Key = _bind$6;
          const _k = _Key._0;
          sb.val = `${sb.val}${_k}`;
        } else {
          const _Index = _bind$6;
          const _x = _Index._0;
          const _p$3 = _M0MPC13int3Int18to__string_2einner(_x, 10);
          sb.val = `${sb.val}${_p$3}`;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return sb.val;
  }
  return `ERROR: ${_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err)}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web11web__policy(name) {
  switch (name) {
    case "permissive": {
      return _M0MP211zhanshishan9liwenjson12SafetyPolicy10permissive();
    }
    case "interactive": {
      return _M0MP211zhanshishan9liwenjson12SafetyPolicy11interactive();
    }
    case "execution": {
      return _M0MP211zhanshishan9liwenjson12SafetyPolicy14for__execution();
    }
    case "agent": {
      return _M0MP211zhanshishan9liwenjson12SafetyPolicy10for__agent();
    }
    case "strict": {
      return _M0MP211zhanshishan9liwenjson12SafetyPolicy6strict();
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy) {
  if (policy === "agent") {
    return _M0MP211zhanshishan9liwenjson7Options10for__agent();
  } else {
    const _bind = _M0FP411zhanshishan9liwenjson8examples3web11web__policy(policy);
    if (_bind === undefined) {
      return _M0MP211zhanshishan9liwenjson7Options7default();
    } else {
      const _Some = _bind;
      const _p = _Some;
      return _M0MP211zhanshishan9liwenjson7Options12with__policy(_M0MP211zhanshishan9liwenjson7Options7default(), _p);
    }
  }
}
function _M0FP411zhanshishan9liwenjson8examples3web18repair__opts__text(input, policy) {
  let _try_err;
  _L: {
    const _bind = _M0FP211zhanshishan9liwenjson6repair(input, _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return _tmp.text;
  }
  return `ERROR: ${_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err)}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web6escape(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const n = _decoded_char;
      if (n === 34) {
        const _p = "\\\"";
        sb.val = `${sb.val}${_p}`;
      } else {
        if (n === 92) {
          const _p = "\\\\";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (n === 10) {
            const _p = "\\n";
            sb.val = `${sb.val}${_p}`;
          } else {
            if (n === 13) {
              const _p = "\\r";
              sb.val = `${sb.val}${_p}`;
            } else {
              if (n === 9) {
                const _p = "\\t";
                sb.val = `${sb.val}${_p}`;
              } else {
                if (n < 32) {
                  const _p = "?";
                  sb.val = `${sb.val}${_p}`;
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
                }
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP411zhanshishan9liwenjson8examples3web20analyze__depth__text(input, max_depth) {
  const _tmp = _M0MP211zhanshishan9liwenjson7Options7default();
  const opts = new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, _tmp.skip_prose, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, _tmp.collect_deltas, _tmp.reject_ambiguous, _tmp.max_output_len);
  const plan = _M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, undefined);
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"decision\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson17ExecutionDecision4name(plan.decision))}\"`;
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"executable\":";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = _M0MP211zhanshishan9liwenjson10RepairPlan14is__executable(plan);
  const _p$5 = _p$4 ? "true" : "false";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"max_depth\":";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(max_depth, 10);
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"error\":";
  sb.val = `${sb.val}${_p$8}`;
  const _bind = plan.error_code;
  if (_bind === "") {
    const _p$9 = "null";
    sb.val = `${sb.val}${_p$9}`;
  } else {
    const _p$9 = "{\"code\":";
    sb.val = `${sb.val}${_p$9}`;
    const _p$10 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_bind)}\"`;
    sb.val = `${sb.val}${_p$10}`;
    const _p$11 = ",\"message\":";
    sb.val = `${sb.val}${_p$11}`;
    const _p$12 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(plan.error_message)}\"`;
    sb.val = `${sb.val}${_p$12}`;
    const _p$13 = "}";
    sb.val = `${sb.val}${_p$13}`;
  }
  const _p$9 = "}";
  sb.val = `${sb.val}${_p$9}`;
  return sb.val;
}
function _M0FP411zhanshishan9liwenjson8examples3web13analyze__text(input, policy, schema) {
  const opts = _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy);
  if (schema === "") {
    return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(_M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, undefined));
  }
  let s;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211zhanshishan9liwenjson6Schema5parse(schema);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        s = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
  }
  return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(_M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, s));
}
function _M0FP411zhanshishan9liwenjson8examples3web27analyze__json__schema__text(input, policy, schema_json) {
  let err = "";
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211zhanshishan9liwenjson6Schema19parse__json__schema(schema_json);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    err = _M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err);
    parsed = undefined;
  }
  if (parsed === undefined) {
    return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(err)}\"}`;
  } else {
    const _Some = parsed;
    const _s = _Some;
    const plan = _M0FP211zhanshishan9liwenjson7analyze(input, _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy), undefined, _s);
    return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(plan);
  }
}
function _M0FP411zhanshishan9liwenjson8examples3web20analyze__prose__text(input, policy, schema) {
  const _tmp = _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy);
  const opts = new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, _tmp.max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, true, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, _tmp.collect_deltas, _tmp.reject_ambiguous, _tmp.max_output_len);
  if (schema === "") {
    return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(_M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, undefined));
  }
  let s;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211zhanshishan9liwenjson6Schema5parse(schema);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        s = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
  }
  return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(_M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, s));
}
function _M0FP411zhanshishan9liwenjson8examples3web34analyze__json__schema__prose__text(input, policy, schema_json) {
  const _tmp = _M0FP411zhanshishan9liwenjson8examples3web12web__options(policy);
  const opts = new _M0TP211zhanshishan9liwenjson7Options(_tmp.mode, _tmp.max_depth, _tmp.max_input_len, _tmp.max_token_len, _tmp.max_prose_buffer, _tmp.duplicate_keys, _tmp.incomplete_number, _tmp.pending_key, _tmp.non_finite, _tmp.strip_fence, _tmp.collect_repairs, _tmp.want_text, true, _tmp.quote_lookahead, _tmp.multi_root, _tmp.rules, _tmp.indent, _tmp.max_repairs, _tmp.max_loss, _tmp.collect_deltas, _tmp.reject_ambiguous, _tmp.max_output_len);
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211zhanshishan9liwenjson6Schema19parse__json__schema(schema_json);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
  }
  if (parsed === undefined) {
    return "{\"error\":\"schema\"}";
  } else {
    const _Some = parsed;
    const _s = _Some;
    const plan = _M0FP211zhanshishan9liwenjson7analyze(input, opts, undefined, _s);
    return _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(plan);
  }
}
function _M0FP411zhanshishan9liwenjson8examples3web15readiness__text(input, schema) {
  let s;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211zhanshishan9liwenjson6Schema5parse(schema);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        s = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
  }
  let _try_err$2;
  _L$2: {
    const _bind = _M0FP211zhanshishan9liwenjson19semantic__readiness(input, s, undefined, undefined);
    let full;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      full = _ok._0;
    } else {
      const _err = _bind;
      _try_err$2 = _err._0;
      break _L$2;
    }
    const _bind$2 = _M0FP211zhanshishan9liwenjson16watch__readiness(input, s, undefined, undefined);
    let events;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      events = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err$2 = _err._0;
      break _L$2;
    }
    const _bind$3 = _M0FP211zhanshishan9liwenjson16field__readiness(input, undefined, undefined);
    let fields;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      fields = _ok._0;
    } else {
      const _err = _bind$3;
      _try_err$2 = _err._0;
      break _L$2;
    }
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"syntax_permille\":";
    sb.val = `${sb.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(full.syntax_permille, 10);
    sb.val = `${sb.val}${_p$2}`;
    const _p$3 = ",\"schema_permille\":";
    sb.val = `${sb.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(full.schema_permille, 10);
    sb.val = `${sb.val}${_p$4}`;
    const _p$5 = ",\"settled_permille\":";
    sb.val = `${sb.val}${_p$5}`;
    const _p$6 = _M0MPC13int3Int18to__string_2einner(full.settled_permille, 10);
    sb.val = `${sb.val}${_p$6}`;
    const _p$7 = ",\"verdict\":{\"ok\":";
    sb.val = `${sb.val}${_p$7}`;
    const _p$8 = full.verdict.ok;
    const _p$9 = _p$8 ? "true" : "false";
    sb.val = `${sb.val}${_p$9}`;
    const _p$10 = ",\"total\":";
    sb.val = `${sb.val}${_p$10}`;
    const _p$11 = _M0MPC13int3Int18to__string_2einner(full.verdict.total, 10);
    sb.val = `${sb.val}${_p$11}`;
    const _p$12 = ",\"satisfied\":";
    sb.val = `${sb.val}${_p$12}`;
    const _p$13 = _M0MPC13int3Int18to__string_2einner(full.verdict.satisfied, 10);
    sb.val = `${sb.val}${_p$13}`;
    const _p$14 = ",\"missing\":[";
    sb.val = `${sb.val}${_p$14}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < full.verdict.missing.len) {
        if (i > 0) {
          const _p$15 = ",";
          sb.val = `${sb.val}${_p$15}`;
        }
        const _bind$4 = full.verdict.missing;
        if (i < 0 || i >= _bind$4.len) {
          $panic();
        }
        const _p$15 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_bind$4.buf[i])}\"`;
        sb.val = `${sb.val}${_p$15}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$15 = "],\"mismatched\":[";
    sb.val = `${sb.val}${_p$15}`;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < full.verdict.mismatched.len) {
        if (i > 0) {
          const _p$16 = ",";
          sb.val = `${sb.val}${_p$16}`;
        }
        const _bind$4 = full.verdict.mismatched;
        if (i < 0 || i >= _bind$4.len) {
          $panic();
        }
        const m = _bind$4.buf[i];
        const _p$16 = "{\"path\":\"";
        sb.val = `${sb.val}${_p$16}`;
        const _p$17 = _M0FP411zhanshishan9liwenjson8examples3web6escape(m.path);
        sb.val = `${sb.val}${_p$17}`;
        const _p$18 = "\",\"expected\":\"";
        sb.val = `${sb.val}${_p$18}`;
        const _p$19 = _M0FP411zhanshishan9liwenjson8examples3web6escape(m.expected);
        sb.val = `${sb.val}${_p$19}`;
        const _p$20 = "\",\"got\":\"";
        sb.val = `${sb.val}${_p$20}`;
        const _p$21 = _M0FP411zhanshishan9liwenjson8examples3web6escape(m.got);
        sb.val = `${sb.val}${_p$21}`;
        const _p$22 = "\"}";
        sb.val = `${sb.val}${_p$22}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$16 = "]},\"events\":[";
    sb.val = `${sb.val}${_p$16}`;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < events.len) {
        if (i > 0) {
          const _p$17 = ",";
          sb.val = `${sb.val}${_p$17}`;
        }
        const _p$17 = "{\"permille\":";
        sb.val = `${sb.val}${_p$17}`;
        if (i < 0 || i >= events.len) {
          $panic();
        }
        const _p$18 = _M0MPC13int3Int18to__string_2einner(events.buf[i].permille, 10);
        sb.val = `${sb.val}${_p$18}`;
        const _p$19 = ",\"event\":";
        sb.val = `${sb.val}${_p$19}`;
        if (i < 0 || i >= events.len) {
          $panic();
        }
        const _p$20 = _M0MP211zhanshishan9liwenjson14ReadinessEvent8to__json(events.buf[i].event);
        sb.val = `${sb.val}${_p$20}`;
        const _p$21 = "}";
        sb.val = `${sb.val}${_p$21}`;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = "],\"fields\":[";
    sb.val = `${sb.val}${_p$17}`;
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < fields.len) {
        if (i > 0) {
          const _p$18 = ",";
          sb.val = `${sb.val}${_p$18}`;
        }
        const _p$18 = "{\"key\":\"";
        sb.val = `${sb.val}${_p$18}`;
        if (i < 0 || i >= fields.len) {
          $panic();
        }
        const _p$19 = _M0FP411zhanshishan9liwenjson8examples3web6escape(fields.buf[i].key);
        sb.val = `${sb.val}${_p$19}`;
        const _p$20 = "\",\"permille\":";
        sb.val = `${sb.val}${_p$20}`;
        if (i < 0 || i >= fields.len) {
          $panic();
        }
        const _p$21 = _M0MPC13int3Int18to__string_2einner(fields.buf[i].permille, 10);
        sb.val = `${sb.val}${_p$21}`;
        const _p$22 = "}";
        sb.val = `${sb.val}${_p$22}`;
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$18 = "]}";
    sb.val = `${sb.val}${_p$18}`;
    return sb.val;
  }
  return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err$2))}\"}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web12deltas__text(input, upto) {
  const n = input.length;
  const cap = upto < 0 ? 0 : upto > n ? n : upto;
  let _try_err;
  _L: {
    const _bind = _M0MP211zhanshishan9liwenjson13PartialParser3new(_M0MP211zhanshishan9liwenjson7Options8for__llm());
    let parser;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      parser = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson13PartialParser4feed(parser, _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input, 0, cap)));
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const _bind$3 = _M0MP211zhanshishan9liwenjson13PartialParser13drain__deltas(parser);
    let ds;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      ds = _ok._0;
    } else {
      const _err = _bind$3;
      _try_err = _err._0;
      break _L;
    }
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"consumed\":";
    sb.val = `${sb.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(cap, 10);
    sb.val = `${sb.val}${_p$2}`;
    const _p$3 = ",\"total\":";
    sb.val = `${sb.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(n, 10);
    sb.val = `${sb.val}${_p$4}`;
    const _p$5 = ",\"deltas\":[";
    sb.val = `${sb.val}${_p$5}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < ds.len) {
        if (i > 0) {
          const _p$6 = ",";
          sb.val = `${sb.val}${_p$6}`;
        }
        if (i < 0 || i >= ds.len) {
          $panic();
        }
        const d = ds.buf[i];
        const _p$6 = "{\"op\":\"";
        sb.val = `${sb.val}${_p$6}`;
        const _p$7 = _M0MP211zhanshishan9liwenjson7DeltaOp4name(d.op);
        sb.val = `${sb.val}${_p$7}`;
        const _p$8 = "\",\"pointer\":\"";
        sb.val = `${sb.val}${_p$8}`;
        const _p$9 = _M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson5Delta7pointer(d));
        sb.val = `${sb.val}${_p$9}`;
        const _p$10 = "\",\"at\":";
        sb.val = `${sb.val}${_p$10}`;
        const _p$11 = _M0MPC13int3Int18to__string_2einner(d.at, 10);
        sb.val = `${sb.val}${_p$11}`;
        const _p$12 = ",\"value\":";
        sb.val = `${sb.val}${_p$12}`;
        const _bind$4 = d.value;
        if (_bind$4 === undefined) {
          const _p$13 = "null";
          sb.val = `${sb.val}${_p$13}`;
        } else {
          const _Some = _bind$4;
          const _v = _Some;
          const _p$13 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MPC14json4Json17stringify_2einner(_v, false, 0, undefined))}\"`;
          sb.val = `${sb.val}${_p$13}`;
        }
        const _p$13 = ",\"text\":\"";
        sb.val = `${sb.val}${_p$13}`;
        const _p$14 = _M0FP411zhanshishan9liwenjson8examples3web6escape(d.text);
        sb.val = `${sb.val}${_p$14}`;
        const _p$15 = "\"}";
        sb.val = `${sb.val}${_p$15}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$6 = "]}";
    sb.val = `${sb.val}${_p$6}`;
    return sb.val;
  }
  return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
}
function _M0FP411zhanshishan9liwenjson8examples3web10path__text(snap) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < snap.open_path.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
      }
      const _bind = snap.open_path;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[i];
      if (_bind$2.$tag === 0) {
        const _Key = _bind$2;
        const _k = _Key._0;
        sb.val = `${sb.val}${_k}`;
      } else {
        const _Index = _bind$2;
        const _x = _Index._0;
        const _p = _M0MPC13int3Int18to__string_2einner(_x, 10);
        sb.val = `${sb.val}${_p}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP411zhanshishan9liwenjson8examples3web10live__text(input, upto, schema) {
  const n = input.length;
  const cap = upto < 0 ? 0 : upto > n ? n : upto;
  const prefix = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input, 0, cap));
  let declared;
  if (schema === "") {
    declared = undefined;
  } else {
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP211zhanshishan9liwenjson6Schema5parse(schema);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          declared = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
    }
  }
  let _try_err;
  _L: {
    const stream_opts = _M0MP211zhanshishan9liwenjson7Options8for__llm();
    const gate_opts = _M0MP211zhanshishan9liwenjson7Options10for__agent();
    const _bind = _M0MP211zhanshishan9liwenjson13PartialParser3new(stream_opts);
    let parser;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      parser = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0MP211zhanshishan9liwenjson13PartialParser4feed(parser, prefix);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const snap = _M0MP211zhanshishan9liwenjson13PartialParser8snapshot(parser);
    let keys;
    _L$2: {
      _L$3: {
        const _bind$3 = snap.value;
        if (_bind$3 === undefined) {
          break _L$3;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          if (_x.$tag === 6) {
            const _Object = _x;
            const _m = _Object._0;
            const out = new _M0TPB5ArrayGsE([], 0);
            const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_m);
            while (true) {
              const _bind$4 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
              if (_bind$4 === undefined) {
                break;
              } else {
                const _Some$2 = _bind$4;
                const _x$2 = _Some$2;
                const _k = _x$2._0;
                _M0MPC15array5Array4pushGRP211zhanshishan9liwenjson10RenderStepE(out, _k);
                continue;
              }
            }
            keys = out;
          } else {
            break _L$3;
          }
        }
        break _L$2;
      }
      keys = new _M0TPB5ArrayGsE([], 0);
    }
    const tracker = _M0MP211zhanshishan9liwenjson12FieldTracker3new(keys);
    const _bind$3 = _M0MP211zhanshishan9liwenjson13PartialParser13drain__deltas(parser);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      const _err = _bind$3;
      _try_err = _err._0;
      break _L;
    }
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$5) {
        const d = _bind$6[_];
        _M0MP211zhanshishan9liwenjson12FieldTracker4feed(tracker, d);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const plan = _M0FP211zhanshishan9liwenjson7analyze(prefix, gate_opts, undefined, undefined);
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"consumed\":";
    sb.val = `${sb.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(cap, 10);
    sb.val = `${sb.val}${_p$2}`;
    const _p$3 = ",\"total\":";
    sb.val = `${sb.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(n, 10);
    sb.val = `${sb.val}${_p$4}`;
    const _p$5 = ",\"completeness\":\"";
    sb.val = `${sb.val}${_p$5}`;
    const _bind$7 = snap.completeness;
    let _p$6;
    switch (_bind$7) {
      case 0: {
        _p$6 = "Empty";
        break;
      }
      case 1: {
        _p$6 = "Partial";
        break;
      }
      default: {
        _p$6 = "Complete";
      }
    }
    sb.val = `${sb.val}${_p$6}`;
    const _p$7 = "\",\"snapshot\":\"";
    sb.val = `${sb.val}${_p$7}`;
    const _bind$8 = snap.value;
    let _tmp$2;
    if (_bind$8 === undefined) {
      _tmp$2 = "";
    } else {
      const _Some = _bind$8;
      const _v = _Some;
      _tmp$2 = _M0MPC14json4Json17stringify_2einner(_v, false, 0, undefined);
    }
    const _p$8 = _M0FP411zhanshishan9liwenjson8examples3web6escape(_tmp$2);
    sb.val = `${sb.val}${_p$8}`;
    const _p$9 = "\",\"open_path\":\"";
    sb.val = `${sb.val}${_p$9}`;
    const _p$10 = _M0FP411zhanshishan9liwenjson8examples3web6escape(_M0FP411zhanshishan9liwenjson8examples3web10path__text(snap));
    sb.val = `${sb.val}${_p$10}`;
    const _p$11 = "\",\"members\":[";
    sb.val = `${sb.val}${_p$11}`;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < keys.len) {
        if (i > 0) {
          const _p$12 = ",";
          sb.val = `${sb.val}${_p$12}`;
        }
        const _p$12 = "{\"key\":\"";
        sb.val = `${sb.val}${_p$12}`;
        if (i < 0 || i >= keys.len) {
          $panic();
        }
        const _p$13 = _M0FP411zhanshishan9liwenjson8examples3web6escape(keys.buf[i]);
        sb.val = `${sb.val}${_p$13}`;
        const _p$14 = "\",\"ready\":";
        sb.val = `${sb.val}${_p$14}`;
        if (i < 0 || i >= keys.len) {
          $panic();
        }
        const _p$15 = _M0MP211zhanshishan9liwenjson12FieldTracker5ready(tracker, keys.buf[i]);
        const _p$16 = _p$15 ? "true" : "false";
        sb.val = `${sb.val}${_p$16}`;
        const _p$17 = "}";
        sb.val = `${sb.val}${_p$17}`;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$12 = "],\"ready\":";
    sb.val = `${sb.val}${_p$12}`;
    const _p$13 = _M0MPC13int3Int18to__string_2einner(_M0MP211zhanshishan9liwenjson12FieldTracker12ready__count(tracker), 10);
    sb.val = `${sb.val}${_p$13}`;
    const _p$14 = ",\"seen\":";
    sb.val = `${sb.val}${_p$14}`;
    const _p$15 = _M0MPC13int3Int18to__string_2einner(keys.len, 10);
    sb.val = `${sb.val}${_p$15}`;
    const _p$16 = ",\"plan\":";
    sb.val = `${sb.val}${_p$16}`;
    const _p$17 = _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(plan);
    sb.val = `${sb.val}${_p$17}`;
    if (declared === undefined) {
    } else {
      const _Some = declared;
      const _sk = _Some;
      const plan2 = _M0FP211zhanshishan9liwenjson7analyze(prefix, gate_opts, undefined, _sk);
      const _p$18 = ",\"schema\":";
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = _M0MP211zhanshishan9liwenjson10RepairPlan8to__json(plan2);
      sb.val = `${sb.val}${_p$19}`;
      let full;
      let _try_err$2;
      _L$3: {
        _L$4: {
          const _bind$9 = _M0FP211zhanshishan9liwenjson19semantic__readiness(input, _sk, _M0FP411zhanshishan9liwenjson8examples3web10live__textN6constrS5977, undefined);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            full = _ok._0;
          } else {
            const _err = _bind$9;
            _try_err$2 = _err._0;
            break _L$4;
          }
          break _L$3;
        }
        const _bind$9 = new _M0TP211zhanshishan9liwenjson13SchemaVerdict(0, 0, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP211zhanshishan9liwenjson14SchemaMismatchE([], 0), false);
        full = new _M0TP211zhanshishan9liwenjson17SemanticReadiness(-1, -1, -1, 1, _bind$9);
      }
      const _p$20 = ",\"syntax_ready\":";
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = _M0MPC13int3Int18to__string_2einner(full.syntax_permille, 10);
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = ",\"schema_ready\":";
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = _M0MPC13int3Int18to__string_2einner(full.schema_permille, 10);
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = ",\"settled_ready\":";
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = _M0MPC13int3Int18to__string_2einner(full.settled_permille, 10);
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = ",\"declared\":";
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = _M0MPC13int3Int18to__string_2einner(full.verdict.satisfied, 10);
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = ",\"declared_total\":";
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = _M0MPC13int3Int18to__string_2einner(full.verdict.total, 10);
      sb.val = `${sb.val}${_p$29}`;
      const reached = n === 0 || ((Math.imul(cap, 1000) | 0) / n | 0) >= full.settled_permille;
      const _p$30 = ",\"execution_ready\":";
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = reached && (full.verdict.ok && !snap.ambiguous);
      const _p$32 = _p$31 ? "true" : "false";
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = ",\"missing\":[";
      sb.val = `${sb.val}${_p$33}`;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < full.verdict.missing.len) {
          if (i > 0) {
            const _p$34 = ",";
            sb.val = `${sb.val}${_p$34}`;
          }
          const _bind$9 = full.verdict.missing;
          if (i < 0 || i >= _bind$9.len) {
            $panic();
          }
          const _p$34 = `\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_bind$9.buf[i])}\"`;
          sb.val = `${sb.val}${_p$34}`;
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$34 = "]";
      sb.val = `${sb.val}${_p$34}`;
    }
    const _p$18 = "}";
    sb.val = `${sb.val}${_p$18}`;
    return sb.val;
  }
  return `{\"error\":\"${_M0FP411zhanshishan9liwenjson8examples3web6escape(_M0MP211zhanshishan9liwenjson14LIWENJSONError10to__string(_try_err))}\"}`;
}
(() => {
  _M0FP411zhanshishan9liwenjson8examples3web13js__register1("repair", _M0FP411zhanshishan9liwenjson8examples3web12repair__text);
  _M0FP411zhanshishan9liwenjson8examples3web13js__register1("report", _M0FP411zhanshishan9liwenjson8examples3web12report__text);
  _M0FP411zhanshishan9liwenjson8examples3web13js__register2("snapshot", _M0FP411zhanshishan9liwenjson8examples3web14snapshot__text);
  _M0FP411zhanshishan9liwenjson8examples3web13js__register3("live", _M0FP411zhanshishan9liwenjson8examples3web10live__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register2s("repair_opts", _M0FP411zhanshishan9liwenjson8examples3web18repair__opts__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register3s("analyze", _M0FP411zhanshishan9liwenjson8examples3web13analyze__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register3s("analyze_json_schema", _M0FP411zhanshishan9liwenjson8examples3web27analyze__json__schema__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register3s("analyze_prose", _M0FP411zhanshishan9liwenjson8examples3web20analyze__prose__text);
  _M0FP411zhanshishan9liwenjson8examples3web13js__register2("analyze_depth", _M0FP411zhanshishan9liwenjson8examples3web20analyze__depth__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register3s("analyze_json_schema_prose", _M0FP411zhanshishan9liwenjson8examples3web34analyze__json__schema__prose__text);
  _M0FP411zhanshishan9liwenjson8examples3web14js__register2s("readiness", _M0FP411zhanshishan9liwenjson8examples3web15readiness__text);
  _M0FP411zhanshishan9liwenjson8examples3web13js__register2("deltas", _M0FP411zhanshishan9liwenjson8examples3web12deltas__text);
})();
