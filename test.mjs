import test from 'node:test';
import assert from 'node:assert/strict';
import {latinDigits,iraqiMobile,parseDinars} from './index.mjs';

test('Non-digits survive conversion',()=>assert.equal(latinDigits('س ۱٢3'), 'س 123'));
for(const value of ['٠٧٧٠ ٠٠٠ ٠٠٠٠','۰۷۷۰۰۰۰۰۰۰۰','00964-770-000-0000','+964 770 000 0000','9647700000000','\u200f07700000000']){
  test('Local and international forms '+value,()=>assert.deepEqual(iraqiMobile(value),{international:'+9647700000000',local:'07700000000'}));
}
test('Refuse broken phone values',()=>{
 for (const x of [null,7,'','07','077000000001','+96407700000000','+12025550123','07700000000ext2']) assert.equal(iraqiMobile(x),null);
});
test('Amounts accept consistent groups',()=>{
 for (const x of ['١٬٢٥٠٬٠٠٠','1,250,000','۱۲۵۰۰۰۰','1 250 000']) assert.equal(parseDinars(x),1250000);
 assert.equal(parseDinars('٠'),0);
});
test('Reject ambiguous or unsafe amounts',()=>{
 for(const x of ['1,12','1 250,000','١٢٫٥','-1','9007199254740992','',undefined,'1e6']) assert.equal(parseDinars(x),null);
});
