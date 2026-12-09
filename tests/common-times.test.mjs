import test from 'node:test';import assert from 'node:assert/strict';import {commonTimes} from '../lib/common-times.mjs';
const date='2099-01-01',poll={mode:'availability',dateFrom:date,dateTo:date,slots:[]};const a=(start,end)=>({availability:[{date,start,end}]});
test('10〜15時と9〜13時の共通候補は10〜13時',()=>assert.deepEqual(commonTimes(poll,[a('10:00','15:00'),a('09:00','13:00')]),[{date,start:'10:00',end:'13:00'}]));
test('未回答者なしの推測や不参加日の候補を作らない',()=>{assert.deepEqual(commonTimes(poll,[]),[]);assert.deepEqual(commonTimes(poll,[a('10:00','11:00'),{dayChoices:{[date]:'no'}}]),[]);assert.deepEqual(commonTimes(poll,[a('10:00','11:00'),a('11:00','12:00')]),[]);});
test('授業時刻は内側に丸め、分割した時間をまたいで候補を作らない',()=>{const intervals={availability:[{date,start:'10:10',end:'12:40'},{date,start:'15:00',end:'18:20'}]};assert.deepEqual(commonTimes(poll,[intervals,{dayChoices:{[date]:'yes'}}]),[{date,start:'10:30',end:'12:30'},{date,start:'15:00',end:'18:00'}]);});
