"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Detail = { title: string; body: string; note?: string };

const slideNames = [
  "Project Freedom", "Executive Summary", "About Affikim", "Market Opportunity",
  "Industry Trends", "Digital State", "UX Audit", "Customer Journey",
  "Dealer Journey", "SEO Opportunity", "SEO Gaps", "Competitor Benchmark",
  "Website Vision", "Product Experience", "Connected Ecosystem", "Affi AI",
  "Roadmap", "ROI Model", "Investment", "Next Chapter",
];

const products = [
  { name: "SOLAR", image: "/assets/afiscooter-solar.png", type: "All-weather innovation", copy: "The first solar-powered mobility scooter concept, designed for protection and extended outdoor independence.", stats: ["4 wheels", "All-weather", "Solar canopy"] },
  { name: "S3", image: "/assets/afiscooter-s3.png", type: "Outdoor heavy-duty", copy: "Three-wheel maneuverability with the comfort, range and durability expected from the Afiscooter S family.", stats: ["3 wheels", "Outdoor", "Premium comfort"] },
  { name: "S3 WIDE", image: "/assets/afiscooter-s3-wide.png", type: "Two-seat freedom", copy: "Expanded seating and heavy-duty capability for shared journeys, generous comfort and daily confidence.", stats: ["Wide seat", "Heavy-duty", "Shared travel"] },
  { name: "S4", image: "/assets/afiscooter-s4.png", type: "Four-wheel performance", copy: "Stable, powerful and refined for long outdoor journeys across varied terrain.", stats: ["4 wheels", "Long range", "All terrain"] },
  { name: "C3", image: "/assets/afiscooter-c3.png", type: "Mid-size multi-purpose", copy: "A compact three-wheel platform balancing indoor agility with outdoor comfort and capability.", stats: ["3 wheels", "Multi-purpose", "Agile"] },
  { name: "C4", image: "/assets/afiscooter-c4.png", type: "Everyday versatility", copy: "Four-wheel stability, orthopedic seating and practical storage for indoor and outdoor life.", stats: ["4 wheels", "25–28 mi range", "330 lb capacity"] },
  { name: "SE", image: "/assets/afiscooter-se.png", type: "The original icon", copy: "Classic personal electric mobility with unmistakable styling, simplicity and long-term reliability.", stats: ["3 wheels", "Classic design", "Reliable"] },
];

const competitors = [
  { name: "Affikim", url: "https://www.afiscooters.com/", score: 32, traffic: "Validate", keywords: "Validate", authority: "Validate", strength: "Engineering, comfort, durability", weakness: "Digital experience and visibility" },
  { name: "Pride Mobility", url: "https://www.pridemobility.com/", score: 68, traffic: "High", keywords: "High", authority: "High", strength: "Portfolio breadth and dealer network", weakness: "Complex, category-heavy journey" },
  { name: "Golden", url: "https://goldentech.com/", score: 61, traffic: "High", keywords: "High", authority: "High", strength: "Comfort, service and recognition", weakness: "Traditional digital presentation" },
  { name: "WHILL", url: "https://whill.inc/us/", score: 74, traffic: "High", keywords: "High", authority: "High", strength: "Design, technology and direct experience", weakness: "Narrower outdoor heavy-duty range" },
  { name: "Movinglife", url: "https://movinglife.com/", score: 48, traffic: "Medium", keywords: "Medium", authority: "Medium", strength: "Portable design and direct commerce", weakness: "Focused primarily on travel mobility" },
  { name: "Drive", url: "https://www.drivemedical.com/", score: 55, traffic: "High", keywords: "High", authority: "High", strength: "Broad healthcare distribution", weakness: "Generic brand and product experience" },
];

const seoKeywords = [
  ["mobility scooter for seniors", "Commercial", 92], ["4 wheel mobility scooter", "Commercial", 84],
  ["best outdoor mobility scooter", "Commercial", 76], ["long range mobility scooter", "Commercial", 67],
  ["mobility scooter near me", "Local", 58], ["heavy duty mobility scooter", "Commercial", 52],
];

const websiteConcepts = [
  { name: "Performance Driven", image: "/assets/website-concept-performance.png", tag: "John Storie’s preferred direction", preferred: true },
  { name: "Lifestyle Premium", image: "/assets/website-concept-lifestyle.png", tag: "Clean, aspirational alternative", preferred: false },
];

const industryTrends = [
  { icon: "◎", title: "Aging population", copy: "The 65+ population is growing globally, increasing demand for mobility solutions." },
  { icon: "✈", title: "Active lifestyles", copy: "Seniors are traveling more, staying active longer and protecting their independence." },
  { icon: "□", title: "Digital shift", copy: "Customers research, compare and expect to begin their purchase journey online." },
  { icon: "♢", title: "Safety & reliability", copy: "Expectations for quality, comfort and long-term reliability have never been higher." },
  { icon: "✣", title: "Technology integration", copy: "AI, connected support and smarter guidance are becoming table stakes." },
];

