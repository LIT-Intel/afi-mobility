"use client";

import { ComponentProps, FormEvent, useMemo, useState } from "react";
import { dealers, products } from "../demo/data";
import { useDemoStore } from "../demo/store";
import AffiAi from "./AffiAi";
import styles from "./mobility.module.css";
import motion from "./motion.module.css";

const familyOptions = ["All", "S Series", "C Series", "SE Series"] as const;

type InfoDetail = { eyebrow: string; title: string; body: string; bullets: string[] };

function Link(props: ComponentProps<"a">) { return <a {...props}/>; }

const supportDetails: Record<string, InfoDetail> = {
  "Product manuals": { eyebrow: "OWNER LIBRARY", title: "Product manuals", body: "Choose an Afiscooter family to view the correct owner, safety and charging resources.", bullets: ["S Series owner and safety guides", "C Series setup and maintenance guides", "SE Series travel and charging guide"] },
  "Warranty resources": { eyebrow: "OWNERSHIP PROTECTION", title: "Warranty resources", body: "A guided warranty center keeps coverage details, registration and claim preparation in one place.", bullets: ["Two-year limited warranty overview", "Digital product registration", "Dealer-assisted claim preparation"] },
  "Service & maintenance": { eyebrow: "AUTHORIZED SERVICE", title: "Service & maintenance", body: "Connect with trained service partners and keep your scooter performing at its best.", bullets: ["Preventive maintenance schedule", "Battery and tire care", "Authorized service appointment request"] },
  "Contact support": { eyebrow: "AFI OWNER CARE", title: "Contact support", body: "Start a support case with the model, serial number and issue already organized for the service team.", bullets: ["Product and technical support", "Parts and accessory guidance", "Dealer and service escalation"] },
};

