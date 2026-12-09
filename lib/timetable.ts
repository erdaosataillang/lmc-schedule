// 愛知学院大学・日進キャンパスの通常授業。公式ページを2026-12-09に確認。
export const timetableSource="https://www.agu.ac.jp/life/session/";
export const classPeriods=[{period:1,start:"09:30",end:"11:00"},{period:2,start:"11:10",end:"12:40"},{period:3,start:"13:30",end:"15:00"},{period:4,start:"15:10",end:"16:40"},{period:5,start:"16:50",end:"18:20"}];
export const classBufferMinutes=10;
export function shiftMinutes(time:string,delta:number){const [h,m]=time.split(":").map(Number);const n=h*60+m+delta;return `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`;}
export function afterClass(period:number){const p=classPeriods.find(p=>p.period===period);if(!p)throw new Error("無効な時限です。");return shiftMinutes(p.end,classBufferMinutes);}
export function beforeClass(period:number){const p=classPeriods.find(p=>p.period===period);if(!p)throw new Error("無効な時限です。");return shiftMinutes(p.start,-classBufferMinutes);}
export function boundaryMode(time:string,side:"start"|"end"){if(time===(side==="start"?"00:00":"24:00"))return "none";const p=classPeriods.find(p=>(side==="start"?afterClass(p.period):beforeClass(p.period))===time);return p?String(p.period):"manual";}
export function rangeDescription(slot:{start:string;end:string}){const a=boundaryMode(slot.start,"start"),b=boundaryMode(slot.end,"end");return `${a==="none"?"開始指定なし":a==="manual"?slot.start:a+"限後"}〜${b==="none"?"終了指定なし":b==="manual"?slot.end:b+"限前"}`;}