const currentSiteCaptures = [
  { name: "Homepage", image: "/assets/affikim-current-website.png", url: "https://www.afiscooters.com/", title: "Homepage story", copy: "The live homepage introduces the brand and routes visitors into products, dealers and support, but the principal story depends heavily on its hero media.", recommendation: "Pair the brand promise with a guided product finder, audience pathways and measurable next steps." },
  { name: "Mobility scooters", image: "/assets/affikim-current-products.png", url: "https://www.afiscooters.com/mobility-scooters/", title: "Product discovery", copy: "The official catalog presents the product families and key benefits, but customers must interpret the lineup without a needs-based comparison journey.", recommendation: "Add lifestyle filters, model comparison and guided recommendations tied to dealer availability." },
  { name: "Dealer locator", image: "/assets/affikim-current-dealers.png", url: "https://www.afiscooters.com/find-your-dealer/", title: "Dealer conversion", copy: "The locator provides a route to local support, while the larger opportunity is to make the handoff qualified, trackable and appointment-ready.", recommendation: "Introduce dealer profiles, availability signals, appointment booking and CRM-connected lead routing." },
  { name: "Support", image: "/assets/affikim-current-support.png", url: "https://www.afiscooters.com/support/", title: "Owner support", copy: "Support information is publicly available, but it is not yet personalized around an owner, registered model, warranty or service history.", recommendation: "Build an owner hub with product registration, manuals by serial number, service requests and lifecycle communication." },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [railOpen, setRailOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [product, setProduct] = useState(3);
  const [productFeature, setProductFeature] = useState("Select an attribute to explore how it supports the rider experience.");
  const [persona, setPersona] = useState(0);
  const [marketFocus, setMarketFocus] = useState(0);
  const [trend, setTrend] = useState(0);
  const [capability, setCapability] = useState(0);
  const [snapshot, setSnapshot] = useState(0);
  const [journeyFuture, setJourneyFuture] = useState(false);
  const [journeyStep, setJourneyStep] = useState(0);
  const [dealerFuture, setDealerFuture] = useState(false);
  const [dealerStep, setDealerStep] = useState(0);
  const [selectedKeyword, setSelectedKeyword] = useState(0);
  const [seoView, setSeoView] = useState<"traffic" | "authority" | "keywords">("traffic");
  const [competitor, setCompetitor] = useState(0);
  const [reveal, setReveal] = useState(66);
  const [visionMode, setVisionMode] = useState<"concepts" | "comparison">("concepts");
  const [concept, setConcept] = useState(0);
  const [portal, setPortal] = useState<"dealer" | "owner">("dealer");
  const [phase, setPhase] = useState(0);
  const [visitors, setVisitors] = useState(34000);
  const [conversion, setConversion] = useState(1.7);
  const [orderValue, setOrderValue] = useState(7800);
  const [lift, setLift] = useState(20);
  const [plan, setPlan] = useState(1);
  const [aiMessages, setAiMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi, I’m Affi. Tell me where you want your mobility to take you." },
  ]);
  const [aiInput, setAiInput] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  const annualRevenue = useMemo(() => Math.round(visitors * 12 * (conversion / 100) * orderValue * (1 + lift / 100)), [visitors, conversion, orderValue, lift]);
  const incrementalRevenue = useMemo(() => Math.round(visitors * 12 * (conversion / 100) * orderValue * (lift / 100)), [visitors, conversion, orderValue, lift]);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>(".slide")];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        const index = sections.indexOf(entry.target as HTMLElement);
        if (index >= 0) setActiveSlide(index);
      }
    }), { threshold: .45 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.matches("input, textarea, [contenteditable=true]")) return;
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); go(Math.min(slideNames.length - 1, activeSlide + 1)); }
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); go(Math.max(0, activeSlide - 1)); }
      if (event.key.toLowerCase() === "f") document.documentElement.requestFullscreen?.();
      if (event.key.toLowerCase() === "e") setEditMode(value => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSlide]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("project-freedom-copy") || "{}");
    document.querySelectorAll<HTMLElement>("[data-edit]").forEach((element, index) => {
      const key = `copy-${index}`;
      element.dataset.copyKey = key;
      if (saved[key]) element.innerHTML = saved[key];
    });
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-edit]").forEach(element => {
      element.contentEditable = editMode ? "true" : "false";
      element.classList.toggle("editable", editMode);
      element.onblur = () => {
        const saved = JSON.parse(localStorage.getItem("project-freedom-copy") || "{}");
        saved[element.dataset.copyKey || ""] = element.innerHTML;
        localStorage.setItem("project-freedom-copy", JSON.stringify(saved));
      };
    });
  }, [editMode]);

  const go = (index: number) => document.getElementById(`slide-${index + 1}`)?.scrollIntoView({ behavior: "smooth" });
  const show = (title: string, body: string, note?: string) => setDetail({ title, body, note });
  const sendAi = (text?: string) => {
    const next = (text || aiInput).trim(); if (!next) return;
    const response = /outdoor|terrain|range/i.test(next)
      ? "The Afiscooter S4 is the strongest starting point: four-wheel stability, long-range capability and heavy-duty outdoor comfort."
      : /indoor|compact|turn/i.test(next)
      ? "The C3 balances a more compact footprint with premium seating and multi-purpose performance."
      : /two|couple|wide/i.test(next)
      ? "The S3 Wide is designed for shared journeys, with expanded seating and heavy-duty capability."
      : "I’d compare the C4 and S4 first. Choose C4 for everyday versatility; choose S4 for demanding outdoor journeys.";
    setAiMessages(messages => [...messages, { role: "user", text: next }, { role: "bot", text: response }]); setAiInput("");
  };

  return <main ref={mainRef}>
    <header className={`global-nav ${activeSlide === 0 || activeSlide === 19 ? "inverse" : ""}`}>
      <button className="wordmark" onClick={() => go(0)} aria-label="Go to cover"><span>✣</span><b>SPARK<small>DIGITAL</small></b></button>
      <nav>{[[1,"Summary"],[3,"Opportunity"],[12,"Solution"],[16,"Roadmap"],[18,"Investment"]].map(([i,label]) => <button key={label} onClick={() => go(Number(i))}>{label}</button>)}</nav>
      <button className="build-button" onClick={() => { window.location.href = "/mobility"; }}>Open Live Demo</button>
    </header>

    <aside className={`slide-rail ${railOpen ? "open" : ""}`} aria-label="Presentation slides">
      <header><b>PROJECT FREEDOM™</b><button onClick={() => setRailOpen(false)}>×</button></header>
      {slideNames.map((name, index) => <button className={activeSlide === index ? "active" : ""} key={name} onClick={() => { go(index); setRailOpen(false); }}><span>{String(index + 1).padStart(2,"0")}</span><i>{name}</i></button>)}
    </aside>

    <div className="present-tools">
      <button onClick={() => setRailOpen(!railOpen)} title="Open slide navigator">☷<span>Slides</span></button>
      <button className={editMode ? "active" : ""} onClick={() => setEditMode(!editMode)} title="Edit text">✎<span>{editMode ? "Editing" : "Edit"}</span></button>
      <button onClick={() => document.documentElement.requestFullscreen?.()} title="Fullscreen (F)">⛶<span>Present</span></button>
      <button onClick={() => window.print()} title="Print or save PDF">⇩<span>PDF</span></button>
    </div>
    <div className="progress"><i style={{ width: `${((activeSlide + 1) / slideNames.length) * 100}%` }} /></div>
    <button className="prev-next prev" onClick={() => go(Math.max(0, activeSlide - 1))} aria-label="Previous slide">‹</button>
    <button className="prev-next next" onClick={() => go(Math.min(slideNames.length - 1, activeSlide + 1))} aria-label="Next slide">›</button>

    <Slide id={1} className="cover dark-slide">
      <div className="mountains" /><div className="cover-shade" /><div className="cover-brand"><span>✣</span><b>SPARK<small>DIGITAL</small></b></div><div className="cover-copy">
        <span className="overline">ENTERPRISE DIGITAL TRANSFORMATION PROPOSAL</span>
        <h1 data-edit>PROJECT<br/><em>FREEDOM™</em></h1>
        <p data-edit>Transforming Affikim from a premium scooter manufacturer into the world’s leading digital mobility brand—built around freedom, independence and active living.</p>
        <div className="cover-actions"><button onClick={() => go(1)}>Explore the proposal <span>→</span></button><button onClick={() => go(2)}>Meet Affikim</button></div>
      </div>
      <img className="cover-scooter" src="/assets/afiscooter-s4.png" alt="Afiscooter S4" />
      <div className="cover-pillars">{[["♢","Premium engineering"],["⌁","Outdoor performance"],["♡","Unmatched comfort"],["✓","Safety & reliability"],["◎","Lifetime support"]].map((item,index) => <button key={item[1]} onClick={() => go([13,13,13,13,14][index])}><span>{item[0]}</span>{item[1]}</button>)}</div>
      <div className="cover-footer"><b>AFIKIM <small>ELECTRIC VEHICLES</small></b><span>Prepared for John Storie, CEO</span><span>Prepared by Spark Digital</span><span>August 2026</span></div>
    </Slide>

    <Slide id={2} className="white-slide"><SlideTitle number="02" title="Executive Summary" subtitle="Affikim has an extraordinary product and a powerful legacy. Digital transformation unlocks the growth it deserves." />
      <button className="method-note" onClick={() => show("Website score methodology", "A composite proposal framework spanning performance, SEO, accessibility, best practices, content quality and conversion experience.", "Replace directional scores with verified measurements when analytics and audit platforms are connected.")}><span>ⓘ</span><b>Website Score Methodology</b><small>Click to review the framework</small></button>
      <div className="executive-grid">{[
        ["Current digital maturity","32 / 100","Directional audit","red"],["Target experience","92 / 100","Transformation target","green"],
        ["Product configurations","8","Official catalog","blue"],["Core product heritage","Since 1978","Official history","blue"],
        ["Current conversion","Connect data","Analytics required","amber"],["Projected conversion","3.6%","Editable target","green"],
        ["ROI model","Interactive","See slide 18","blue"],["Dealer lead growth","+237%","Editable target","green"],
        ["Brand search growth","+312%","Editable target","blue"],["Priority markets","8","Planning assumption","blue"],
        ["Project timeline","6 months","Launch target","blue"],["Total opportunity","Model below","Not a historical claim","blue"],
      ].map((card,index) => <button className={`executive-card ${card[3]}`} key={card[0]} onClick={() => go([5,12,13,2,17,17,17,14,9,16,16,17][index])}><small>{card[0]}</small><strong data-edit>{card[1]}</strong><span>{card[2]} · Open section →</span><i /></button>)}</div>
      <blockquote><span>“</span><p data-edit>Affikim builds life-changing products. Spark Digital builds the digital foundation that will take Affikim from industry leader to category-defining global brand.</p><b>Strategic north star</b></blockquote>
    </Slide>

    <Slide id={3} className="white-slide"><SlideTitle number="03" title="About Affikim" subtitle="45+ years of engineering excellence." />
      <div className="about-layout"><div><p className="lead" data-edit>Founded in 1978 and connected to Kibbutz Afikim in Israel’s Jordan Valley, Affikim has spent more than four decades designing and manufacturing premium mobility scooters for independence, active living and everyday adventure.</p><div className="heritage-grid">{[["♢","Heritage","Established in 1978"],["⚙","Engineering","In-house R&D"],["◎","Global reach","International dealer network"],["♡","Lifetime support","Long-term service"]].map((item,index) => <button key={item[1]} onClick={() => index === 0 ? window.open("https://www.afiscooters.com/","_blank","noopener,noreferrer") : go(index === 1 ? 13 : 14)}><span>{item[0]}</span><b>{item[1]}</b><small>{item[2]} · Explore →</small></button>)}</div></div><div className="about-visual"><div className="sun"/><img src="/assets/afiscooter-s4.png" alt="Afiscooter S4"/></div></div>
      <div className="product-strip">{products.map((item,index) => <button className={product === index ? "active" : ""} key={item.name} onClick={() => setProduct(index)}><b>{item.name}</b><img src={item.image} alt={item.name}/><small>{item.type}</small></button>)}</div>
      <div className="product-inline-detail" aria-live="polite"><div><small>SELECTED PRODUCT</small><h3>{products[product].name}</h3><p>{products[product].copy}</p></div><div>{products[product].stats.map(stat => <span key={stat}>✓ {stat}</span>)}</div><button onClick={() => go(13)}>Explore interactive product experience →</button></div>
    </Slide>

    <Slide id={4} className="white-slide"><SlideTitle number="04" title="The Market Opportunity" subtitle="A large, growing and underserved market." />
      <div className="market-layout"><div><p className="lead" data-edit>The mobility market is expanding as aging populations, active lifestyles and demand for independence converge. Affikim can lead the premium outdoor segment by pairing world-class engineering with a world-class digital experience.</p><div className="market-stats">{[["1.5B+","People over 65 by 2050"],["5.7%","Illustrative market CAGR"],["$4.8B+","Illustrative 2023 market size"],["Lifestyle shift","Independence & adventure"]].map((item,index) => <button className={marketFocus === index ? "active" : ""} key={item[0]} onClick={() => setMarketFocus(index)}><strong>{item[0]}</strong><span>{item[1]}</span></button>)}</div><div className="market-focus" aria-live="polite"><small>SELECTED MARKET DRIVER</small><h3>{["Demographic demand","Category growth","Economic opportunity","Lifestyle-led positioning"][marketFocus]}</h3><p>{["Aging populations expand the number of people seeking safe ways to preserve independence.","A growing category creates room for premium brands that make evaluation and purchase easier.","Digital visibility and conversion determine how much category demand Affikim can capture.","Affikim can move the conversation from medical necessity to active living, confidence and freedom."][marketFocus]}</p><button onClick={() => go(4)}>Explore the industry response →</button></div><div className="opportunity-photo"><div><span>◎</span><h3>Affikim’s Opportunity</h3><p>Become the most trusted digital mobility brand for active outdoor independence.</p></div><img src="/assets/afiscooter-s4.png" alt="Afiscooter S4"/></div></div><div className="persona-card"><h3>Who is driving the market?</h3><div className="persona-tabs">{["Active seniors","Mobility challenges","Caregivers & families"].map((item,index) => <button className={persona === index ? "active" : ""} key={item} onClick={() => setPersona(index)}>{index + 1}</button>)}</div><div className="persona-portrait">{["65+","IND","CARE"][persona]}</div><h4>{["Active seniors","People protecting independence","Caregivers & families"][persona]}</h4><p>{["Want premium products that support active, outdoor lifestyles and travel.","Need reliable, comfortable and safe solutions that preserve confidence.","Seek trusted brands, transparent guidance and long-term support."][persona]}</p><h3>Market trends</h3>{["Aging populations","Travel and outdoor recreation","Online research and purchase","Technology integration","Higher safety expectations"].map((item,index) => <button key={item} onClick={() => { setTrend(index); go(4); }}>✓ {item}<span>→</span></button>)}</div></div>
    </Slide>

    <Slide id={5} className="white-slide"><SlideTitle number="05" title="Industry Trends" subtitle="The future of mobility is here." />
      <div className="trends-layout"><div><p className="lead">The mobility scooter industry is being reshaped by powerful trends. Consumers expect premium experiences, digital convenience and brands that understand their lifestyle and needs.</p><div className="trend-icons">{industryTrends.map((item,index) => <button className={trend === index ? "active" : ""} key={item.title} onClick={() => setTrend(index)}><span>{item.icon}</span><b>{item.title}</b><p>{item.copy}</p></button>)}</div><div className="trend-focus" aria-live="polite"><span>{industryTrends[trend].icon}</span><div><small>WHY THIS MATTERS</small><h3>{industryTrends[trend].title}</h3><p>{industryTrends[trend].copy} This creates a clear opportunity for Affikim to lead with a connected, customer-centered platform.</p></div></div><blockquote className="image-quote"><span>“</span><p>The brands that win will combine world-class products with world-class digital experiences.</p></blockquote></div><div><div className="old-new"><h3>Digital transformation is no longer optional</h3><p className="old-new-intro">Leading brands are investing in experiences that attract, convert and retain customers.</p><div className="comparison-toggle"><div><b>THE OLD WAY</b><article><span>▤</span><h4>Brochure sites</h4><p>Static product information and dealer handoffs limit growth.</p></article>{["Limited online presence","No digital customer journey","Manual dealer processes"].map(x => <p key={x}>× {x}</p>)}</div><div><b>THE NEW WAY</b><article className="new"><span>▣</span><h4>Connected platform</h4><p>Guidance, portals and data create a continuous relationship.</p></article>{["Digital-first experience","Seamless customer journey","Data-driven dealer success"].map(x => <p key={x}>✓ {x}</p>)}</div></div></div><div className="foundation-callout"><span>★</span><div><h3>AFFIKIM HAS THE FOUNDATION.<br/>DIGITAL WILL UNLOCK THE FUTURE.</h3><p>Affikim can become the most trusted, most chosen and most loved mobility brand in the world.</p></div></div></div></div>
    </Slide>

    <Slide id={6} className="white-slide"><SlideTitle number="06" title="Current Digital State Assessment" subtitle="Where Affikim stands today." />
      <div className="digital-state"><div><p className="lead">Affikim has a strong foundation of premium products and engineering excellence, but the current digital experience functions primarily as a manufacturer brochure and dealer handoff.</p><p>Key capabilities needed to drive growth, engage customers and support dealers are not yet fully connected.</p></div><figure className="live-site-capture"><a href="https://www.afiscooters.com/mobility-scooters/" target="_blank" rel="noreferrer"><img src="/assets/affikim-current-products.png" alt="Affikim official mobility scooters webpage captured from afiscooters.com"/></a><figcaption><span>OFFICIAL LIVE SITE CAPTURE · AUGUST 7, 2026</span><a href="https://www.afiscooters.com/mobility-scooters/" target="_blank" rel="noreferrer">View official page ↗</a></figcaption></figure><div className="website-overview"><b>Current website</b>{["Manufacturer brochure","Product downloads","Dealer locator","No integrated commerce","No customer portal","No dealer portal","No AI advisor"].map((item,index) => <button className={capability === Math.min(index,7) ? "active" : ""} key={item} onClick={() => setCapability(Math.min(index,7))}>○ {item}</button>)}</div></div>
      <div className="capability-row">{[
        ["▣","Website purpose","Manufacturer brochure","A product catalog and company information experience."], ["□","B2C commerce","Not available","No integrated purchasing or quote journey."],
        ["◎","Dealer experience","Dealer handoff","Locator exists; portal and workflow opportunity."], ["○","Customer portal","Not available","No owner account for registration and service."],
        ["✣","AI scooter advisor","Not available","No guided product selection."], ["⌕","Search & SEO","Developing","Content depth and authority opportunity."],
        ["◉","International","Basic","Country and language structure exists."], ["↗","Analytics & data","Validate","Requires measurement access."],
      ].map((item,index) => <button className={capability === index ? "active" : ""} key={item[1]} onClick={() => setCapability(index)}><span>{item[0]}</span><b>{item[1]}</b><strong>{item[2]}</strong><p>{item[3]}</p></button>)}</div>
    </Slide>

    <Slide id={7} className="white-slide"><SlideTitle number="07" title="UX & Website Audit" subtitle="Honest assessment. Clear opportunities." />
      <div className="audit-top"><div><p className="lead">The current website informs, but does not yet behave like a growth engine. The opportunity is to connect discovery, confidence, dealer conversion and ownership.</p><div className="audit-pillars">{[["▣","Information focused"],["⌖","No guided journey"],["□","No integrated commerce"],["○","Limited personalization"],["↗","Content & SEO gap"]].map((item,index) => <button key={item[1]} onClick={() => setSnapshot([0,1,1,0,1][index])}><span>{item[0]}</span><b>{item[1]}</b><small>Inspect evidence →</small></button>)}</div></div><button className="ux-score" onClick={() => setSnapshot(0)}><small>OVERALL UX SCORE</small><div><strong>28</strong>/100</div><b>SELECT TO INSPECT HOMEPAGE EVIDENCE</b></button></div>
      <div className="snapshot-shell"><div className="snapshot-tabs">{currentSiteCaptures.map((item,index) => <button className={snapshot === index ? "active" : ""} key={item.name} onClick={() => setSnapshot(index)}>{item.name}</button>)}</div><div className="snapshot-content"><a className="snapshot-real" href={currentSiteCaptures[snapshot].url} target="_blank" rel="noreferrer"><img src={currentSiteCaptures[snapshot].image} alt={`${currentSiteCaptures[snapshot].name} page on Affikim's official website`}/><span>OFFICIAL LIVE PAGE · OPEN ↗</span></a><div><small>CAPTURED AUGUST 7, 2026</small><h3>{currentSiteCaptures[snapshot].title}</h3><p>{currentSiteCaptures[snapshot].copy}</p><button onClick={() => show("Recommended improvement", currentSiteCaptures[snapshot].recommendation, `Evidence: ${currentSiteCaptures[snapshot].url}`)}>View recommendation →</button></div></div></div>
    </Slide>

    <Slide id={8} className="white-slide"><SlideTitle number="08" title="Customer Journey Audit" subtitle="A journey with gaps—not guidance." />
      <div className="journey-toolbar"><div><button className={!journeyFuture ? "active" : ""} onClick={() => setJourneyFuture(false)}>Current journey</button><button className={journeyFuture ? "active" : ""} onClick={() => setJourneyFuture(true)}>Project Freedom journey</button></div><p>Click a stage to inspect the experience.</p></div>
      <Journey future={journeyFuture} active={journeyStep} setActive={setJourneyStep}/>
      <div className={`journey-detail ${journeyFuture ? "future" : "current"}`}><div><span>{journeyStep + 1}</span><h3>{["Discover","Learn","Choose","Purchase","Get support","Own & engage"][journeyStep]}</h3><p>{journeyFuture ? ["Search, paid and social content lead with aspiration.","Buying guides and video explain products clearly.","Affi AI and comparison create a confident fit.","Quote, financing and dealer booking stay connected.","Customers choose dealer, service or self-service help.","The owner portal turns a sale into a relationship."][journeyStep] : ["Limited tools and fragmented entry points.","Product pages carry most of the education burden.","No guided recommender or comparison journey.","Users leave the site to move forward.","Dealer handoff is the primary route.","No personalized owner account or lifecycle journey."][journeyStep]}</p></div><div>{(journeyFuture ? ["Personalized content","Guided education","Recommendation","Connected conversion","Omnichannel support","Owner ecosystem"] : ["Limited discovery","No guidance","Decision friction","Journey break","External handoff","No portal"]).map((item,index) => <button key={item} onClick={() => setJourneyStep(index)} className={journeyStep === index ? "active" : ""}>{journeyFuture ? "✓" : "!"} {item}</button>)}</div></div>
    </Slide>

    <Slide id={9} className="white-slide"><SlideTitle number="09" title="Dealer Journey Audit" subtitle="Dealers need better tools to sell and serve." />
      <div className="journey-toolbar"><div><button className={!dealerFuture ? "active" : ""} onClick={() => setDealerFuture(false)}>Current experience</button><button className={dealerFuture ? "active" : ""} onClick={() => setDealerFuture(true)}>Future dealer hub</button></div><p>Toggle to reveal the transformed workflow.</p></div>
      <div className="dealer-flow">{["Find products","Get resources","Place orders","Support customers","Service & support","Grow business"].map((item,index) => <button className={dealerStep === index ? "active" : ""} key={item} onClick={() => setDealerStep(index)}><span>{["⌕","▤","□","○","⚙","↗"][index]}</span><b>{item}</b><small>{dealerFuture ? "CONNECTED" : ["MANUAL","FRAGMENTED","NO PORTAL","LIMITED","DECENTRALIZED","NO INSIGHTS"][index]}</small></button>)}</div>
      <div className={`dealer-panel ${dealerFuture ? "future" : "current"}`}><div><small>SELECTED WORKFLOW · STEP {dealerStep + 1}</small><h3>{["Find products","Get resources","Place orders","Support customers","Service & support","Grow business"][dealerStep]}</h3><p className="dealer-step-copy">{(dealerFuture ? ["Intelligent search, live configurations and comparison surface the right product instantly.","One permissioned library delivers current manuals, pricing, images and training.","Availability, quotes, orders and status live in one connected workflow.","Product guidance and customer history help dealers respond with confidence.","Warranty, parts and technical cases stay visible from submission through resolution.","Leads, co-op campaigns and performance insights show dealers where to focus."] : ["Dealers search the same public pages as customers and reconcile product details manually.","Resources are collected through separate requests, email threads and back-and-forth.","Orders rely on manual entry with limited availability or status visibility.","Dealers have limited product education and no connected customer context.","There is no single service workspace for warranty, parts and technical support.","Marketing assets and performance insight are fragmented or unavailable."])[dealerStep]}</p><div className="workflow-tags">{(dealerFuture ? ["Self-service","Real-time data","Shared customer view"] : ["Time intensive","Low visibility","Manual handoff"]).map(item => <span key={item}>{dealerFuture ? "✓" : "!"} {item}</span>)}</div></div>{dealerFuture ? <PortalPreview compact/> : <div className="manual-process">{["Search public site","Request by email","Check availability","Place manual order","Request materials"].map((item,index) => <span className={Math.min(dealerStep,4) === index ? "active" : ""} key={item}>{item}</span>)}</div>}</div>
    </Slide>

    <Slide id={10} className="white-slide"><SlideTitle number="10" title="SEO Audit & Opportunity" subtitle="Clear gaps. Significant growth potential." />
      <div className="seo-header"><p>Affikim has a strong product foundation, but digital authority depends on technical health, content depth, internal structure and earned references.</p><div><b>Public website</b><span>afiscooters.com</span><b>Primary market</b><span>United States</span><b>Data status</b><span>Verification required</span></div></div>
      <div className="seo-metrics">{[["62","SEO health","Directional"],["2.2K","Organic traffic","Supplied estimate"],["1.4K","Ranking keywords","Supplied estimate"],["1.2K","Referring domains","Supplied estimate"],["26","Domain authority","Supplied estimate"]].map((item,index) => <button className={seoView === (["traffic","traffic","keywords","authority","authority"] as const)[index] ? "active" : ""} key={item[1]} onClick={() => setSeoView((["traffic","traffic","keywords","authority","authority"] as const)[index])}><strong>{item[0]}</strong><b>{item[1]}</b><small>{item[2]} · Inspect →</small></button>)}</div>
      <div className="seo-dashboard"><div className="seo-tabs">{(["traffic","authority","keywords"] as const).map(item => <button className={seoView === item ? "active" : ""} key={item} onClick={() => setSeoView(item)}>{item}</button>)}</div><div className="seo-chart"><div className="chart-bars">{(seoView === "traffic" ? [18,96,60,74,42,28] : seoView === "authority" ? [26,72,64,70,45,58] : [24,92,70,84,46,55]).map((height,index) => <button className={competitor === index ? "active" : ""} style={{ height: `${height}%` }} key={competitors[index]?.name || index} onClick={() => setCompetitor(index)}><span>{height}</span><i>{competitors[index]?.name || "Drive"}</i></button>)}</div></div><div className="seo-opportunities"><h3>Content gap opportunities</h3>{seoKeywords.map((item,index) => <button className={selectedKeyword === index ? "active" : ""} key={item[0]} onClick={() => { setSelectedKeyword(index); setSeoView("keywords"); }}><span>{item[0]}</span><i><b style={{width:`${item[2]}%`}}/></i><small>{item[1]}</small></button>)}<div className="keyword-focus"><small>SELECTED OPPORTUNITY</small><b>{seoKeywords[selectedKeyword][0]}</b><p>{seoKeywords[selectedKeyword][1]} intent · Priority {seoKeywords[selectedKeyword][2]}/100</p><span>Build a dedicated landing page, supporting guide and dealer/local path around this topic.</span></div></div></div>
    </Slide>

    <Slide id={11} className="white-slide"><SlideTitle number="11" title="Detailed SEO Analysis & Gaps" subtitle="Where we are. Where we can win." />
      <div className="seo-detail-grid"><Panel title="Technical SEO audit"><Checklist items={["Crawlability","Indexability","Mobile usability","HTTPS / security","XML sitemap","Robots.txt","Site speed","Structured data","Meta titles","Internal linking","Image optimization"]}/></Panel><Panel title="Content depth analysis"><div className="donut-large"><span>164<small>Indexed pages</small></span></div>{[["Product pages","33%"],["Category pages","17%"],["Informational","13%"],["Dealer / locator","9%"],["Other","28%"]].map(item => <p className="legend-row" key={item[0]}><span>{item[0]}</span><b>{item[1]}</b></p>)}</Panel><Panel title="Competitor keyword gap"><div className="venn"><i/><i/><i/><strong>210</strong></div><div className="gap-numbers"><p><b>1.4K</b> Affikim ranks</p><p><b>3.2K</b> shared competitor set</p><p><b>1.1K</b> commercial gap</p><p><b>760</b> local gap</p></div></Panel><Panel title="Top keyword opportunities" wide><div className="keyword-table"><b>Keyword</b><b>Intent</b><b>Priority</b>{seoKeywords.map(item => <><span key={`${item[0]}-k`}>{item[0]}</span><span key={`${item[0]}-i`}>{item[1]}</span><span key={`${item[0]}-p`}><i style={{width:`${item[2]}%`}}/></span></>)}</div></Panel><Panel title="Backlink & authority analysis"><div className="horizontal-bars">{[["Pride",93],["WHILL",82],["Golden",67],["Drive",52],["Affikim",24]].map(item => <p key={item[0]}><span>{item[0]}</span><i><b style={{width:`${item[1]}%`}}/></i><strong>{item[1]}</strong></p>)}</div></Panel></div>
      <div className="action-plan"><b>90-DAY PRIORITY PLAN</b>{[["1","Technical optimization"],["2","Content expansion"],["3","Authority building"],["4","Dealer & local SEO"],["5","Measurement & growth"]].map((item,index) => <button key={item[0]} onClick={() => { setPhase(index); go(16); }}><span>{item[0]}</span>{item[1]} · Open roadmap →</button>)}</div>
    </Slide>

    <Slide id={12} className="white-slide"><SlideTitle number="12" title="Competitor SEO Benchmark" subtitle="Learn from leaders. Outrank them." />
      <div className="competitor-selector">{competitors.map((item,index) => <button className={competitor === index ? "active" : ""} key={item.name} onClick={() => setCompetitor(index)}>{item.name}</button>)}</div>
      <div className="competitor-focus"><div><small>SELECTED BRAND</small><h3>{competitors[competitor].name}</h3><strong>{competitors[competitor].score}<span>/100 directional score</span></strong><dl><dt>Traffic position</dt><dd>{competitors[competitor].traffic}</dd><dt>Keyword visibility</dt><dd>{competitors[competitor].keywords}</dd><dt>Authority</dt><dd>{competitors[competitor].authority}</dd></dl></div><div><h3>Core strength</h3><p>{competitors[competitor].strength}</p><h3>Digital weakness</h3><p>{competitors[competitor].weakness}</p><a className="external-analysis" href={competitors[competitor].url} target="_blank" rel="noreferrer">Open official competitor website ↗</a></div><div className="radar"><i/><i/><i/><span>{competitors[competitor].name}</span></div></div>
      <div className="benchmark-table"><div className="row head"><b>Brand</b><b>Digital experience</b><b>Commerce</b><b>Product guidance</b><b>Dealer ecosystem</b><b>Content depth</b></div>{competitors.map((item,index) => <button className={`row ${competitor === index ? "active" : ""}`} key={item.name} onClick={() => setCompetitor(index)}><b>{item.name}</b>{[0,1,2,3,4].map((_,metric) => <span key={metric}>{"★".repeat(Math.max(1,Math.min(5,Math.round((item.score + metric*4)/20))))}<i>{"☆".repeat(5-Math.max(1,Math.min(5,Math.round((item.score + metric*4)/20))))}</i></span>)}</button>)}</div>
    </Slide>

    <Slide id={13} className="white-slide"><SlideTitle number="13" title="The Website Vision" subtitle="Two finalist directions. One premium digital growth platform." />
      <div className="vision-mode" role="tablist" aria-label="Website vision views"><button className={visionMode === "concepts" ? "active" : ""} onClick={() => setVisionMode("concepts")}>Website concepts</button><button className={visionMode === "comparison" ? "active" : ""} onClick={() => setVisionMode("comparison")}>Current vs. future</button></div>
      {visionMode === "concepts" ? <div className="concept-gallery">
        <div className="concept-tabs">{websiteConcepts.map((item,index) => <button className={concept === index ? "active" : ""} key={item.name} onClick={() => setConcept(index)}><span>{String(index + 1).padStart(2,"0")}</span><b data-edit>{item.name}</b><small>{item.tag}</small>{item.preferred && <em>Preferred</em>}</button>)}</div>
        <div className="concept-stage"><img key={websiteConcepts[concept].image} src={websiteConcepts[concept].image} alt={`${websiteConcepts[concept].name} Affikim website concept`}/><div><span>DESIGN CONCEPT {String(concept + 1).padStart(2,"0")}</span><b>{websiteConcepts[concept].name}</b><a href={websiteConcepts[concept].image} target="_blank" rel="noreferrer">Open full concept ↗</a></div></div>
      </div> : <div className="reveal-stage"><div className="before" style={{clipPath:`inset(0 ${100-reveal}% 0 0)`}}><label>PROJECT FREEDOM CONCEPT</label><WebsiteMock future/></div><div className="after"><label>OFFICIAL CURRENT WEBSITE · AUG 7, 2026</label><img className="current-live-compare" src="/assets/affikim-current-products.png" alt="Current official Affikim mobility scooters webpage"/></div><input aria-label="Drag to compare current and future website" type="range" min="8" max="92" value={reveal} onChange={e => setReveal(+e.target.value)}/><i style={{left:`${reveal}%`}}><span>↔</span></i></div>}
      <div className="vision-features">{[["✣","Immersive storytelling"],["⌕","Guided product finder"],["⇄","Model comparison"],["⌖","Intelligent dealer routing"],["◎","Personalized journeys"],["↗","Measured conversion"]].map((item,index) => <button key={item[1]} onClick={() => go([12,13,13,7,14,17][index])}><span>{item[0]}</span>{item[1]}<small>Open module →</small></button>)}</div>
    </Slide>

    <Slide id={14} className="product-slide"><SlideTitle number="14" title="Interactive Product Experience" subtitle="Every scooter explained through the life it enables." />
      <div className="product-explorer"><div className="product-tabs">{products.map((item,index) => <button className={product === index ? "active" : ""} key={item.name} onClick={() => { setProduct(index); setProductFeature(`${item.name} selected. Choose an attribute to explore the rider benefit.`); }}><span>{String(index+1).padStart(2,"0")}</span>{item.name}</button>)}</div><div className="product-copy"><small>{products[product].type}</small><h2>{products[product].name}</h2><p>{products[product].copy}</p><div>{products[product].stats.map((stat,index) => <button className={productFeature.startsWith(stat) ? "active" : ""} key={stat} onClick={() => setProductFeature(`${stat}: ${["This configuration is designed to improve stability and rider confidence.","This capability supports longer, more independent journeys.","This feature is presented as part of the model’s comfort and everyday-use story."][index % 3]}`)}>{stat}</button>)}</div><div className="product-feature-detail" aria-live="polite">{productFeature}</div><button className="primary-action" onClick={() => setProductFeature(`Configurator opened for ${products[product].name}: choose seating, canopy, storage, safety accessories and dealer fulfillment preferences.`)}>Configure this model →</button></div><div className="product-visual"><div className="orbit o1"/><div className="orbit o2"/><img key={products[product].image} src={products[product].image} alt={products[product].name}/><span>Select a model and attributes</span></div></div>
    </Slide>

    <Slide id={15} className="white-slide"><SlideTitle number="15" title="Connected Ecosystem" subtitle="One platform. Every relationship." />
      <div className="portal-switch"><button className={portal === "dealer" ? "active" : ""} onClick={() => setPortal("dealer")}>Dealer portal</button><button className={portal === "owner" ? "active" : ""} onClick={() => setPortal("owner")}>Customer portal</button></div><PortalPreview owner={portal === "owner"}/>
    </Slide>

    <Slide id={16} className="ai-slide dark-slide"><SlideTitle number="16" title="Affi AI" subtitle="Guided discovery that listens first." />
      <div className="ai-layout"><div><h3>From “I’m not sure”<br/>to “This is the one.”</h3><p>An intelligent mobility guide translates lifestyle needs into product recommendations, education and qualified dealer handoffs.</p><div className="ai-prompts">{["I need long-range outdoor comfort","Which model fits tighter spaces?","We want a scooter for two people"].map(item => <button key={item} onClick={() => sendAi(item)}>{item}<span>→</span></button>)}</div></div><div className="ai-phone"><header><span>A</span><div><b>Affi</b><small>YOUR MOBILITY GUIDE · ONLINE</small></div></header><div className="ai-messages">{aiMessages.map((message,index) => <p className={message.role} key={index}>{message.text}</p>)}</div><form onSubmit={event => { event.preventDefault(); sendAi(); }}><input value={aiInput} onChange={e => setAiInput(e.target.value)} placeholder="Ask Affi anything…"/><button>↑</button></form></div></div>
    </Slide>

    <Slide id={17} className="white-slide"><SlideTitle number="17" title="Implementation Roadmap" subtitle="A proven process. One team. Clear momentum." />
      <div className="roadmap">{[
        ["01","Discovery","Weeks 1–2","Research, analytics and stakeholder alignment."],["02","Strategy","Weeks 3–4","Positioning, architecture and measurement plan."],
        ["03","Experience","Weeks 5–8","UX, design system, content and prototypes."],["04","Build","Weeks 9–16","Website, portals, integrations and AI."],
        ["05","Validate","Weeks 17–18","Accessibility, performance and user testing."],["06","Launch","Week 19","Migration, training and go-to-market."],
        ["07","Optimize","Ongoing","Measure, learn and compound growth."],
      ].map((item,index) => <button className={phase === index ? "active" : ""} key={item[0]} onClick={() => setPhase(index)}><span>{item[0]}</span><i>{["⌕","◎","◇","▣","✓","↗","⌁"][index]}</i><b>{item[1]}</b><small>{item[2]}</small></button>)}</div>
      <div className="phase-detail"><div><small>ACTIVE PHASE</small><h3>{["Discovery & alignment","Strategic foundation","Experience design","Platform build","Validation & readiness","Launch & adoption","Continuous growth"][phase]}</h3><p>{["Inventory the current ecosystem, connect data, interview stakeholders and establish measurable success criteria.","Define audiences, journeys, content model, technical architecture and governance.","Prototype the full customer, dealer and owner experience before development.","Deliver modular website, portal, AI and integration capabilities in tested increments.","Verify accessibility, speed, SEO, analytics and usability across markets and devices.","Prepare content, teams, dealers and campaigns for a confident market release.","Use real behavior and business outcomes to prioritize ongoing improvements."][phase]}</p></div><div className="phase-deliverables">{["Executive alignment","Validated requirements","Working prototype","Measurement plan"].map((item,index) => <span key={item}>✓ {phase > index ? item.replace("Working","Approved") : item}</span>)}</div></div>
    </Slide>

    <Slide id={18} className="white-slide"><SlideTitle number="18" title="Interactive ROI Model" subtitle="Replace assumptions with Affikim’s data and see the business case update instantly." />
      <div className="roi-layout"><div className="sliders"><Range label="Monthly qualified visitors" value={visitors} min={5000} max={100000} step={1000} set={setVisitors}/><Range label="Current conversion rate" value={conversion} min={.5} max={5} step={.1} suffix="%" set={setConversion}/><Range label="Average customer value" value={orderValue} min={2500} max={15000} step={100} prefix="$" set={setOrderValue}/><Range label="Projected conversion lift" value={lift} min={0} max={100} step={1} suffix="%" set={setLift}/></div><div className="roi-results"><small>12-MONTH PLANNING MODEL</small><div><span>Projected revenue run rate</span><strong>${annualRevenue.toLocaleString()}</strong></div><div><span>Incremental revenue opportunity</span><strong>${incrementalRevenue.toLocaleString()}</strong></div><div className="roi-mini"><p><b>{Math.round(visitors*12*(conversion/100)).toLocaleString()}</b> baseline conversions</p><p><b>{Math.round(visitors*12*(conversion/100)*(1+lift/100)).toLocaleString()}</b> projected conversions</p></div><p className="model-note">This is an editable scenario model—not a guarantee. Connect verified traffic, conversion, margins and close-rate data during discovery.</p></div></div>
    </Slide>

    <Slide id={19} className="white-slide"><SlideTitle number="19" title="Investment Options" subtitle="Flexible engagement models aligned to the pace of transformation." />
      <div className="investment-plans">{[
        ["Foundation","$85K","Brand and website core",["Strategy & research","Website redesign","Core SEO foundation","Social media & advocate strategy","Analytics setup"]],
        ["Growth","$145K","Connected growth engine",["Everything in Foundation","Dealer portal + Affi AI","Advanced SEO program","Ongoing social media management","Brand tester & advocate program"]],
        ["Transformation","$245K","Complete ecosystem",["Everything in Growth","Customer portal + commerce","CRM & marketing automation","Creator / tester community hub","Ongoing social, advocacy & reporting"]],
      ].map((item,index) => <button className={`${plan === index ? "selected" : ""} ${index === 1 ? "recommended" : ""}`} key={String(item[0])} onClick={() => setPlan(index)}>{index === 1 && <label>RECOMMENDED</label>}<small>{item[0]}</small><strong data-edit>{item[1]}</strong><p>{item[2] as string}</p><ul>{(item[3] as string[]).map(feature => <li key={feature}>✓ {feature}</li>)}</ul><span>{plan === index ? "Selected" : "Select plan"} →</span></button>)}</div>
      <div className="investment-detail"><div><small>SELECTED PATH</small><h3>{["Build the foundation","Launch Project Freedom","Lead the category"][plan]}</h3><p>{["Create the strategic, brand and customer-facing digital core, including the social and advocate program blueprint.","Connect customer acquisition, AI guidance and dealer enablement with ongoing channel management and an active tester/advocate program.","Build the complete customer, dealer and data ecosystem, supported by continuous social content, creator activation, advocacy and performance reporting."][plan]}</p></div><div className="ongoing-services"><b>ONGOING GROWTH SERVICES</b><span>Social strategy & publishing</span><span>Community management</span><span>Product testers & brand advocates</span><span>Creator content & monthly reporting</span></div><a href={`mailto:hello@sparkdigital.com?subject=Project%20Freedom%20—%20${["Foundation","Growth","Transformation"][plan]}`}>Discuss this investment →</a></div>
    </Slide>

    <Slide id={20} className="final-slide dark-slide"><div className="mountains"/><div className="cover-shade"/><div className="final-copy"><span className="overline">THE NEXT CHAPTER</span><h2 data-edit>The Future of Mobility<br/>Starts Here.</h2><p data-edit>Affikim built the vehicle for freedom. Together, we’ll build the digital experience that takes it everywhere.</p><div><a href="/mobility">Open Live Demo <span>→</span></a><button onClick={() => { window.location.href = "/intel"; }}>Open AFI Intel</button><button onClick={() => go(0)}>Return to beginning</button></div></div><img src="/assets/afiscooter-s4.png" alt="Afiscooter S4"/><footer><b>SPARK DIGITAL</b><span>PROJECT FREEDOM™</span><span>Confidential · August 2026</span></footer></Slide>

    {detail && <aside className="insight-drawer" role="dialog" aria-label={`${detail.title} supporting detail`}><button className="drawer-close" onClick={() => setDetail(null)} aria-label="Close supporting detail">×</button><small>SUPPORTING DETAIL</small><h3>{detail.title}</h3><p>{detail.body}</p>{detail.note && <div className="drawer-note">ⓘ {detail.note}</div>}<div className="drawer-actions"><button onClick={() => { setEditMode(true); setDetail(null); }}>Edit this content</button><button onClick={() => setDetail(null)}>Continue presentation →</button></div></aside>}
  </main>;
}

