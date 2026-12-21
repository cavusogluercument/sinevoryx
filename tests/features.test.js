import test from 'node:test';import assert from 'node:assert/strict';
import {plans,planOf,formatPrice,escapeHTML,draftStats} from '../public/features.js';
test('four unique demo plans and fallback',()=>{assert.equal(plans.length,4);assert.equal(new Set(plans.map(p=>p.id)).size,4);assert.equal(planOf('bad').id,'free');assert.equal(planOf('ultra').price,179.9)});
test('format price uses Turkish locale',()=>{assert.match(formatPrice(129.9),/129,90/)});
test('studio strings are escaped before DOM injection',()=>{assert.equal(escapeHTML('<img src=x onerror="x">&'), '&lt;img src=x onerror=&quot;x&quot;&gt;&amp;')});
test('draft metrics are accurate',()=>{assert.deepEqual(draftStats([{status:'draft'},{status:'review'}]),{total:2,draft:1,review:1})});
