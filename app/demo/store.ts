"use client";

import { useEffect, useMemo, useState } from "react";
import { baseApplications, baseInventory, baseOrders, basePOs, baseVendors, type DealerApplication, type DemoInventory, type DemoOrder, type DemoPO, type DemoVendor } from "./data";

import {placeDemoOrder, type CommerceOrder, type CartLine, type Method} from "./commerce";

export type DemoState = {
  commerceOrders?: CommerceOrder[];
  applications: DealerApplication[];
  orders: DemoOrder[];
  inventory: DemoInventory[];
  vendors: DemoVendor[];
  purchaseOrders: DemoPO[];
  activities: { id: string; message: string; detail: string; time: string; tone: "blue" | "green" | "amber" }[];
};

const initialState: DemoState = {
  commerceOrders: [],
  applications: baseApplications,
  orders: baseOrders,
  inventory: baseInventory,
  vendors: baseVendors,
  purchaseOrders: basePOs,
  activities: [
    { id: "a1", message: "Inventory allocated", detail: "6 units reserved for SO-10482", time: "8 min ago", tone: "blue" },
    { id: "a2", message: "Vendor accepted PO-2086", detail: "Production date confirmed", time: "34 min ago", tone: "green" },
    { id: "a3", message: "Dealer application received", detail: "Coastal Independence", time: "1 hr ago", tone: "amber" },
    { id: "a4", message: "Shipment delivered", detail: "SHP-8812 / Northwest Living", time: "2 hrs ago", tone: "green" },
  ],
};

const key = "afi-phase0-demo-state";

export function useDemoStore() {
  const [state, setState] = useState<DemoState>(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) setState(JSON.parse(saved));
    } catch { /* demo falls back to deterministic fixtures */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(key, JSON.stringify(state));
  }, [ready, state]);

  const api = useMemo(() => ({
    reset: () => setState(initialState),
    submitApplication: (input: Omit<DealerApplication, "id" | "submittedAt" | "status">) => {
      const application: DealerApplication = { ...input, id: `DA-${2410 + state.applications.length}`, submittedAt: "Just now", status: "NEW" };
      setState(current => ({ ...current, applications: [application, ...current.applications], activities: [{ id: crypto.randomUUID(), message: "Dealer application received", detail: application.company, time: "Just now", tone: "amber" }, ...current.activities] }));
      return application;
    },
    approveApplication: (id: string) => setState(current => {
      const target = current.applications.find(item => item.id === id);
      return { ...current, applications: current.applications.map(item => item.id === id ? { ...item, status: "APPROVED" } : item), activities: [{ id: crypto.randomUUID(), message: "Dealer application approved", detail: target?.company || id, time: "Just now", tone: "green" }, ...current.activities] };
    }),
    requestApplicationInfo: (id: string) => setState(current => {
      const target = current.applications.find(item => item.id === id);
      return { ...current, applications: current.applications.map(item => item.id === id ? { ...item, status: "REVIEW" } : item), activities: [{ id: crypto.randomUUID(), message: "Dealer information requested", detail: target?.company || id, time: "Just now", tone: "amber" }, ...current.activities] };
    }),
    advanceOrder: (id: string) => setState(current => {
      const sequence: DemoOrder["status"][] = ["CONFIRMED", "ALLOCATED", "PICKING", "READY_TO_SHIP", "SHIPPED", "DELIVERED"];
      const target = current.orders.find(item => item.id === id);
      const next = target ? sequence[Math.min(sequence.length - 1, Math.max(0, sequence.indexOf(target.status) + 1))] : "CONFIRMED";
      return { ...current, orders: current.orders.map(item => item.id === id ? { ...item, status: next } : item), activities: [{ id: crypto.randomUUID(), message: `${id} advanced to ${next.replaceAll("_", " ")}`, detail: target?.dealer || "Dealer order", time: "Just now", tone: "blue" }, ...current.activities] };
    }),
    adjustInventory: (sku: string, delta: number) => setState(current => ({ ...current, inventory: current.inventory.map(item => item.sku === sku ? { ...item, onHand: Math.max(0, item.onHand + delta) } : item), activities: [{ id: crypto.randomUUID(), message: "Inventory adjustment recorded", detail: `${sku} ${delta > 0 ? "+" : ""}${delta} units`, time: "Just now", tone: delta > 0 ? "green" : "amber" }, ...current.activities] })),
    createPO: (sku: string) => setState(current => {
      const po: DemoPO = { id: `PO-${2090 + current.purchaseOrders.length}`, vendor: "Affikim Manufacturing", status: "PENDING_APPROVAL", units: 24, value: 118400, expected: "Sep 24" };
      return { ...current, purchaseOrders: [po, ...current.purchaseOrders], activities: [{ id: crypto.randomUUID(), message: "Draft purchase order created", detail: `${po.id} for ${sku}`, time: "Just now", tone: "blue" }, ...current.activities] };
    }),
    advancePO: (id: string) => setState(current => {
      const sequence: DemoPO["status"][] = ["PENDING_APPROVAL", "ISSUED", "VENDOR_ACCEPTED", "IN_PRODUCTION", "READY_TO_SHIP", "SHIPPED", "RECEIVED"];
      const target = current.purchaseOrders.find(item => item.id === id);
      const next = target ? sequence[Math.min(sequence.length - 1, Math.max(0, sequence.indexOf(target.status) + 1))] : "ISSUED";
      return { ...current, purchaseOrders: current.purchaseOrders.map(item => item.id === id ? { ...item, status: next } : item), activities: [{ id: crypto.randomUUID(), message: `${id} updated to ${next.replaceAll("_", " ")}`, detail: target?.vendor || "Purchase order", time: "Just now", tone: "green" }, ...current.activities] };
    }),
  }), [state.applications.length]);

  function checkout(lines:CartLine[],method:Method){
    const id="SO-"+crypto.randomUUID().slice(0,8).toUpperCase();
    const next=placeDemoOrder(state,lines,method,id,new Date().toLocaleDateString("en-US"));
    window.localStorage.setItem(key,JSON.stringify(next));setState(next);return id;
  }
  return { state, ready, checkout, ...api };
}