function Slide({ id, className = "", children }: { id: number; className?: string; children: React.ReactNode }) {
  const showDataFooter = id >= 3 && id <= 12;
  return <section id={`slide-${id}`} className={`slide ${className}`} data-slide={id}>
    <div className="page-number">{String(id).padStart(2,"0")}</div>
    {children}
    {showDataFooter && <footer className="data-footer" aria-label="Project Freedom slide footer">
      <div className="footer-brand"><span className="spark-mark">✣</span><b>SPARK<small>DIGITAL</small></b></div>
      <div className="footer-project"><strong>PROJECT FREEDOM™</strong><span>Enterprise Digital Transformation Proposal</span></div>
      <div className="footer-fact"><i>◫</i><b>{id >= 10 ? "SEO & DIGITAL AUDIT" : "PROJECT INTELLIGENCE"}</b><span>{id >= 10 ? "Search, content and competitor analysis" : "Interactive executive proposal"}</span></div>
      <div className="footer-fact"><i>◉</i><b>{id >= 10 ? "AUDIT STATUS" : "WORKING MODEL"}</b><span>{id >= 10 ? "Validate with connected data" : "Editable assumptions"}</span></div>
      <div className="footer-affikim"><b>AFIKIM</b><small>ELECTRIC VEHICLES</small></div>
    </footer>}
  </section>;
}
function SlideTitle({ number, title, subtitle }: { number: string; title: string; subtitle: string }) { return <header className="slide-title"><span>{number}</span><h2 data-edit>{title}</h2><p data-edit>{subtitle}</p></header>; }
function Panel({ title, wide = false, children }: { title: string; wide?: boolean; children: React.ReactNode }) { return <article className={`panel ${wide ? "wide" : ""}`}><h3>{title}</h3><div>{children}</div></article>; }
function Checklist({ items }: { items: string[] }) { return <div className="checklist">{items.map((item,index) => <p key={item}><span className={index > 5 ? "warn" : "good"}>{index > 5 ? "!" : "✓"}</span>{item}<b>{index > 5 ? (index === 7 ? "Partial" : "Improve") : "Good"}</b></p>)}</div>; }

