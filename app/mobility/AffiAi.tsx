"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { DemoProduct, products } from "../demo/data";
import styles from "./AffiAi.module.css";

type ChatMessage = { id: number; role: "assistant" | "user"; text: string; productIds?: string[]; dealerAction?: boolean };
type Props = { onSelectProduct: (product: DemoProduct) => void; onFindDealer: () => void };

const opening: ChatMessage = { id: 1, role: "assistant", text: "Hi, I’m Affi. Tell me how and where you want to ride, and I’ll help narrow the Afiscooter range." };
const quickPrompts = ["Help me choose", "Outdoor & long range", "Travel & tight spaces", "Compare S4 and C4"];
const terrainOptions = ["Mostly outdoors", "A mix of indoors and outdoors", "Tight spaces and local trips"];
const priorityOptions = ["Maximum stability", "Comfort and simple controls", "Maneuverability", "Weather protection"];

function productById(id: string) { return products.find(product => product.id === id)!; }
function matchProduct(text: string, terrain = "") {
  const value = `${terrain} ${text}`.toLowerCase();
  if (/weather|rain|canopy|all-weather/.test(value)) return "solar";
  if (/two people|shared|couple|wide seat/.test(value)) return "s3-wide";
  if (/tight|compact|city|urban|maneuver|three-wheel/.test(value)) return /outdoor/.test(value) ? "s3" : "c3";
  if (/travel|portable|simple|classic/.test(value)) return "se";
  if (/comfort|easy control|daily|versatile|mixed|indoors and outdoors/.test(value)) return "c4";
  if (/outdoor|long range|terrain|stability|power/.test(value)) return "s4";
  return "c4";
}
function recommendation(product: DemoProduct) {
  return ({
    s4: "For long outdoor journeys and maximum four-wheel stability, the S4 is the strongest starting point.",
    s3: "The S3 combines outdoor capability with responsive three-wheel steering.",
    "s3-wide": "The S3 Wide is designed around shared journeys, a wider seat, and heavy-duty comfort.",
    c4: "The C4 is the most balanced everyday choice for indoor-outdoor use, simple controls, and four-wheel confidence.",
    c3: "The C3 is a strong fit when a compact footprint and tight turning matter most.",
    se: "The SE keeps operation simple in a familiar, durable three-wheel format.",
    solar: "The Solar adds a protective canopy to an outdoor-focused four-wheel platform.",
  } as Record<string, string>)[product.id];
}

