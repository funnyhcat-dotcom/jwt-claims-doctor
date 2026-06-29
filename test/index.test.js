import test from 'node:test';
import assert from 'node:assert/strict';
import { auditJwtClaims, formatReport } from '../src/index.js';
const now=1_800_000_000;
test('passes strong strict token',()=>{const r=auditJwtClaims({header:{alg:'RS256',typ:'JWT'},payload:{iss:'https://issuer',aud:'api',sub:'user1',exp:now+3600,iat:now-10,nbf:now-10,jti:'id1',tenant:'t1'}},{profile:'strict',failOnWarning:true,now}); assert.equal(r.ok,true); assert.equal(r.grade,'A')});
test('rejects alg none and missing required claims',()=>{const r=auditJwtClaims({header:{alg:'none'},payload:{exp:now+3600}},{now}); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/alg=none/); assert.match(r.errors.join('\n'),/Missing iss/); assert.match(r.errors.join('\n'),/Missing aud/); assert.match(r.errors.join('\n'),/Missing sub/) });
test('flags long lifetime and sensitive claims',()=>{const r=auditJwtClaims({header:{alg:'RS256'},payload:{iss:'i',aud:'a',sub:'s',exp:now+4_000_000,iat:now,password:'x',api_key:'sk_live_abcdefghi',jti:'j'}},{now}); assert.match(r.errors.join('\n'),/longer than 30 days/); assert.match(r.errors.join('\n'),/Sensitive-looking claim name/); assert.match(r.errors.join('\n'),/Sensitive-looking secret value/) });
test('formats reports',()=>{const r=auditJwtClaims({header:{alg:'RS256'},payload:{iss:'i',aud:'a',sub:'s',exp:now+1,iat:now,jti:'j'}},{now}); assert.doesNotThrow(()=>JSON.parse(formatReport(r,'json'))); assert.match(formatReport(r,'markdown'),/JWT Claims Doctor Report/) });