function Journey({ future, active, setActive }: { future: boolean; active: number; setActive: (n: number) => void }) {
  const stages = [["⌕","Discover"],["▤","Learn"],["□","Choose"],["▣","Purchase"],["⌖","Get support"],["○","Own & engage"]];
  return <div className={`journey-map ${future ? "future" : "current"}`}>{stages.map((stage,index) => <button className={active === index ? "active" : ""} key={stage[1]} onClick={() => setActive(index)}><span>{stage[0]}</span>{index < 5 && <i>·····</i>}<b>{index + 1} {stage[1]}</b><small>{future ? ["Inspire","Educate","Guide","Convert","Support","Retain"][index] : ["Limited","Inform","Unguided","External","Handoff","Missing"][index]}</small></button>)}</div>;
}

function WebsiteMock({ current = false, future = false, mode = 0 }: { current?: boolean; future?: boolean; mode?: number }) {
  if (future) return <div className="website-mock future-site"><header><b>AFIKIM</b><span>Explore scooters　Stories　Support　Find a dealer</span></header><div><small>ENGINEERED FOR LIFE</small><h3>Freedom<br/>to go <em>farther.</em></h3><p>Find the scooter built for your journey.</p><button>Find your freedom →</button><img src="/assets/afiscooter-s4.png" alt="S4"/></div></div>;
  return <div className={`website-mock current-site mode-${mode}`}><header><b>AFIKIM</b><span>Products　Accessories　Support　Dealer</span></header><div><small>{["THE CONFIDENT CHOICE","MOBILITY SCOOTERS","AFISCOOTER S4","FIND A DEALER","MANUALS & SUPPORT","CONTACT US"][mode]}</small><h3>{["Safe. Comfortable. Reliable.","Explore our scooters","Outdoor heavy-duty","Your nearest provider","Product resources","How can we help?"][mode]}</h3>{mode === 0 && <img src="/assets/afiscooter-s4.png" alt="S4"/>}{mode === 1 && <div className="mini-products">{["/assets/afiscooter-s3.png","/assets/afiscooter-c4.png","/assets/afiscooter-se.png"].map(x => <img src={x} key={x} alt="Product"/>)}</div>}{mode === 2 && <img src="/assets/afiscooter-s4.png" alt="S4"/>}{mode === 3 && <div className="map-dots">⌖　⌖　⌖　⌖</div>}{mode === 4 && <div className="manual-lines">▤ User manual　↓<br/>▤ Service manual　↓<br/>▤ Warranty　↓</div>}{mode === 5 && <div className="form-lines">Full name<br/>Email address<br/>Message</div>}<button>{mode === 3 ? "Search" : "Learn more"}</button></div></div>;
}

