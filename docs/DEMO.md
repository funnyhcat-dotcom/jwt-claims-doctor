# Demo

```bash
node bin/jwt-claims-doctor.js examples/good.json --profile strict
```

Expected result: grade A.

```bash
node bin/jwt-claims-doctor.js examples/bad.json --format markdown
```

Expected result: findings for `alg=none`, missing issuer/audience/subject, long lifetime, and sensitive claims.