export default function AffiAi({ onSelectProduct, onFindDealer }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([opening]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<"idle" | "terrain" | "priority">("idle");
  const [terrain, setTerrain] = useState("");
  const nextId = useRef(2);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => { transcript.current?.scrollTo({ top: transcript.current.scrollHeight, behavior: "smooth" }); }, [messages, open]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  function exchange(userText: string, assistant: Omit<ChatMessage, "id" | "role">) {
    setMessages(current => [...current, { id: nextId.current++, role: "user", text: userText }, { id: nextId.current++, role: "assistant", ...assistant }]);
  }
  function recommend(userText: string, context = "") {
    const product = productById(matchProduct(userText, context));
    exchange(userText, { text: recommendation(product), productIds: [product.id], dealerAction: true });
    setStep("idle");
  }
  function respond(prompt: string) {
    const value = prompt.toLowerCase();
    if (value === "help me choose") { exchange(prompt, { text: "Let’s start with where you expect to ride most often." }); setStep("terrain"); return; }
    if (value.includes("compare") && value.includes("s4") && value.includes("c4")) {
      exchange(prompt, { text: "The S4 is the outdoor-performance choice; the C4 is the versatile everyday platform.", productIds: ["s4", "c4"], dealerAction: true }); setStep("idle"); return;
    }
    if (/dealer|near me|test drive|appointment/.test(value)) { exchange(prompt, { text: "I can connect you with an authorized mobility specialist for a personal assessment, local availability, and service options.", dealerAction: true }); setStep("idle"); return; }
    if (/warranty|service|manual|repair|support/.test(value)) { exchange(prompt, { text: "Owner support includes model-specific manuals, warranty guidance, maintenance resources, and authorized local service.", dealerAction: true }); setStep("idle"); return; }
    const named = products.find(product => value.includes(product.id.replace("-wide", " wide")) || value.includes(product.model.toLowerCase()));
    if (named) { exchange(prompt, { text: recommendation(named), productIds: [named.id], dealerAction: true }); setStep("idle"); return; }
    if (/outdoor|long|travel|portable|compact|tight|comfort|weather|rain|two|shared|terrain|stability|maneuver|daily|indoor/.test(value)) { recommend(prompt); return; }
    exchange(prompt, { text: "I can help with product fit, model comparisons, owner support, or finding a dealer. Tell me where you’ll ride and whether stability, comfort, maneuverability, or weather protection matters most." });
    setStep("idle");
  }
  function choose(option: string) {
    if (step === "terrain") { setTerrain(option); exchange(option, { text: "Great. What matters most to you in the ride?" }); setStep("priority"); return; }
    recommend(option, terrain);
  }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const value = input.trim(); if (!value) return; setInput(""); respond(value); }
  function viewProduct(id: string) {
    onSelectProduct(productById(id)); setOpen(false);
    window.setTimeout(() => document.getElementById("selected-model")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }
  function restart() { setMessages([opening]); setStep("idle"); setTerrain(""); setInput(""); }
  const options = step === "terrain" ? terrainOptions : step === "priority" ? priorityOptions : quickPrompts;

  return <>
    <button className={`${styles.affiLauncher} ${open ? styles.affiLauncherOpen : ""}`} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="affi-ai-panel">
      <span className={styles.affiLauncherMark}>A</span><span><b>Ask Affi AI</b><small>Mobility advisor</small></span><i>{open ? "×" : "↑"}</i>
    </button>
    {open && <section id="affi-ai-panel" className={styles.affiPanel} role="dialog" aria-labelledby="affi-ai-title">
      <header className={styles.affiHeader}><div className={styles.affiIdentity}><span>A</span><div><h2 id="affi-ai-title">Affi AI</h2><small><i/> YOUR MOBILITY GUIDE · ONLINE</small></div></div><div><button onClick={restart}>Restart</button><button onClick={() => setOpen(false)} aria-label="Close Affi AI">×</button></div></header>
      <div className={styles.affiTranscript} ref={transcript} aria-live="polite">
        {messages.map(message => <div className={message.role === "assistant" ? styles.affiAssistant : styles.affiUser} key={message.id}>
          {message.role === "assistant" && <span className={styles.affiAvatar}>A</span>}
          <div className={styles.affiBubble}><p>{message.text}</p>
            {message.productIds && <div className={`${styles.affiRecommendations} ${message.productIds.length > 1 ? styles.affiComparison : ""}`}>{message.productIds.map(id => { const product = productById(id); return <article key={id}><div><img src={product.image} alt={product.model}/><span>{product.family}</span></div><h3>{product.model}</h3><p>{product.fit}</p><ul>{product.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul><button onClick={() => viewProduct(id)}>View this model →</button></article>; })}</div>}
            {message.dealerAction && <button className={styles.affiDealerAction} onClick={() => { setOpen(false); onFindDealer(); }}>Find an authorized dealer →</button>}
          </div>
        </div>)}
      </div>
      <div className={styles.affiOptions}>{options.map(option => <button key={option} onClick={() => step === "idle" ? respond(option) : choose(option)}>{option}<span>→</span></button>)}</div>
      <form className={styles.affiComposer} onSubmit={submit}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about models, comfort, range…" aria-label="Ask Affi AI a question"/><button aria-label="Send message">↑</button></form>
      <footer className={styles.affiNotice}>Guided Phase 0 demonstration · Product guidance only · No medical advice</footer>
    </section>}
  </>;
}
