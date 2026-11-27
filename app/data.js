export const STORE_KEY = 'hearthledger.household.v2';
export const categories = ['Groceries','Rent and Utilities','Transport','Dining Out','Entertainment','Health','Education','Savings','Gifts & Giving','Personal Care','Pets','Subscriptions'];
export const budgetsSeed = {'Groceries':850,'Rent and Utilities':1750,'Transport':440,'Dining Out':320,'Entertainment':200,'Health':200,'Education':250,'Savings':600,'Gifts & Giving':130,'Personal Care':150,'Pets':100,'Subscriptions':100};
const tx=(id,date,description,category,amount,type='expense')=>({id,date,description,category,amount,type});
const salary=(m)=>[
  tx(`pay-a-${m}`,`${m}-01`,'Avery · Northline Design','Income',4200,'income'),
  tx(`pay-j-${m}`,`${m}-15`,'Jordan · Cedar School','Income',2900,'income')
];
const history = {
 '2026-06': [['Rent & utilities','Rent and Utilities',1705],['Market run','Groceries',602],['Fuel & transit','Transport',372],['Restaurants','Dining Out',214],['Family outings','Entertainment',138],['School & health','Education',214],['Savings transfer','Savings',480]],
 '2026-07': [['Rent & utilities','Rent and Utilities',1718],['Market run','Groceries',748],['Fuel & transit','Transport',419],['Restaurants','Dining Out',326],['Family outings','Entertainment',191],['Health visits','Health',104],['Savings transfer','Savings',510]],
 '2026-08': [['Rent & utilities','Rent and Utilities',1710],['Market run','Groceries',680],['Fuel & transit','Transport',341],['Restaurants','Dining Out',278],['Family outings','Entertainment',166],['School supplies','Education',273],['Savings transfer','Savings',560]],
 '2026-09': [['Rent & utilities','Rent and Utilities',1717],['Market run','Groceries',721],['Fuel & transit','Transport',390],['Restaurants','Dining Out',301],['Family outings','Entertainment',204],['Health visits','Health',188],['Savings transfer','Savings',525]],
 '2026-10': [['Rent & utilities','Rent and Utilities',1711],['Market run','Groceries',735],['Fuel & transit','Transport',458],['Restaurants','Dining Out',285],['Family outings','Entertainment',177],['School & health','Education',228],['Savings transfer','Savings',590]]
};
const historical=Object.entries(history).flatMap(([month,rows])=>{
  const m=month+'-';
  const days=['03','07','10','13','17','21','26'];
  return [...salary(month),...rows.map(([desc,cat,amount],i)=>tx(`hist-${month}-${i}`,`${m}${days[i]}`,desc,cat,amount))];
});
const november=[
 tx('n-01','2026-11-01','Avery · Northline Design','Income',4200,'income'),
 tx('n-02','2026-11-01','Cedar Grove rent','Rent and Utilities',1520),
 tx('n-03','2026-11-02','BrightGrid electricity','Rent and Utilities',139),
 tx('n-04','2026-11-03','City water','Rent and Utilities',51),
 tx('n-05','2026-11-04','Maple Street Market','Groceries',125),
 tx('n-06','2026-11-05','Metro pass reload','Transport',91),
 tx('n-07','2026-11-06','Pine & Pepper dinner','Dining Out',54),
 tx('n-08','2026-11-07','FreshMart weekly shop','Groceries',104),
 tx('n-09','2026-11-08','Family museum tickets','Entertainment',94),
 tx('n-10','2026-11-09','Oak pharmacy','Health',46),
 tx('n-11','2026-11-10','Jordan · Cedar School','Income',2900,'income'),
 tx('n-12','2026-11-10','Harvest Foods','Groceries',89),
 tx('n-13','2026-11-11','Fuel at Union Station','Transport',145),
 tx('n-14','2026-11-12','Classroom field trip','Education',145),
 tx('n-15','2026-11-13','Nori House lunch','Dining Out',62),
 tx('n-16','2026-11-14','Westside Market','Groceries',142),
 tx('n-17','2026-11-15','Car insurance','Transport',124),
 tx('n-18','2026-11-16','StreamBox family plan','Subscriptions',19),
 tx('n-19','2026-11-17','Lakeside vet visit','Pets',68),
 tx('n-20','2026-11-18','Corner produce shop','Groceries',96),
 tx('n-21','2026-11-19','Dinner at Juniper Table','Dining Out',89),
 tx('n-22','2026-11-20','Emergency fund transfer','Savings',350),
 tx('n-23','2026-11-20','Craft store supplies','Education',70),
 tx('n-24','2026-11-21','Neighborhood fuel','Transport',154),
 tx('n-25','2026-11-22','Cedar Cinema','Entertainment',58),
 tx('n-26','2026-11-22','Green Basket','Groceries',138),
 tx('n-27','2026-11-23','Winter coat drive','Gifts & Giving',95),
 tx('n-28','2026-11-23','Haircuts · family','Personal Care',63),
 tx('n-29','2026-11-24','Hilltop grocery co-op','Groceries',116),
 tx('n-30','2026-11-24','Internet & mobile','Subscriptions',34),
 tx('n-31','2026-11-25','Savings · family holiday','Savings',200),
 tx('n-32','2026-11-25','Family café breakfast','Dining Out',71),
 tx('n-33','2026-11-26','Linden Market top-up','Groceries',138),
 tx('n-34','2026-11-26','Subscription · learning','Subscriptions',14),
 tx('n-35','2026-11-27','Family care essentials','Personal Care',47)
];
export const billsSeed=[
 {id:'bill-rent',name:'Cedar Grove rent',category:'Rent and Utilities',amount:1520,day:1,paid:true},
 {id:'bill-power',name:'BrightGrid electricity',category:'Rent and Utilities',amount:139,day:3,paid:true},
 {id:'bill-water',name:'City water',category:'Rent and Utilities',amount:51,day:3,paid:true},
 {id:'bill-net',name:'Home internet',category:'Subscriptions',amount:64,day:12,paid:true},
 {id:'bill-phone',name:'Family mobile plan',category:'Subscriptions',amount:86,day:16,paid:false},
 {id:'bill-cover',name:'Crossover auto cover',category:'Transport',amount:124,day:18,paid:false},
 {id:'bill-stream',name:'StreamBox family',category:'Subscriptions',amount:19,day:22,paid:false},
 {id:'bill-gym',name:'Neighborhood fitness',category:'Health',amount:48,day:28,paid:false}
];
export const goalsSeed=[
 {id:'emergency',name:'Emergency cushion',icon:'◈',description:'A steady safety net for the unexpected.',target:12000,saved:7350},
 {id:'holiday',name:'Family holiday',icon:'✦',description:'A week together by the coast.',target:6500,saved:2875},
 {id:'car',name:'Next car down payment',icon:'⌁',description:'Putting a little aside each month.',target:18000,saved:9200}
];
export function seedData(){return {month:'2026-11',transactions:[...historical,...november],budgets:{...budgetsSeed},bills:billsSeed.map(x=>({...x})),goals:goalsSeed.map(x=>({...x}))};}
export function loadData(){
 try{const raw=localStorage.getItem(STORE_KEY);if(raw){const value=JSON.parse(raw);if(value&&Array.isArray(value.transactions)&&Array.isArray(value.bills)&&Array.isArray(value.goals))return value;}}catch{}
 const fresh=seedData();saveData(fresh);return fresh;
}
export function saveData(data){localStorage.setItem(STORE_KEY,JSON.stringify(data));}