function PortalPreview({ owner = false, compact = false }: { owner?: boolean; compact?: boolean }) {
  return <div className={`portal-preview ${compact ? "compact" : ""}`}><aside><b>AFIKIM<em>ONE</em></b>{(owner ? ["Dashboard","My scooter","Orders","Warranty","Service","Accessories","Documents","Support"] : ["Dashboard","Leads","Inventory","Orders","Warranty","Training","Marketing","Performance"]).map((item,index) => <span className={index === 0 ? "active" : ""} key={item}>□ {item}</span>)}</aside><div><header><div><small>{owner ? "OWNER EXPERIENCE" : "DEALER COMMAND CENTER"}</small><h3>{owner ? "Welcome back, John." : "Good morning, Summit Mobility."}</h3></div><button>{owner ? "Get support" : "+ Create order"}</button></header><div className="portal-cards">{(owner ? [["My scooter","C4"],["Next service","120 days"],["Warranty","Active"],["Resources","24"]] : [["New leads","128"],["Active orders","45"],["Units in stock","312"],["Revenue YTD","$1.2M"]]).map(item => <article key={item[0]}><small>{item[0]}</small><strong>{item[1]}</strong><span>↗ Updated</span></article>)}</div><div className="portal-bottom"><article><b>{owner ? "Ownership timeline" : "Lead performance"}</b><div className="line-graph"><i/><i/><i/><i/><i/><i/><i/><i/></div></article><article><b>{owner ? "Recommended resources" : "Top models"}</b>{["C4 · 32%","S4 · 24%","S3 · 19%","SE · 16%"].map(x => <p key={x}>{x}</p>)}</article><article><b>{owner ? "Quick actions" : "Lead sources"}</b><div className="portal-donut"/></article></div></div></div>;
}

function Range({ label, value, min, max, step, set, prefix = "", suffix = "" }: { label: string; value: number; min: number; max: number; step: number; set: (n: number) => void; prefix?: string; suffix?: string }) { return <label className="range"><span>{label}<b>{prefix}{value.toLocaleString()}{suffix}</b></span><input type="range" min={min} max={max} step={step} value={value} onChange={event => set(+event.target.value)}/></label>; }
