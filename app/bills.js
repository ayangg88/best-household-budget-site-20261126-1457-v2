export const billTotal=bills=>bills.reduce((n,b)=>n+Number(b.amount),0);
export function dueDate(bill,month){const [year,m]=month.split('-').map(Number);return new Date(year,m-1,Math.min(bill.day,new Date(year,m,0).getDate()),12);}
export function dueInfo(bill,month,now=new Date()){const due=dueDate(bill,month),today=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),days=Math.round((due-today)/86400000);return {due,days,label:days<0?`${Math.abs(days)}d ago`:days===0?'Today':`In ${days}d`};}
export function upcomingBills(bills,month,now=new Date(),window=7){return bills.map(b=>({...b,...dueInfo(b,month,now)})).filter(b=>b.days>=0&&b.days<=window).sort((a,b)=>a.days-b.days);}
export function nextBill(bills,month,now=new Date()){return bills.map(b=>({...b,...dueInfo(b,month,now)})).filter(b=>b.days>=0).sort((a,b)=>a.days-b.days)[0]||null;}