export default function MobilityDemo() {
  const [family, setFamily] = useState<(typeof familyOptions)[number]>("All");
  const [selected, setSelected] = useState(products[0]);
  const [dealerQuery, setDealerQuery] = useState("");
  const [showDealerForm, setShowDealerForm] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [submitted, setSubmitted] = useState("");
  const [syncStatus, setSyncStatus] = useState<"syncing" | "synced" | "demo">("demo");
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState<InfoDetail | null>(null);
  const { submitApplication } = useDemoStore();

  const filtered = family === "All" ? products : products.filter(item => item.family === family);
  const dealerResults = useMemo(() => dealerQuery.trim() ? dealers : dealers.slice(0, 2), [dealerQuery]);

  async function submitDealer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const application = submitApplication({
      company: String(form.get("company") || "Atlanta Mobility Solutions"),
      contact: String(form.get("contact") || "Jordan Ellis"),
      email: String(form.get("email") || "jordan@demo.example"),
      phone: String(form.get("phone") || "(404) 555-0188"),
      territory: String(form.get("territory") || "Greater Atlanta"),
      locations: String(form.get("locations") || "1"),
      capability: String(form.get("capability") || "Showroom, delivery and service"),
    });
    setSubmitted(application.id);
    setFormStep(3);
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (supabaseUrl && publishableKey) {
      setSyncStatus("syncing");
      try {
        const response = await fetch(`${supabaseUrl}/rest/v1/dealer_applications`, {
          method: "POST",
          headers: { apikey: publishableKey, Authorization: `Bearer ${publishableKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
          body: JSON.stringify({ application_number: application.id, company_name: application.company, contact_name: application.contact, email: application.email, phone: application.phone, territory: application.territory, location_count: Number(application.locations), service_capability: application.capability, status: "NEW", source: "website" }),
        });
        setSyncStatus(response.ok ? "synced" : "demo");
      } catch { setSyncStatus("demo"); }
    }
  }

  return <main className={styles.site}>
    <header className={styles.header}>
      <a href="/mobility" className={styles.brand} aria-label="AFI Mobility home"><span className={styles.brandMark}>AFI</span><b>AFIKIM<small>ELECTRIC VEHICLES</small></b></a>
      <button className={styles.menuButton} onClick={() => setMenuOpen(value => !value)} aria-expanded={menuOpen}>Menu</button>
      <nav className={menuOpen ? styles.open : ""}>
        <a href="#products">Scooters</a><a href="#engineering">Why Affikim</a><a href="#dealers">Dealers</a><a href="/distributors">Distributor login</a><a href="#support">Support</a>
      </nav>
      <div className={styles.headerActions}><button aria-label="Search" onClick={() => setDetail({eyebrow:"AFI MOBILITY SEARCH",title:"Find what moves you.",body:"Use the product range, dealer network and owner resources to move directly to the right next step.",bullets:["Compare all seven Afiscooter models","Locate an authorized dealer","Open manuals, warranty and service resources"]})}>Search</button><a href="/intel">Dealer login</a></div>
    </header>

    <section className={`${styles.hero} ${motion.heroMotion}`}>
      <div className={styles.heroGrid}/><div className={`${styles.heroGlow} ${motion.pulse}`}/>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>Premium mobility. Built for life.</span>
        <h1>FREEDOM<br/><em>REDEFINED.</em></h1>
        <p>Performance without compromise. Comfort without limits. Affikim engineers mobility for people who refuse to slow down.</p>
        <div className={styles.heroButtons}><a className={styles.primary} href="#products">Explore scooters <span>→</span></a><a className={styles.secondary} href="#dealers">Find a dealer</a></div>
        <div className={styles.heroTrust}><span><b>45+</b> years engineering</span><span><b>70+</b> countries served</span><span><b>365</b> days of freedom</span></div>
      </div>
      <div className={styles.heroProduct}><div className={`${styles.speedLines} ${motion.drift}`}/><img className={motion.floatProduct} src="/assets/afiscooter-s4.png" alt="Afiscooter S4 mobility scooter"/><span className={styles.modelTag}>AFISCOOTER S4<small>Flagship outdoor performance</small></span></div>
      <div className={styles.scrollCue}>Scroll to explore <span>↓</span></div>
    </section>

    <section className={`${styles.performanceBar} ${motion.rise}`} aria-label="Affikim performance principles">
      {[['01','All-terrain confidence'],['02','Premium orthopedic comfort'],['03','Engineered durability'],['04','Worldwide support']].map(item => <div key={item[0]}><span>{item[0]}</span><b>{item[1]}</b></div>)}
    </section>

    <section id="products" className={styles.productsSection}>
      <div className={styles.sectionHead}><div><span className={styles.blueEyebrow}>THE RANGE</span><h2>Built for every kind of freedom.</h2></div><p>Compare product families and explore the platform that best matches the life you want to lead.</p></div>
      <div className={styles.familyTabs}>{familyOptions.map(option => <button className={family === option ? styles.active : ""} onClick={() => setFamily(option)} key={option}>{option}</button>)}</div>
      <div className={styles.productGrid}>{filtered.map(item => <button className={`${styles.productCard} ${motion.reveal} ${selected.id === item.id ? styles.selected : ""}`} key={item.id} onClick={() => setSelected(item)}><span>{item.family}</span><img src={item.image} alt={item.model}/><div><h3>{item.model}</h3><p>{item.position}</p><b>Explore model <i>→</i></b></div></button>)}</div>
    </section>

    <section id="selected-model" className={styles.productFocus}>
      <div className={styles.focusVisual}><span>{selected.family}</span><img key={selected.image} src={selected.image} alt={selected.model}/><div className={styles.orbit}/></div>
      <div className={styles.focusCopy}><span className={styles.blueEyebrow}>SELECTED PLATFORM</span><h2>{selected.model}</h2><h3>{selected.fit}</h3><p>{selected.position} Every surface, control and support point is considered around rider confidence.</p><ul>{selected.capabilities.map(item => <li key={item}><span>+</span>{item}</li>)}</ul><div><button className={styles.primary} onClick={() => document.getElementById("dealers")?.scrollIntoView({behavior:"smooth"})}>Find this model nearby</button><button className={styles.textButton} onClick={() => setDetail({eyebrow:selected.family.toUpperCase(),title:`Request ${selected.model} information`,body:`A mobility specialist can prepare availability, configuration and local service options for the ${selected.model}.`,bullets:[...selected.capabilities,"Local dealer consultation"]})}>Request information →</button></div></div>
    </section>

    <section id="engineering" className={styles.engineering}>
      <div className={styles.engineeringCopy}><span className={styles.blueEyebrow}>THE AFFIKIM DIFFERENCE</span><h2>Engineering you can feel.</h2><p>Affikim has spent more than four decades turning mechanical precision into everyday independence. The result is not simply transportation. It is confidence, built into every journey.</p><div className={styles.engineeringStats}><div><b>1978</b><span>Founded in Kibbutz Afikim</span></div><div><b>45+</b><span>Years of mobility expertise</span></div><div><b>Global</b><span>Dealer and support network</span></div></div></div>
      <div className={styles.engineeringPanel}>{[{n:'01',t:'Stability',d:'Purpose-built frames and suspension for composed handling.'},{n:'02',t:'Comfort',d:'Ergonomic seating developed for long, confident days.'},{n:'03',t:'Durability',d:'Engineering decisions made for years, not seasons.'},{n:'04',t:'Support',d:'A dealer-led ownership experience that stays close.'}].map(item => <article key={item.n}><span>{item.n}</span><div><h3>{item.t}</h3><p>{item.d}</p></div></article>)}</div>
    </section>

    <section id="dealers" className={styles.dealersSection}>
      <div className={styles.dealerIntro}><span className={styles.blueEyebrow}>AUTHORIZED DEALER NETWORK</span><h2>Freedom is closer than you think.</h2><p>Meet with an authorized mobility specialist for product guidance, a personal assessment and ongoing local support.</p><label><span>⌖</span><input value={dealerQuery} onChange={event => setDealerQuery(event.target.value)} placeholder="Enter ZIP code or city"/><button onClick={() => setDealerQuery(dealerQuery || "30339")}>Search</button></label></div>
      <div className={styles.dealerResults}>{dealerResults.map((dealer,index) => <article key={dealer.name}><div><span>{String(index+1).padStart(2,'0')}</span><b>Authorized dealer</b></div><h3>{dealer.name}</h3><p>{dealer.city} · {dealer.distance}</p><small>{dealer.specialty}</small><footer><a href={`tel:${dealer.phone}`}>Call dealer</a><button onClick={() => setDetail({eyebrow:"AUTHORIZED DEALER",title:dealer.name,body:`${dealer.city} · ${dealer.distance}. Call ${dealer.phone} to schedule a personal product assessment.`,bullets:[dealer.specialty,"Showroom consultation by appointment","Delivery, setup and owner orientation"]})}>Directions ↗</button></footer></article>)}</div>
    </section>

    <section className={styles.partnerSection}>
      <div><span>DEALER PARTNERSHIP</span><h2>Build the future of mobility with us.</h2><p>Join a premium mobility brand with proven engineering, distinctive products and a commitment to dealer success.</p></div><button onClick={() => { setShowDealerForm(true); setFormStep(1); setSubmitted(""); setSyncStatus("demo"); }}>Become an authorized dealer <span>→</span></button>
    </section>

    <section id="support" className={styles.supportSection}><div><span className={styles.blueEyebrow}>OWNER SUPPORT</span><h2>Support that moves with you.</h2></div><div className={styles.supportCards}>{Object.keys(supportDetails).map((item,index) => <button key={item} onClick={() => setDetail(supportDetails[item])}><span>{String(index+1).padStart(2,'0')}</span><b>{item}</b><i>→</i></button>)}</div></section>

    <footer className={styles.footer}><div className={styles.brand}><span className={styles.brandMark}>AFI</span><b>AFIKIM<small>ELECTRIC VEHICLES</small></b></div><p>Performance. Comfort. Freedom.</p><div><a href="/mobility-lifestyle">Lifestyle Premium concept</a><a href="/">Project Freedom proposal</a><a href="/intel">AFI Intel demo</a></div><small>Phase 0 demonstration · Synthetic dealer information</small></footer>

    <AffiAi onSelectProduct={setSelected} onFindDealer={() => document.getElementById("dealers")?.scrollIntoView({behavior:"smooth"})}/>

    {detail && <div className={styles.modalBackdrop} onMouseDown={event => { if(event.target === event.currentTarget) setDetail(null); }}><section className={`${styles.dealerModal} ${styles.infoModal}`} role="dialog" aria-modal="true" aria-labelledby="info-title"><header><div><span>{detail.eyebrow}</span><h2 id="info-title">{detail.title}</h2></div><button onClick={() => setDetail(null)} aria-label="Close">×</button></header><div className={styles.infoBody}><p>{detail.body}</p><ul>{detail.bullets.map(item => <li key={item}><span>✓</span>{item}</li>)}</ul><div><button className={styles.primary} onClick={() => { setDetail(null); document.getElementById("dealers")?.scrollIntoView({behavior:"smooth"}); }}>Connect with a dealer →</button><button className={styles.textButton} onClick={() => setDetail(null)}>Close</button></div></div></section></div>}
    {showDealerForm && <div className={styles.modalBackdrop} onMouseDown={event => { if(event.target === event.currentTarget) setShowDealerForm(false); }}><section className={styles.dealerModal} role="dialog" aria-modal="true" aria-labelledby="dealer-title"><header><div><span>AFI MOBILITY · DEALER NETWORK</span><h2 id="dealer-title">Become an authorized dealer.</h2></div><button onClick={() => setShowDealerForm(false)} aria-label="Close">×</button></header><div className={styles.steps}><span className={formStep >= 1 ? styles.done : ""}>1 Company</span><i/><span className={formStep >= 2 ? styles.done : ""}>2 Contact</span><i/><span className={formStep >= 3 ? styles.done : ""}>3 Complete</span></div>{formStep === 1 ? <div className={styles.formStep}><label>Company name<input id="company-step" defaultValue="Atlanta Mobility Solutions"/></label><label>Company website<input defaultValue="https://atlanta-mobility.example"/></label><div><label>Number of locations<select defaultValue="2"><option>1</option><option>2</option><option>3+</option></select></label><label>Territory<input defaultValue="Greater Atlanta, Georgia"/></label></div><label>Service capability<textarea defaultValue="Full showroom, delivery, product setup and in-house service"/></label><button className={styles.primary} onClick={() => setFormStep(2)}>Continue to contact →</button></div> : formStep === 2 ? <form onSubmit={submitDealer} className={styles.formStep}><input type="hidden" name="company" value={(document.getElementById("company-step") as HTMLInputElement)?.value || "Atlanta Mobility Solutions"} readOnly/><input type="hidden" name="territory" value="Greater Atlanta, Georgia" readOnly/><input type="hidden" name="locations" value="2" readOnly/><input type="hidden" name="capability" value="Full showroom, delivery and service" readOnly/><div><label>Primary contact<input required name="contact" defaultValue="Jordan Ellis"/></label><label>Business email<input required type="email" name="email" defaultValue="jordan@demo.example"/></label></div><label>Phone<input required name="phone" defaultValue="(404) 555-0188"/></label><label>Tell us about your business<textarea defaultValue="We serve active adults throughout metro Atlanta and are expanding our premium mobility showroom."/></label><footer><button type="button" className={styles.textButton} onClick={() => setFormStep(1)}>← Back</button><button className={styles.primary} type="submit">Submit application →</button></footer></form> : <div className={styles.successState}><span>✓</span><h3>Application received.</h3><p>Your demo application <b>{submitted}</b> is now visible in the AFI Intel Dealer Pipeline.</p><small>{syncStatus === "syncing" ? "Syncing to the AFI demo data platform..." : syncStatus === "synced" ? "Synced to the AFI demo data platform" : "Saved to this presentation session"}</small><div><Link className={styles.primary} href="/intel?module=Dealers">Open AFI Intel →</Link><button className={styles.textButton} onClick={() => setShowDealerForm(false)}>Return to website</button></div></div>}</section></div>}
  </main>;
}
