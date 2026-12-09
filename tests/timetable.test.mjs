import test from 'node:test';import assert from 'node:assert/strict';import {afterClass,beforeClass,rangeDescription} from '../lib/timetable.ts';
test('日進の授業終了の10分後から参加可能にする',()=>{assert.deepEqual([1,2,3,4,5].map(afterClass),['11:10','12:50','15:10','16:50','18:30']);});
test('日進の授業開始の10分前まで参加可能にする',()=>{assert.deepEqual([1,2,3,4,5].map(beforeClass),['09:20','11:00','13:20','15:00','16:40']);});
test('授業基準・片側指定・時刻指定を表記できる',()=>{assert.equal(rangeDescription({start:afterClass(1),end:beforeClass(3)}),'1限後〜3限前');assert.equal(rangeDescription({start:'00:00',end:beforeClass(2)}),'開始指定なし〜2限前');assert.equal(rangeDescription({start:afterClass(5),end:'24:00'}),'5限後〜終了指定なし');assert.ok(afterClass(1)>beforeClass(2));assert.throws(()=>afterClass(6));});
