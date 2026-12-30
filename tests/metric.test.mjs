import { test } from 'node:test';
import assert from 'node:assert/strict';
import { numbers } from '../component/view.mjs';
test('single or multiple counts: no fabricated values',()=>{
  assert.deepEqual(numbers([['A'],[1203]])[0],{label:'A',number:'1,203',unit:'',href:''});
  assert.deepEqual(numbers([['A','B','C'],[0,null,-1.25],['m','m','h']]).map(r=>r.number),['0','—','-1.25']);
});
test('reject invalid measurements and ignore off-site links',()=>{
  for(const n of [Infinity,'43x',false])assert.throws(()=>numbers([['A'],[n]]));
  assert.equal(numbers([['A'],[1],[''],['https://example.com/']])[0].href,'');
});
