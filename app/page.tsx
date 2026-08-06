"use client";

import { useEffect, useMemo, useState } from "react";

const nav = [
  ["vision", "Vision"], ["today", "Current state"], ["market", "Opportunity"],
  ["experience", "Experience"], ["platforms", "Platforms"], ["roadmap", "Roadmap"], ["investment", "Investment"],
];

const competitors = [
  { name: "Pride", x: 73, y: 40, score: 78 }, { name: "WHILL", x: 55, y: 27, score: 82 },
  { name: "Golden", x: 44, y: 53, score: 65 }, { name: "Drive", x: 28, y: 69, score: 52 },
  { name: "Afiscooters Today", x: 36, y: 75, score: 48 }, { name: "Project Freedom", x: 81, y: 18, score: 94 },
];

const journey = [
  ["01", "Discover", "A category-defining story turns a search into possibility."],
  ["02", "Explore", "Human-first guidance helps customers find the right mobility solution."],
  ["03", "Configure", "Products, accessories and financing become simple to understand."],
  ["04", "Connect", "Qualified demand routes instantly to the best local dealer."],
  ["05", "Belong", "Owners receive support, education and a lasting relationship."],
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activePortal, setActivePortal] = useState<"dealer" | "owner">("dealer");
  const [orders, setOrders] = useState(1200);
  const [aov, setAov] = useState(4200);
  const [lift, setLift] = useState(18);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [deckOpen, setDeckOpen] = useState(false);
  const [hiddenSections, setHiddenSections] = useState<string[]>([]);
  const [customSlides, setCustomSlides] = useState<Array<{id:string;eyebrow:string;title:string;body:string;dark:boolean}>>([]);
  const [newSlide, setNewSlide] = useState({eyebrow:"NEW SECTION",title:"Your headline",body:"Add supporting information here.",dark:false});

  const sectionList = [
    ["vision","North Star"],["summary","Executive Summary"],["today","Current State"],["market","Competitors"],
    ["seo","SEO Opportunity"],["experience","Website Vision"],["journey","Customer Journey"],["platforms","Connected Portals"],
    ["ai","Affi AI"],["roadmap","Roadmap"],["calculator","ROI Calculator"],["investment","Investment"],["closing","Closing"],
  ];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn(); window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("freedom-editor") || "{}");
      setHiddenSections(saved.hidden || []); setCustomSlides(saved.slides || []);
      const copy = saved.copy || {};
      document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main p, main .metric, main .chapter").forEach((el,i)=>{
        const key=`copy-${i}`; el.dataset.copyKey=key; if(copy[key]) el.innerHTML=copy[key];
      });
    } catch {}
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main p, main .metric, main .chapter").forEach(el=>{
      el.contentEditable=editMode ? "true" : "false";
      el.classList.toggle("editable-copy",editMode);
      el.onblur=()=>{
        if(!editMode) return;
        const saved=JSON.parse(localStorage.getItem("freedom-editor")||"{}");
        saved.copy={...(saved.copy||{}),[el.dataset.copyKey||""]:el.innerHTML};
        saved.hidden=hiddenSections;saved.slides=customSlides;
        localStorage.setItem("freedom-editor",JSON.stringify(saved));
      };
    });
  }, [editMode,hiddenSections,customSlides]);

  useEffect(()=>{
    sectionList.forEach(([id])=>document.getElementById(id)?.classList.toggle("section-hidden",hiddenSections.includes(id)));
    localStorage.setItem("freedom-editor",JSON.stringify({...(JSON.parse(localStorage.getItem("freedom-editor")||"{}")),hidden:hiddenSections,slides:customSlides}));
  },[hiddenSections,customSlides]);

  const impact = useMemo(() => Math.round(orders * aov * (lift / 100)), [orders, aov, lift]);

  return (
    <main>
      <div className="author-tools">
        <button onClick={()=>setDeckOpen(!deckOpen)} title="Open section navigator">☷ <span>Sections</span></button>
        <button className={editMode?"active":""} onClick={()=>{setEditMode(!editMode);setEditorOpen(!editMode)}} title="Edit presentation">✎ <span>{editMode?"Editing":"Edit"}</span></button>
        <button onClick={()=>document.documentElement.requestFullscreen?.()} title="Present full screen">⛶ <span>Present</span></button>
      </div>
      {deckOpen&&<aside className="deck-nav"><div className="deck-title"><b>PROJECT FREEDOM™</b><button onClick={()=>setDeckOpen(false)}>×</button></div>{sectionList.map((s,i)=><a key={s[0]} href={`#${s[0]}`} onClick={()=>setDeckOpen(false)}><span>{String(i+1).padStart(2,"0")}</span>{s[1]}</a>)}{customSlides.map((s,i)=><a key={s.id} href={`#${s.id}`}><span>{sectionList.length+i+1}</span>{s.title}</a>)}</aside>}
      {editorOpen&&<aside className="editor-panel"><div className="editor-head"><div><small>AUTHORING MODE</small><b>Presentation editor</b></div><button onClick={()=>{setEditorOpen(false);setEditMode(false)}}>×</button></div><div className="editor-tip">Click any highlighted headline or paragraph directly on the page to rewrite it. Changes save automatically on this device.</div><h4>VISIBLE SECTIONS</h4><div className="visibility-list">{sectionList.map(([id,label])=><label key={id}><input type="checkbox" checked={!hiddenSections.includes(id)} onChange={()=>setHiddenSections(h=>h.includes(id)?h.filter(x=>x!==id):[...h,id])}/><span>{label}</span></label>)}</div><h4>ADD A SECTION</h4><label className="field">EYEBROW<input value={newSlide.eyebrow} onChange={e=>setNewSlide({...newSlide,eyebrow:e.target.value})}/></label><label className="field">HEADLINE<input value={newSlide.title} onChange={e=>setNewSlide({...newSlide,title:e.target.value})}/></label><label className="field">BODY<textarea value={newSlide.body} onChange={e=>setNewSlide({...newSlide,body:e.target.value})}/></label><label className="theme-check"><input type="checkbox" checked={newSlide.dark} onChange={e=>setNewSlide({...newSlide,dark:e.target.checked})}/> Dark cinematic section</label><button className="add-slide" onClick={()=>{setCustomSlides([...customSlides,{...newSlide,id:`custom-${Date.now()}`}]);setNewSlide({eyebrow:"NEW SECTION",title:"Your headline",body:"Add supporting information here.",dark:false})}}>+ Add to presentation</button><div className="editor-actions"><button onClick={()=>{const blob=new Blob([localStorage.getItem("freedom-editor")||"{}"],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="project-freedom-draft.json";a.click()}}>Export draft</button><button className="danger" onClick={()=>{if(confirm("Reset all local presentation edits?")){localStorage.removeItem("freedom-editor");location.reload()}}}>Reset</button></div></aside>}
      <nav className={scrolled ? "nav scrolled" : "nav"} aria-label="Proposal navigation">
        <a className="brand" href="#top"><span className="spark">SPARK</span><span className="divider" />PROJECT FREEDOM<sup>™</sup></a>
        <div className="navlinks">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <a className="navcta" href="#investment">View investment <span>↗</span></a>
      </nav>

      <section className="hero dark" id="top">
        <div className="aurora" /><div className="gridlines" />
        <div className="hero-orbit" aria-hidden="true"><div className="scooter-mark">A</div><div className="orbit o1"/><div className="orbit o2"/><div className="orbit o3"/></div>
        <div className="eyebrow"><span /> A DIGITAL TRANSFORMATION PROPOSAL FOR AFFIKIM</div>
        <h1>Mobility,<br/><em>reimagined.</em></h1>
        <p className="hero-copy">For 45 years, Affikim has engineered freedom.<br/>Now, the digital experience will do the same.</p>
        <a className="scroll-cue" href="#vision"><span>EXPLORE THE VISION</span><i>↓</i></a>
        <div className="hero-foot"><span>Prepared by Spark Digital</span><span>Strategic Growth Partnership · 2026</span></div>
      </section>

      <section className="statement dark" id="vision">
        <div className="chapter">01 <span/> THE NORTH STAR</div>
        <h2>What if mobility didn’t feel<br/>like medical equipment?</h2>
        <p>What if it felt like <em>freedom?</em></p>
      </section>

      <section className="kpi-section light" id="summary">
        <div className="section-head"><div><div className="chapter">EXECUTIVE SUMMARY</div><h2>A category leader.<br/>A digital inflection point.</h2></div><p>Affikim already has the engineering, reputation and global footprint. Project Freedom turns those advantages into a modern growth engine.</p></div>
        <div className="kpi-grid">
          <article><span className="metric">45<sup>+</sup></span><h3>Years of engineering</h3><p>Decades of category-defining mobility innovation.</p></article>
          <article><span className="metric">30<sup>+</sup></span><h3>Global markets</h3><p>An international footprint ready to scale digitally.</p></article>
          <article className="blue-card"><span className="metric">3.2×</span><h3>Growth potential</h3><p>Estimated digital opportunity across direct and dealer channels.</p><div className="mini-bars"><i/><i/><i/><i/></div></article>
          <article><span className="metric">94</span><h3>Future readiness</h3><p>Target digital maturity score after transformation.</p><div className="ring"><span>94%</span></div></article>
        </div>
      </section>

      <section className="today dark" id="today">
        <div className="chapter">02 <span/> CURRENT STATE</div><h2>Today.</h2><p className="lead">World-class products are being introduced by<br/>an experience that undersells them.</p>
        <div className="audit">
          <div className="browser"><div className="browserbar"><i/><i/><i/><span>afiscooters.com</span></div><div className="oldsite"><b>Afiscooters</b><h4>Your independence.<br/>Our mission.</h4><button>View our scooters</button><div className="old-product">AFI</div></div></div>
          <div className="findings">
            <article><b>01</b><div><h3>Product-first, not human-first</h3><p>Features lead where aspiration and independence should.</p></div><strong>HIGH</strong></article>
            <article><b>02</b><div><h3>Fragmented customer journey</h3><p>Discovery, education and dealer connection feel disconnected.</p></div><strong>HIGH</strong></article>
            <article><b>03</b><div><h3>Untapped organic demand</h3><p>High-intent search categories remain structurally underserved.</p></div><strong>82%</strong></article>
          </div>
        </div>
      </section>

      <section className="market light" id="market">
        <div className="section-head"><div><div className="chapter">03 · THE OPPORTUNITY</div><h2>The market is moving.<br/>Affikim can lead it.</h2></div><p>Competitors win fragments of the digital journey. None own the complete space between product excellence and emotional freedom.</p></div>
        <div className="landscape">
          <div className="axis y">DIGITAL EXPERIENCE <span>HIGH</span></div><div className="axis x">BRAND DIFFERENTIATION <span>HIGH</span></div>
          <div className="quad q1">CATEGORY LEADERS</div><div className="quad q2">DIGITAL FIRST</div>
          {competitors.map((c, i) => <div key={c.name} className={`bubble ${i === 5 ? "future" : i === 4 ? "current" : ""}`} style={{left:`${c.x}%`,top:`${c.y}%`}}><span>{c.name}</span>{i === 5 && <small>TARGET POSITION</small>}</div>)}
          <svg className="trajectory" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M37 76 C45 62,65 46,80 20"/><path d="M77 24 L80 20 L79 27"/></svg>
        </div>
      </section>

      <section className="seo dark" id="seo">
        <div className="chapter">SEARCH OPPORTUNITY</div><div className="seo-layout"><div><h2>Demand already exists.<br/><em>We make Affikim findable.</em></h2><p>Build authority around the questions people ask before they know which scooter to buy.</p></div><div className="searchbox"><div className="searchinput"><span>⌕</span><b>best mobility scooter for...</b></div>{[["outdoor travel","22,400"],["long distance","14,800"],["active seniors","9,900"],["rough terrain","7,600"]].map((r,i)=><div className="searchrow" key={r[0]}><span>0{i+1}</span><b>{r[0]}</b><em>{r[1]} / mo</em><i style={{width:`${90-i*14}%`}}/></div>)}</div></div>
      </section>

      <section className="reveal light" id="experience">
        <div className="chapter centered">04 · THE EXPERIENCE</div><h2>Introducing the new<br/><em>digital front door.</em></h2><p>A cinematic, conversion-focused experience built around the life customers want to live.</p>
        <div className="device"><div className="devicebar"><i/><span>affikim.com</span></div><div className="site-preview"><div className="preview-nav">AFFIKIM <span>Explore scooters&nbsp;&nbsp;&nbsp; Find a dealer&nbsp;&nbsp;&nbsp; Support</span></div><div className="preview-copy"><small>ENGINEERED FOR LIFE</small><h3>Go anywhere.<br/>Live <em>everywhere.</em></h3><p>Built for the roads you choose—and the life ahead.</p><button>Find your freedom →</button></div><div className="product-art"><div className="wheel w1"/><div className="wheel w2"/><div className="body-shape"/><div className="seat-shape"/></div></div></div>
      </section>

      <section className="journey dark" id="journey">
        <div className="chapter">THE CUSTOMER JOURNEY</div><h2>One connected experience.<br/>From curiosity to confidence.</h2>
        <div className="journey-line">{journey.map((j,i)=><article key={j[1]}><div className="node">{j[0]}</div><h3>{j[1]}</h3><p>{j[2]}</p>{i<4&&<span className="connector"/>}</article>)}</div>
      </section>

      <section className="platforms light" id="platforms">
        <div className="section-head"><div><div className="chapter">05 · CONNECTED ECOSYSTEM</div><h2>One platform.<br/>Every relationship.</h2></div><div className="tabs"><button className={activePortal==="dealer"?"active":""} onClick={()=>setActivePortal("dealer")}>Dealer portal</button><button className={activePortal==="owner"?"active":""} onClick={()=>setActivePortal("owner")}>Customer portal</button></div></div>
        <div className="portal-shell">
          <aside><b>AFFIKIM<span>ONE</span></b>{["Overview","Leads","Orders","Inventory","Resources","Support"].map((x,i)=><div className={i===0?"sel":""} key={x}><i/>{x}</div>)}</aside>
          <div className="portal-main">
            <div className="portal-title"><div><small>{activePortal==="dealer"?"DEALER COMMAND CENTER":"OWNER EXPERIENCE"}</small><h3>{activePortal==="dealer"?"Good morning, Summit Mobility.":"Welcome back, Michael."}</h3></div><button>+ {activePortal==="dealer"?"Create order":"Get support"}</button></div>
            <div className="portal-cards"><article><small>{activePortal==="dealer"?"NEW LEADS":"MY SCOOTER"}</small><b>{activePortal==="dealer"?"24":"S4"}</b><em>↑ 18% this month</em></article><article><small>{activePortal==="dealer"?"OPEN ORDERS":"NEXT SERVICE"}</small><b>{activePortal==="dealer"?"17":"82 days"}</b><em>Everything on track</em></article><article><small>{activePortal==="dealer"?"REVENUE":"CARE STATUS"}</small><b>{activePortal==="dealer"?"$184K":"Protected"}</b><em>Premium coverage</em></article></div>
            <div className="activity"><div><small>PERFORMANCE</small><h4>{activePortal==="dealer"?"Lead conversion":"Your journeys"}</h4></div><div className="chart">{[30,48,37,62,55,78,69,91,82,96].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></div>
          </div>
        </div>
      </section>

      <section className="ai dark" id="ai">
        <div className="ai-copy"><div className="chapter">AFFI AI · GUIDED DISCOVERY</div><h2>From “I’m not sure”<br/>to “This is the one.”</h2><p>An intelligent product guide that listens first, translates needs into recommendations, and creates a qualified handoff to a dealer.</p><button onClick={()=>{setAiOpen(true);setAiStep(0)}}>Try the live experience <span>↗</span></button></div>
        <div className="phone"><div className="phone-top"/><div className="ai-head"><div className="ai-dot">A</div><div><b>Affi</b><small>YOUR MOBILITY GUIDE</small></div><i/></div><div className="messages"><p>Hello, I’m Affi. I can help you find the perfect scooter for the life you want to live.</p><p className="user">I want something comfortable for longer outdoor trips.</p><p>Wonderful. How important is all-terrain capability?</p><div className="chips"><span>Essential</span><span>Nice to have</span></div></div><div className="typebar">Type your answer… <b>↑</b></div></div>
      </section>

      <section className="roadmap light" id="roadmap">
        <div className="chapter centered">06 · TRANSFORMATION ROADMAP</div><h2>Built to launch momentum.<br/>Designed to compound it.</h2>
        <div className="phases">{[["01","FOUNDATION","Weeks 1–4","Strategy, research, architecture"],["02","EXPERIENCE","Weeks 5–12","Design system, UX, content"],["03","BUILD","Weeks 13–20","Web, portals, integrations"],["04","GROWTH","Week 21+","Launch, optimize, scale"]].map((p,i)=><article key={p[0]} className={i===0?"on":""}><b>{p[0]}</b><span/><small>{p[1]}</small><h3>{p[2]}</h3><p>{p[3]}</p></article>)}</div>
      </section>

      <section className="calculator dark" id="calculator">
        <div><div className="chapter">BUSINESS IMPACT MODEL</div><h2>Small shifts.<br/><em>Meaningful growth.</em></h2><p>Model the potential impact of a more effective digital ecosystem.</p></div>
        <div className="calc-card"><label>ANNUAL QUALIFIED VISITORS <b>{orders.toLocaleString()}</b></label><input type="range" min="500" max="5000" step="100" value={orders} onChange={e=>setOrders(+e.target.value)}/><label>AVERAGE CUSTOMER VALUE <b>${aov.toLocaleString()}</b></label><input type="range" min="2000" max="9000" step="100" value={aov} onChange={e=>setAov(+e.target.value)}/><label>CONVERSION LIFT <b>{lift}%</b></label><input type="range" min="5" max="40" value={lift} onChange={e=>setLift(+e.target.value)}/><div className="impact"><small>ESTIMATED ANNUAL OPPORTUNITY</small><strong>${impact.toLocaleString()}</strong><span>Illustrative model · not a guarantee</span></div></div>
      </section>

      <section className="investment light" id="investment">
        <div className="chapter centered">07 · INVESTMENT</div><h2>Choose the pace<br/>of transformation.</h2><p className="center-copy">Three paths. One standard of excellence.</p>
        <div className="tiers">
          <article><small>FOUNDATION</small><h3>Digital Core</h3><p>Rebuild the customer-facing experience and establish the growth foundation.</p><strong>$185K</strong><ul><li>Brand & digital strategy</li><li>Global website experience</li><li>SEO content foundation</li><li>Analytics & measurement</li></ul><a href="mailto:hello@sparkdigital.com?subject=Project%20Freedom%20—%20Digital%20Core">Select foundation →</a></article>
          <article className="recommended"><div className="ribbon">RECOMMENDED</div><small>TRANSFORMATION</small><h3>Project Freedom</h3><p>The complete connected ecosystem for customers, dealers and growth.</p><strong>$325K</strong><ul><li>Everything in Digital Core</li><li>Dealer & customer portals</li><li>Affi AI guided discovery</li><li>CRM & commerce integration</li></ul><a href="mailto:hello@sparkdigital.com?subject=Project%20Freedom%20—%20Transformation">Build Project Freedom →</a></article>
          <article><small>PARTNERSHIP</small><h3>Market Leader</h3><p>Transformation plus an embedded team to compound momentum.</p><strong>$475K<sup>+</sup></strong><ul><li>Everything in Project Freedom</li><li>12-month growth program</li><li>Content & campaign engine</li><li>Continuous optimization</li></ul><a href="mailto:hello@sparkdigital.com?subject=Project%20Freedom%20—%20Market%20Leader">Lead the category →</a></article>
        </div>
      </section>

      {customSlides.map((s,i)=><section id={s.id} key={s.id} className={`custom-slide ${s.dark?"dark":"light"}`}><div className="chapter">{String(sectionList.length+i+1).padStart(2,"0")} · {s.eyebrow}</div><h2>{s.title}</h2><p>{s.body}</p>{editMode&&<button className="remove-slide" onClick={()=>setCustomSlides(customSlides.filter(x=>x.id!==s.id))}>Remove section</button>}</section>)}
      <section className="closing dark" id="closing"><div className="aurora"/><div className="closing-mark">A</div><div className="chapter centered">THE NEXT CHAPTER</div><h2>Affikim built the vehicle<br/>for freedom.</h2><p>Let’s build the experience that takes it everywhere.</p><a href="mailto:hello@sparkdigital.com?subject=Let’s%20start%20Project%20Freedom">Start Project Freedom <span>↗</span></a><footer><b>SPARK DIGITAL</b><span>Strategy · Experience · Technology · Growth</span><span>Confidential · August 2026</span></footer></section>

      {aiOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="Affi AI product finder"><button className="modal-close" onClick={()=>setAiOpen(false)} aria-label="Close">×</button><div className="modal-ai"><div className="ai-dot">A</div><small>AFFI AI · LIVE DEMO</small><h3>{aiStep===0?"Where do you want your scooter to take you?":aiStep===1?"What matters most on the journey?":"Meet your match: Afiscooter S4"}</h3>{aiStep<2?<div className="choices">{(aiStep===0?["Neighborhood adventures","Long outdoor journeys","Everyday errands"]:["All-terrain confidence","Exceptional comfort","Maximum range"]).map(x=><button key={x} onClick={()=>setAiStep(aiStep+1)}>{x}<span>→</span></button>)}</div>:<div className="match"><div className="mini-scooter">A</div><p>Four-wheel stability, long-range comfort and confidence across changing terrain.</p><button onClick={()=>setAiOpen(false)}>Explore the S4 →</button></div>}</div></div>}
    </main>
  );
}
