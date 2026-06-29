# jwt-claims-doctor

[![CI](https://github.com/funnyhcat-dotcom/jwt-claims-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/funnyhcat-dotcom/jwt-claims-doctor/actions/workflows/ci.yml)
[![runtime](https://img.shields.io/badge/runtime-node%2018%2B-brightgreen)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

`jwt-claims-doctor` is a zero-dependency CLI that audits decoded JWT header and claims JSON for common security mistakes.

It checks for:

- dangerous `alg=none`
- missing `exp`, `iat`, `iss`, `aud`, `sub`, and `jti`
- expired tokens and future `iat`/`nbf`
- long token lifetimes over 24 hours or 30 days
- broad audiences and oversized payloads
- privileged roles without authentication-strength context
- sensitive claim names and secret-looking values in tokens

## Quick start

```bash
npx jwt-claims-doctor claims.json --profile strict --fail-on-warning
```

Input can be either:

```json
{ "header": { "alg": "RS256" }, "payload": { "iss": "https://issuer", "aud": "api", "sub": "user", "exp": 1800003600 } }
```

or a plain claims object.

## CLI

```text
jwt-claims-doctor <claims.json> [options]

Options:
  --profile <basic|strict>       Audit profile (default: basic)
  --format <text|json|markdown>  Output format (default: text)
  --now <unix-seconds>           Override current time for tests/reproducibility
  --fail-on-error                Exit non-zero when errors are found
  --fail-on-warning              Exit non-zero on warnings or errors
```

## Why people use it

JWTs fail in boring ways: no expiry, huge lifetime, missing audience, `alg=none`, secrets accidentally placed in claims, or privileged roles without MFA context. This tool gives a fast CI-friendly sanity check for decoded token samples and auth design reviews.

## Exit codes

- `0`: audit completed and passed selected failure mode
- `1`: audit completed but failed `--fail-on-error` or `--fail-on-warning`
- `2`: invalid CLI usage or unreadable/invalid JSON
