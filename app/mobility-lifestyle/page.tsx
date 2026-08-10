"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "../demo/data";
import AffiAi from "../mobility/AffiAi";
import styles from "./lifestyle.module.css";

const moments = [
  { label: "The coast", title: "Go where the day takes you.", copy: "Long, comfortable journeys with the confidence to stay out a little longer.", product: "s4" },
  { label: "The neighborhood", title: "Everyday movement, made effortless.", copy: "Comfortable control and practical versatility for the places that make up daily life.", product: "c4" },
  { label: "The journey together", title: "More room for shared freedom.", copy: "A wider, supportive experience created for company, conversation, and the road ahead.", product: "s3-wide" },
];

export default function LifestylePremium() {
  const [selected, setSelected] = useState(products[0]);
  const [moment, setMoment] = useState(0);
  const featured = products.filter(product => ["s4", "c4", "c3", "se"].includes(product.id));
  const storyProduct = products.find(product => product.id === moments[moment].product)!;

  function chooseProduct(id: string) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    setSelected(product);
    window.setTimeout(() => document.getElementById("selected-model")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  function findDealer() { document.getElementById("lifestyle-dealers")?.scrollIntoView({ behavior: "smooth" }); }

  return <main className={styles.site}>
    <header className={styles.header}>
      <Link href="/mobility-lifestyle" className={styles.brand}><span>AFI</span><b>AFIKIM<small>ELECTRIC VEHICLES</small></b></Link>
      <nav><a href="#range">Scooters</a><a href="#story">Why Affikim</a><a href="#lifestyle-dealers">Find a dealer</a><a href="#support">Support</a></nav>
      <Link className={styles.conceptLink} href="/mobility">View Performance concept</Link>
    </header>

    <section className={styles.hero}>
      <div className={styles.ambient}><i/><i/><i/></div>
      <div className={styles.heroCopy}>
        <span>PREMIUM MOBILITY · BUILT FOR FREEDOM</span>
        <h1>Designed for <em>life.</em><br/>Built for <em>you.</em></h1>
        <p>Affikim combines advanced engineering, exceptional comfort, and enduring reliability—so every day can open a little wider.</p>
        <div><a href="#range">Explore scooters <span>→</span></a><button onClick={findDealer}>Find a dealer</button></div>
      </div>
      <div className={styles.heroVisual}>
        <div className={styles.sun}/><div className={styles.horizon}/>
        <img src="/assets/afiscooter-s4.png" alt="Afiscooter S4"/>
        <span className={styles.warranty}><b>2 year</b> warranty</span>
        <span className={styles.journeyTag}>Made for the journey ahead</span>
      </div>
    </section>

    <section className={styles.promiseBar}>
      {[['25 mi','range for the road ahead'],['500 lb','confident capacity'],['45+ years','of trusted engineering'],['70+ countries','with local support']].map(item => <div key={item[0]}><b>{item[0]}</b><span>{item[1]}</span></div>)}
    </section>

    <section id="range" className={styles.range}>
      <div className={styles.sectionIntro}><span>FIND YOUR PERFECT SCOOTER</span><h2>Freedom looks different for everyone.</h2><p>Explore a range designed around real lives, real routines, and the confidence to keep moving.</p></div>
      <div className={styles.productRail}>{featured.map(product => <button key={product.id} onClick={() => chooseProduct(product.id)}><div><img src={product.image} alt={product.model}/><span>{product.family}</span></div><h3>{product.model}</h3><p>{product.fit}</p><b>Meet this model <span>→</span></b></button>)}</div>
    </section>

    <section id="story" className={styles.story}>
      <div className={styles.storyVisual}><div className={styles.storyGlow}/><img key={storyProduct.image} src={storyProduct.image} alt={storyProduct.model}/><span>{storyProduct.model}</span></div>
      <div className={styles.storyCopy}><span>{moments[moment].label}</span><h2>{moments[moment].title}</h2><p>{moments[moment].copy}</p><div className={styles.storyTabs}>{moments.map((item,index) => <button className={index === moment ? styles.active : ""} onClick={() => setMoment(index)} key={item.label}><i>{String(index + 1).padStart(2,"0")}</i>{item.label}</button>)}</div><button className={styles.storyAction} onClick={() => chooseProduct(storyProduct.id)}>Explore {storyProduct.model} →</button></div>
    </section>

    <section id="selected-model" className={styles.selectedModel}>
      <div><span>SELECTED FOR YOU</span><h2>{selected.model}</h2><h3>{selected.fit}</h3><p>{selected.position}</p><ul>{selected.capabilities.map(capability => <li key={capability}>✓ {capability}</li>)}</ul><button onClick={findDealer}>Find this model nearby →</button></div>
      <div className={styles.selectedVisual}><i/><img key={selected.image} src={selected.image} alt={selected.model}/></div>
    </section>

    <section className={styles.care}>
      <span>THE AFFIKIM EXPERIENCE</span><h2>Confidence, long after the first ride.</h2>
      <div>{[{n:"01",t:"Personal guidance",p:"A needs-first conversation with an authorized mobility specialist."},{n:"02",t:"Thoughtful setup",p:"Product configuration, delivery, and orientation around the rider."},{n:"03",t:"Local support",p:"Service, maintenance, and ownership resources that stay within reach."}].map(item => <article key={item.n}><span>{item.n}</span><h3>{item.t}</h3><p>{item.p}</p></article>)}</div>
    </section>

    <section id="lifestyle-dealers" className={styles.dealerBanner}>
      <div><span>AUTHORIZED DEALER NETWORK</span><h2>Independence is closer than you think.</h2><p>Meet a local specialist, explore the range in person, and discover the right fit with confidence.</p></div>
      <div><input aria-label="ZIP code or city" placeholder="Enter ZIP code or city"/><button onClick={() => window.alert("Three authorized demonstration dealers are available near Atlanta, Georgia.")}>Find a dealer →</button></div>
    </section>

    <section id="support" className={styles.support}><div><span>OWNER CARE</span><h2>Here for every mile.</h2></div><div>{["Product manuals","Warranty resources","Service & maintenance","Contact support"].map((item,index) => <button key={item}><span>{String(index+1).padStart(2,"0")}</span>{item}<i>→</i></button>)}</div></section>

    <footer className={styles.footer}><div className={styles.brand}><span>AFI</span><b>AFIKIM<small>ELECTRIC VEHICLES</small></b></div><p>Designed for life. Built for you.</p><nav><Link href="/mobility">Performance concept</Link><Link href="/">Project Freedom proposal</Link><Link href="/intel">AFI Intel portal</Link></nav></footer>
    <AffiAi onSelectProduct={chooseProduct} onFindDealer={findDealer}/>
  </main>;
}
