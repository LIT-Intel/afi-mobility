"use client";

import { useEffect, useMemo, useState } from "react";
import { revenueTrend, shipments } from "../demo/data";
import { useDemoStore } from "../demo/store";
import styles from "./intel.module.css";
import Portfolio from "./Portfolio";

const modules = ["Command Center", "Orders", "Inventory", "Purchasing", "Vendors", "Dealers", "Shipping", "Accounting", "Intelligence", "Products", "Credit Risk"] as const;
type Module = (typeof modules)[number];
const personas = ["Executive", "Operations", "Purchasing", "Warehouse", "Accounting", "Vendor"];

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
const label = (value: string) => value.replaceAll("_", " ");

export default function IntelDemo() {
  const [active, setActive] = useState<Module>("Command Center");
  const [persona, setPersona] = useState("Executive");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState("");
  const [selectedPO, setSelectedPO] = useState("");
  const [selectedVendor, setSelectedVendor] = useState("");
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [utility, setUtility] = useState<"notifications" | "create" | null>(null);
  const { state, ready, reset, approveApplication, requestApplicationInfo, advanceOrder, adjustInventory, createPO, advancePO } = useDemoStore();

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("module") as Module | null;
    if (requested && modules.includes(requested)) setActive(requested);
  }, []);

  const kpis = useMemo(() => {
    const openOrders = state.orders.filter(item => !["DELIVERED"].includes(item.status));
    const available = state.inventory.reduce((sum, item) => sum + Math.max(0, item.onHand - item.allocated - item.damaged), 0);
    return [
      { name: "Revenue MTD", value: money(state.orders.reduce((sum,item) => sum + item.value, 0)), delta: "+12.8%", tone: "blue" },
      { name: "Open orders", value: String(openOrders.length), delta: "8 need action", tone: "navy" },
      { name: "Available units", value: String(available), delta: `Across ${state.inventory.length} SKUs`, tone: "green" },
      { name: "Inventory value", value: "$2.84M", delta: "+4.2% vs plan", tone: "navy" },
      { name: "Open POs", value: String(state.purchaseOrders.filter(p=>p.status!=="RECEIVED").length), delta: "$306K committed", tone: "amber" },
      { name: "In transit", value: "4", delta: "2 inbound / 2 outbound", tone: "blue" },
    ];
  }, [state]);

  function notify(message: string) { setToast(message); window.setTimeout(() => setToast(""), 2200); }
  function navigate(module: Module) { setActive(module); setMobileNav(false); window.history.replaceState(null, "", `/intel?module=${encodeURIComponent(module)}`); }
  function exportModule() {
    const rows = active === "Orders" ? state.orders : active === "Inventory" ? state.inventory : active === "Purchasing" ? state.purchaseOrders : active === "Dealers" ? state.applications : active === "Vendors" ? state.vendors : state.activities;
    const headers = Object.keys(rows[0] || {});
    const csv = [headers.join(","), ...rows.map(row => headers.map(header => JSON.stringify(String((row as unknown as Record<string, unknown>)[header] ?? ""))).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `afi-${active.toLowerCase().replaceAll(" ", "-")}-demo.csv`; anchor.click(); URL.revokeObjectURL(url);
    notify(`${active} CSV exported`);
  }

  return <main className={styles.portal}>
    <aside className={`${styles.sidebar} ${mobileNav ? styles.open : ""}`}>
      <header><span>AFI</span><div><b>AFI INTEL</b><small>OPERATIONS PLATFORM</small></div><button onClick={() => setMobileNav(false)}>×</button></header>
      <nav>{modules.map((item,index) => <button className={active === item ? styles.active : ""} onClick={() => navigate(item)} key={item}><span>{["⌂","▤","▦","⇄","◇","◎","↗","$","✦","▧","$"][index]}</span>{item}{item === "Dealers" && state.applications.filter(app => app.status === "NEW").length > 0 && <i>{state.applications.filter(app => app.status === "NEW").length}</i>}</button>)}</nav>
      <div className={styles.sideFooter}><a href="/mobility">View public website ↗</a><a href="/">Project Freedom proposal</a><span>DEMO MODE · SYNTHETIC DATA</span></div>
    </aside>

    <section className={styles.workspace}>
      <header className={styles.topbar}><button className={styles.mobileMenu} onClick={() => setMobileNav(true)}>Menu</button><div className={styles.breadcrumb}><span>AFI INTEL</span><b>/</b><strong>{active}</strong></div><label className={styles.globalSearch}><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search orders, POs, SKUs, dealers..."/><kbd>⌘ K</kbd></label><div className={styles.topActions}><button className={styles.notice} onClick={() => setUtility("notifications")} aria-label="Open notifications">3</button><label>Viewing as<select value={persona} onChange={event => setPersona(event.target.value)}>{personas.map(item => <option key={item}>{item}</option>)}</select></label><span className={styles.avatar}>{persona.slice(0,2).toUpperCase()}</span></div></header>
      <div className={styles.demoBanner}><span>DEMO</span><p>Phase 0 presentation environment · All records are synthetic</p><b>{persona !== "Executive" ? `Viewing as ${persona}` : "Executive overview"}</b><button onClick={() => { reset(); notify("Demo data reset"); }}>Reset demo</button></div>
      <section className={styles.content}>
        <PageHeader module={active} onExport={exportModule} onCreate={() => setUtility("create")}/>
        {!ready ? <div className={styles.loading}>Preparing coherent demo data...</div> : <>
          {active === "Command Center" && <><CommandCenter state={state} kpis={kpis} navigate={navigate}/><Portfolio state={state} view="summary" search={search} persona={persona} navigate={navigate}/></>} 
          {active === "Orders" && <Orders state={state} search={search} selected={selectedOrder} setSelected={setSelectedOrder} advance={(id) => { advanceOrder(id); notify(`${id} advanced`); }}/>} 
          {active === "Inventory" && <Inventory state={state} search={search} adjust={(sku,delta) => { adjustInventory(sku,delta); notify(`${sku} adjustment recorded`); }} createPO={(sku) => { createPO(sku); notify(`Draft PO created for ${sku}`); }}/>} 
          {active === "Purchasing" && <Purchasing state={state} persona={persona} selected={selectedPO} setSelected={setSelectedPO} advance={(id) => { advancePO(id); notify(`${id} workflow updated`); }}/>} 
          {active === "Vendors" && <Vendors state={state} selected={selectedVendor} setSelected={setSelectedVendor}/>} 
          {active === "Dealers" && <Dealers state={state} requestInfo={(id) => { requestApplicationInfo(id); notify(`${id} moved to review`); }} approve={(id) => { approveApplication(id); notify(`${id} approved and dealer created`); }}/>} 
          {active === "Products" && <Portfolio state={state} view="products" search={search} persona={persona} navigate={navigate}/>}
          {active === "Credit Risk" && <Portfolio state={state} view="credit" search={search} persona={persona} navigate={navigate}/>}
          {active === "Shipping" && <Shipping/>}
          {active === "Accounting" && <><Accounting orders={state.orders}/><Portfolio state={state} view="summary" search={search} persona={persona} navigate={navigate}/></>} 
          {active === "Intelligence" && <Intelligence state={state} navigate={navigate}/>} 
        </>}
      </section>
    </section>
    {utility && <div className={styles.portalOverlay} onMouseDown={event => { if (event.target === event.currentTarget) setUtility(null); }}><section role="dialog" aria-modal="true" aria-labelledby="utility-title" className={styles.utilityPanel}><header><div><span>{utility === "notifications" ? "ACTION CENTER" : "WORKFLOW LAUNCHER"}</span><h2 id="utility-title">{utility === "notifications" ? "Three items need attention." : `Create in ${active}`}</h2></div><button onClick={() => setUtility(null)} aria-label="Close">×</button></header>{utility === "notifications" ? <div className={styles.utilityList}><button onClick={() => {setUtility(null);navigate("Inventory");}}><b>Low-stock exceptions</b><span>Two C-series SKUs are below safety stock.</span><i>Review inventory →</i></button><button onClick={() => {setUtility(null);navigate("Purchasing");}}><b>Vendor commitment due</b><span>PO-2085 is awaiting confirmation.</span><i>Open purchasing →</i></button><button onClick={() => {setUtility(null);navigate("Dealers");}}><b>Dealer application ready</b><span>A new regional application is ready for review.</span><i>Open pipeline →</i></button></div> : <div className={styles.utilityList}><p>Phase 0 uses guided creation workflows so every new record remains coherent across the presentation.</p><button onClick={() => {setUtility(null);navigate("Inventory");}}><b>Create replenishment PO</b><span>Select a low-stock SKU and launch a pre-filled purchase order.</span><i>Open inventory →</i></button><button onClick={() => {setUtility(null);navigate("Dealers");}}><b>Review or approve a dealer</b><span>Move an application from new to review or approved.</span><i>Open dealers →</i></button><button onClick={() => {setUtility(null);navigate("Orders");}}><b>Advance a dealer order</b><span>Open an order and move it through fulfillment.</span><i>Open orders →</i></button></div>}</section></div>}
    {toast && <div className={styles.toast}><span>✓</span>{toast}</div>}
  </main>;
}

function PageHeader({module,onExport,onCreate}:{module:Module;onExport:()=>void;onCreate:()=>void}) {
  const copy: Record<Module,string> = {"Command Center":"Live operational picture across sales, supply and fulfillment.",Orders:"Dealer demand, allocation and fulfillment in one workflow.",Inventory:"Auditable availability across warehouse inventory states.",Purchasing:"Plan replenishment and coordinate every vendor commitment.",Vendors:"Supplier performance, capacity and commercial relationships.",Dealers:"Build and manage the authorized AFI Mobility network.",Shipping:"Inbound and outbound movement with milestone visibility.",Accounting:"Commercial transactions and simulated integration health.",Intelligence:"Deterministic signals that focus the team on what matters next.","Products":"Visual product catalog and inventory availability.","Credit Risk":"Distributor commercial credit and exposure management."};
  return <header className={styles.pageHeader}><div><span>AFI OPERATIONS</span><h1>{module}</h1><p>{copy[module]}</p></div><div><button onClick={onExport}>Export</button><button className={styles.blueButton} onClick={onCreate}>+ Create</button></div></header>;
}

function CommandCenter({state,kpis,navigate}:{state:ReturnType<typeof useDemoStore>["state"];kpis:{name:string;value:string;delta:string;tone:string}[];navigate:(m:Module)=>void}) {
  const low = state.inventory.filter(item => item.onHand - item.allocated < item.safety);
  const [chartMode,setChartMode]=useState<"12M"|"QTR">("12M");
  const displayedTrend=chartMode==="QTR"?revenueTrend.slice(-3):revenueTrend;
  return <div className={styles.dashboard}>
    <div className={styles.kpiGrid}>{kpis.map(item => <article key={item.name}><header><span>{item.name}</span><i className={styles[item.tone]}/></header><strong>{item.value}</strong><small>{item.delta}</small></article>)}</div>
    <div className={styles.commandGrid}>
      <section className={styles.revenueCard}><header><div><span>REVENUE PERFORMANCE</span><h2>$2.38M</h2><small>{chartMode==="12M"?"Trailing 12 months · +18.6%":"Current quarter · +7.4%"}</small></div><div><button className={chartMode==="12M"?styles.active:""} onClick={()=>setChartMode("12M")}>12M</button><button className={chartMode==="QTR"?styles.active:""} onClick={()=>setChartMode("QTR")}>QTR</button></div></header><div className={styles.chart}>{displayedTrend.map((value,index) => <i key={index} style={{height:`${(value/2.5)*100}%`}}><b>{index === displayedTrend.length-1 ? "$2.38M" : ""}</b></i>)}</div><footer><span>{chartMode==="12M"?"Aug 2025":"Jun 2026"}</span><span>Aug 2026</span></footer></section>
      <section className={styles.actionCard}><header><div><span>ACTION CENTER</span><h2>{low.length + 3} priorities</h2></div><button onClick={() => navigate("Intelligence")}>View all →</button></header><div className={styles.actionList}>{low.slice(0,2).map(item => <button key={item.sku} onClick={() => navigate("Inventory")}><span className={styles.redDot}/><div><b>{item.model} below safety stock</b><small>{item.onHand-item.allocated} available · {item.safety} safety level</small></div><i>→</i></button>)}<button onClick={() => navigate("Purchasing")}><span className={styles.amberDot}/><div><b>PO-2085 awaiting vendor confirmation</b><small>Atlas Seating Systems · 60 units</small></div><i>→</i></button><button onClick={() => navigate("Dealers")}><span className={styles.blueDot}/><div><b>New dealer application</b><small>{state.applications[0]?.company}</small></div><i>→</i></button></div></section>
    </div>
    <div className={styles.lowerGrid}><section className={styles.activityCard}><header><span>RECENT ACTIVITY</span><button onClick={()=>navigate("Intelligence")}>All activity →</button></header>{state.activities.slice(0,5).map(item => <article key={item.id}><i className={styles[`${item.tone}Dot`]}/><div><b>{item.message}</b><small>{item.detail}</small></div><time>{item.time}</time></article>)}</section><section className={styles.inventoryMix}><header><span>INVENTORY POSITION</span><b>156 units on hand</b></header><div className={styles.donut}><div><strong>108</strong><span>available</span></div></div><ul><li><i className={styles.blueDot}/>Available <b>108</b></li><li><i className={styles.amberDot}/>Allocated <b>70</b></li><li><i className={styles.greenDot}/>Incoming <b>130</b></li><li><i className={styles.redDot}/>Exception <b>2</b></li></ul></section></div>
  </div>;
}

function Orders({state,search,selected,setSelected,advance}:{state:ReturnType<typeof useDemoStore>["state"];search:string;selected:string;setSelected:(s:string)=>void;advance:(s:string)=>void}) {
  const [filter,setFilter]=useState("All");
  const rows = state.orders.filter(item => `${item.id} ${item.dealer} ${item.status}`.toLowerCase().includes(search.toLowerCase())).filter(item=>filter==="All"||(filter==="Open"&&item.status!=="DELIVERED")||(filter==="Ready to ship"&&item.status==="READY_TO_SHIP")||(filter==="Backordered"&&item.status==="BACKORDERED"));
  const order = state.orders.find(item => item.id === selected);
  return <div className={styles.moduleLayout}><section className={styles.tableCard}><div className={styles.tableTools}><div>{["All","Open","Ready to ship","Backordered"].map(item=><button className={filter===item?styles.active:""} onClick={()=>setFilter(item)} key={item}>{item}</button>)}</div><span>{rows.length} of 156 orders</span></div><div className={styles.dataTable}><div className={styles.tableHead}><span>Order</span><span>Dealer</span><span>Status</span><span>Units</span><span>Value</span><span>Expected</span></div>{rows.map(item => <button className={selected===item.id?styles.selectedRow:""} onClick={()=>setSelected(item.id)} key={item.id}><b>{item.id}<small>{item.date}</small></b><span>{item.dealer}</span><Status value={item.status}/><span>{item.units}</span><span>{money(item.value)}</span><span>{item.shipDate}<i>→</i></span></button>)}</div></section>{order && <aside className={styles.detailPanel}><header><div><span>DEALER ORDER</span><h2>{order.id}</h2></div><button onClick={()=>setSelected("")}>×</button></header><Status value={order.status}/><dl><dt>Dealer</dt><dd>{order.dealer}</dd><dt>Units</dt><dd>{order.units}</dd><dt>Order value</dt><dd>{money(order.value)}</dd><dt>Payment</dt><dd>{order.payment}</dd><dt>Expected ship</dt><dd>{order.shipDate}</dd></dl><div className={styles.lineItems}><h3>Order lines</h3><article><span>Afiscooter C4</span><b>4 units</b></article><article><span>Afiscooter S4</span><b>2 units</b></article></div><div className={styles.timeline}><i className={styles.complete}/><i className={styles.complete}/><i/><i/><span>Received</span><span>Allocated</span><span>Ready</span><span>Shipped</span></div><button className={styles.blueButton} onClick={()=>advance(order.id)}>Advance workflow →</button></aside>}</div>;
}

function Inventory({state,search,adjust,createPO}:{state:ReturnType<typeof useDemoStore>["state"];search:string;adjust:(s:string,n:number)=>void;createPO:(s:string)=>void}) {
  const rows=state.inventory.filter(item=>`${item.sku} ${item.model}`.toLowerCase().includes(search.toLowerCase()));
  return <div className={styles.inventoryPage}><div className={styles.inventorySummary}>{[{l:'On hand',v:state.inventory.reduce((s,i)=>s+i.onHand,0)},{l:'Available',v:state.inventory.reduce((s,i)=>s+Math.max(0,i.onHand-i.allocated-i.damaged),0)},{l:'Allocated',v:state.inventory.reduce((s,i)=>s+i.allocated,0)},{l:'Incoming',v:state.inventory.reduce((s,i)=>s+i.incoming,0)}].map(item=><article key={item.l}><span>{item.l}</span><b>{item.v}</b><small>units</small></article>)}</div><section className={styles.tableCard}><div className={styles.inventoryTable}><div className={styles.tableHead}><span>Product / SKU</span><span>On hand</span><span>Allocated</span><span>Available</span><span>Incoming</span><span>Safety</span><span>Action</span></div>{rows.map(item=>{const available=Math.max(0,item.onHand-item.allocated-item.damaged);const low=available<item.safety;return <article key={item.sku}><b>{item.model}<small>{item.sku} · {item.location}</small></b><span>{item.onHand}</span><span>{item.allocated}</span><strong className={low?styles.low:""}>{available}{low&&<small>LOW</small>}</strong><span>{item.incoming}</span><span>{item.safety}</span><div><button onClick={()=>adjust(item.sku,-1)}>−</button><button onClick={()=>adjust(item.sku,1)}>+</button><button onClick={()=>createPO(item.sku)}>Create PO</button></div></article>})}</div></section></div>;
}

function Purchasing({state,persona,selected,setSelected,advance}:{state:ReturnType<typeof useDemoStore>["state"];persona:string;selected:string;setSelected:(s:string)=>void;advance:(s:string)=>void}) {
  const vendorMode=persona==="Vendor";const rows=vendorMode?state.purchaseOrders.filter(item=>item.vendor==="Affikim Manufacturing"):state.purchaseOrders;const po=rows.find(item=>item.id===selected);
  return <div className={styles.moduleLayout}><section className={styles.tableCard}>{vendorMode&&<div className={styles.vendorBanner}><b>VENDOR PORTAL</b><span>Affikim Manufacturing · Assigned purchase orders only</span></div>}<div className={styles.dataTable}><div className={styles.poHead}><span>Purchase order</span><span>Vendor</span><span>Status</span><span>Units</span><span>Value</span><span>Expected</span></div>{rows.map(item=><button className={selected===item.id?styles.selectedRow:""} key={item.id} onClick={()=>setSelected(item.id)}><b>{item.id}<small>Created Aug 02</small></b><span>{item.vendor}</span><Status value={item.status}/><span>{item.units}</span><span>{money(item.value)}</span><span>{item.expected}<i>→</i></span></button>)}</div></section>{po&&<aside className={styles.detailPanel}><header><div><span>{vendorMode?'VENDOR PURCHASE ORDER':'PURCHASE ORDER'}</span><h2>{po.id}</h2></div><button onClick={()=>setSelected("")}>×</button></header><Status value={po.status}/><dl><dt>Vendor</dt><dd>{po.vendor}</dd><dt>Units</dt><dd>{po.units}</dd><dt>PO value</dt><dd>{money(po.value)}</dd><dt>Expected</dt><dd>{po.expected}</dd></dl><div className={styles.lineItems}><h3>Commitment</h3><article><span>Afiscooter assemblies</span><b>{po.units} units</b></article><article><span>Production readiness</span><b>Confirmed</b></article></div><label className={styles.notes}>Vendor note<textarea defaultValue="Production capacity reserved. Final packing schedule pending."/></label><button className={styles.blueButton} onClick={()=>advance(po.id)}>{vendorMode?'Accept / advance PO':'Advance workflow'} →</button></aside>}</div>;
}

function Vendors({state,selected,setSelected}:{state:ReturnType<typeof useDemoStore>["state"];selected:string;setSelected:(s:string)=>void}) {const vendor=state.vendors.find(v=>v.id===selected);return <div className={styles.vendorGrid}>{state.vendors.map(item=><button onClick={()=>setSelected(item.id)} key={item.id}><header><span>{item.id}</span><Status value={item.status}/></header><h2>{item.name}</h2><p>{item.country} · {item.products}</p><div><span>On-time<b>{item.onTime}%</b></span><span>Quality<b>{item.quality}%</b></span><span>Lead time<b>{item.leadTime}d</b></span></div><footer><span>{item.openPOs} open POs</span><i>View vendor →</i></footer></button>)}{vendor&&<section className={styles.vendorDetail}><button onClick={()=>setSelected("")}>×</button><span>VENDOR PERFORMANCE</span><h2>{vendor.name}</h2><div className={styles.scoreRing} style={{"--score":`${vendor.onTime*3.6}deg`} as React.CSSProperties}><b>{vendor.onTime}</b><small>score</small></div><dl><dt>Product scope</dt><dd>{vendor.products}</dd><dt>Country</dt><dd>{vendor.country}</dd><dt>Open POs</dt><dd>{vendor.openPOs}</dd><dt>Average lead time</dt><dd>{vendor.leadTime} days</dd></dl></section>}</div>}

function Dealers({state,approve,requestInfo}:{state:ReturnType<typeof useDemoStore>["state"];approve:(s:string)=>void;requestInfo:(s:string)=>void}) {return <div className={styles.dealerPipeline}><div className={styles.pipelineStats}><article><span>New applications</span><b>{state.applications.filter(i=>i.status==="NEW").length}</b></article><article><span>Under review</span><b>{state.applications.filter(i=>i.status==="REVIEW").length}</b></article><article><span>Active dealers</span><b>128</b></article><article><span>Coverage</span><b>41 states</b></article></div><section>{state.applications.map(item=><article key={item.id}><header><div><span>{item.id}</span><Status value={item.status}/></div><time>{item.submittedAt}</time></header><h2>{item.company}</h2><p>{item.territory} · {item.locations} location{item.locations==="1"?"":"s"}</p><dl><dt>Primary contact</dt><dd>{item.contact}</dd><dt>Service capability</dt><dd>{item.capability}</dd><dt>Email</dt><dd>{item.email}</dd></dl><footer>{item.status!=="APPROVED"&&<button onClick={()=>requestInfo(item.id)}>Request information</button>}{item.status!=="APPROVED"&&<button className={styles.blueButton} onClick={()=>approve(item.id)}>Approve dealer</button>}</footer></article>)}</section></div>}

function Shipping(){const[selected,setSelected]=useState("");return <div className={styles.shippingGrid}>{shipments.map(item=><article key={item.id}><header><span>{item.type}</span><Status value={item.status}/></header><h2>{item.id}</h2><p>{item.partner}</p><div className={styles.route}><i className={styles.complete}/><span/><i className={item.status==="Delivered"?styles.complete:""}/></div><dl><dt>Units</dt><dd>{item.units}</dd><dt>ETA</dt><dd>{item.eta}</dd><dt>Tracking</dt><dd>{item.tracking}</dd></dl><button onClick={()=>setSelected(selected===item.id?"":item.id)}>{selected===item.id?"Close timeline":"Open tracking timeline →"}</button>{selected===item.id&&<div className={styles.shipTimeline}><b>Origin confirmed</b><span>Carrier handoff complete</span><span>{item.status==="Delivered"?"Delivered and signed":"In transit to destination"}</span><small>Tracking: {item.tracking}</small></div>}</article>)}</div>}

function Accounting({orders}:{orders:ReturnType<typeof useDemoStore>["state"]["orders"]}){const total=orders.reduce((sum,item)=>sum+item.value,0);const[synced,setSynced]=useState(false);return <div className={styles.accounting}><section className={styles.integrationHealth}><header><div><span>INTEGRATION CENTER</span><h2>QuickBooks Online</h2></div><Status value="Healthy"/></header><div className={styles.connectionLine}><i/><span/><i/><span/><i/></div><dl><dt>Connection</dt><dd>Simulated · Healthy</dd><dt>Last sync</dt><dd>{synced?"Just now":"3 minutes ago"}</dd><dt>Records synchronized</dt><dd>{synced?"1,289":"1,284"}</dd><dt>Next scheduled sync</dt><dd>12 minutes</dd></dl><button className={styles.blueButton} onClick={()=>setSynced(true)}>{synced?"Demo sync complete ✓":"Run demo sync"}</button></section><section className={styles.invoicePanel}><header><span>DEALER INVOICES</span><b>{money(total)}</b></header>{orders.slice(0,5).map((item,index)=><article key={item.id}><div><b>INV-{8840-index}</b><small>{item.dealer}</small></div><span>{money(item.value)}</span><Status value={index===4?'Awaiting approval':'Synced'}/></article>)}</section></div>}

function Intelligence({state,navigate}:{state:ReturnType<typeof useDemoStore>["state"];navigate:(m:Module)=>void}){const low=state.inventory.filter(i=>i.onHand-i.allocated<i.safety);return <div className={styles.intelligence}><section className={styles.brief}><span>AFI INTELLIGENCE · MORNING BRIEF</span><h2>Three decisions will protect this week’s service level.</h2><p>Demand is healthy, but C-series allocation is compressing available inventory. One vendor commitment and two dealer orders need attention before the next shipment window.</p><div><b>Prepared from 286 operational signals</b><small>Deterministic Phase 0 intelligence · 8:00 AM</small></div></section><section className={styles.signalGrid}>{low.map(item=><article key={item.sku}><header><span>INVENTORY RISK</span><b>HIGH</b></header><h3>{item.model} will fall below safety stock.</h3><p>{item.onHand-item.allocated} units available against a safety level of {item.safety}. Incoming quantity is {item.incoming}.</p><button onClick={()=>navigate("Inventory")}>Review inventory →</button></article>)}<article><header><span>VENDOR ACTION</span><b>MEDIUM</b></header><h3>PO-2085 needs confirmation today.</h3><p>Atlas Seating Systems has not confirmed the requested production window for 60 units.</p><button onClick={()=>navigate("Purchasing")}>Open purchase order →</button></article><article><header><span>DEALER GROWTH</span><b>NEW</b></header><h3>{state.applications.filter(i=>i.status==="NEW").length} dealer applications are ready for review.</h3><p>Approving qualified coverage in Georgia and the Carolinas strengthens regional response time.</p><button onClick={()=>navigate("Dealers")}>Open pipeline →</button></article></section></div>}

function Status({value}:{value:string}){const tone=/healthy|paid|delivered|approved|preferred|accepted|received|synced|active/i.test(value)?"success":/back|low|reject|delay/i.test(value)?"danger":/pending|ready|review|awaiting|production|transit|customs/i.test(value)?"warning":"info";return <span className={`${styles.status} ${styles[tone]}`}>{label(value)}</span>}
