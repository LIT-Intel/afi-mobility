import {products, type DemoOrder} from "./data";
import type {DemoState} from "./store";
export const demoAccount="Freedom Mobility of Texas";
export const prices:Record<string,number>={"AFI-S4-STD":5200,"AFI-S3-STD":4800,"AFI-S3-WIDE":5600,"AFI-C4-STD":3500,"AFI-C3-STD":3200,"AFI-SE-STD":4100,"AFI-SOLAR":5900};
export const accessories=[{sku:"DEMO-CANOPY",name:"Weather canopy",price:450,models:["s4","s3"]},{sku:"DEMO-STORAGE",name:"Rear storage kit",price:225,models:["s4","s3","c4","c3"]},{sku:"DEMO-SEAT",name:"Seating upgrade",price:375,models:["s4","s3","s3-wide"]},{sku:"DEMO-BATTERY",name:"Spare battery kit",price:650,models:["c4","c3","se"]}];
export type CartLine={sku:string;quantity:number;extras:string[]};
export type Method="terms"|"card"|"ach";
export type CommerceOrder={id:string;lines:CartLine[];method:Method;total:number;addon:number;created:string};
export const available=(state:DemoState,sku:string)=>{const i=state.inventory.find(x=>x.sku===sku);return i?Math.max(0,i.onHand-i.allocated-i.damaged):0;};
export function quote(lines:CartLine[]){let total=0,addon=0;for(const line of lines){const p=products.find(x=>x.sku===line.sku);if(!p||!Number.isInteger(line.quantity)||line.quantity<1)throw Error("Invalid product or quantity");const extras=[...new Set(line.extras)];for(const sku of extras){const a=accessories.find(x=>x.sku===sku&&x.models.includes(p.id));if(!a)throw Error("Incompatible accessory");addon+=a.price*line.quantity;}total+=prices[line.sku]*line.quantity;}return {total:total+addon,addon};}
export function remainingCredit(state:DemoState){const newBalance=(state.commerceOrders||[]).filter(x=>x.method==="terms").reduce((n,x)=>n+x.total,0);return Math.max(0,100000-42840-newBalance);}
export function placeDemoOrder(state:DemoState,lines:CartLine[],method:Method,id:string,created:string):DemoState{
 if(!lines.length||!["terms","card","ach"].includes(method))throw Error("Invalid checkout");
 const {total,addon}=quote(lines);const counts:Record<string,number>={};for(const l of lines)counts[l.sku]=(counts[l.sku]||0)+l.quantity;
 for(const [sku,n] of Object.entries(counts))if(n>available(state,sku))throw Error("Insufficient available stock: "+sku);
 if(method==="terms"&&total>remainingCredit(state))throw Error("Insufficient available credit");
 const order:DemoOrder={id,dealer:demoAccount,date:created,status:"ALLOCATED",units:Object.values(counts).reduce((a,b)=>a+b,0),value:total,payment:method==="terms"?"TERMS":"PAID",shipDate:"To be confirmed"};
 return {...state,orders:[order,...state.orders],inventory:state.inventory.map(i=>({...i,allocated:i.allocated+(counts[i.sku]||0)})),commerceOrders:[{id,lines,method,total,addon,created},...(state.commerceOrders||[])],activities:[{id,message:"Distributor portal order created",detail:id+" · simulated "+method,time:"Just now",tone:"green"},...state.activities]};
}
