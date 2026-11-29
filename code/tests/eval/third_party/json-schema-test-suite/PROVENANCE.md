# Provenance: official JSON Schema Test Suite subset

- Upstream: https://github.com/json-schema-org/JSON-Schema-Test-Suite
- Commit: `e2a68a15cd490750fd6b95e604e4054d7d978d1f`
- Dialect: draft 2020-12 (`compatibility=2020`)
- License: MIT, Copyright (c) 2012 Julian Berman; the unmodified upstream
  `LICENSE` is included beside this file.

`subset.json` contains 30 official schema/instance pairs copied from the fixed
upstream revision and 10 local pairs covering numeric bounds, Unicode
code-point length, the restricted anchored character-class `pattern` syntax,
and closed objects. Official cases retain their source file, SHA256, JSON
pointer, group/test description and compatibility value. `subsetSha256` binds
the metadata and all case content; it is checked on every run.

The upstream revision stores dialect-independent files directly under
`validation/tests/`, not under `validation/tests/draft2020-12/`. The generator
applies the compatibility rules from `validation/README.md` for dialect 2020
and refuses declarations outside LIWENJSON's supported schema subset. Running the committed
subset needs no network; CI additionally checks out that exact commit and runs `--upstream`
to verify the selected source bytes, not only the subset's self-hash.

Regenerate and verify against a fixed checkout:

```bash
python3 code/tests/eval/official_schema_suite.py \
  --upstream /path/to/JSON-Schema-Test-Suite --regenerate
python3 code/tests/eval/official_schema_suite.py \
  --upstream /path/to/JSON-Schema-Test-Suite
```

The local cases are explicitly marked `origin: local`; they are not presented as official-suite coverage.
