export type DemoProduct = {
  id: string;
  model: string;
  family: "S Series" | "C Series" | "SE Series";
  sku: string;
  image: string;
  position: string;
  capabilities: string[];
  fit: string;
};

export type DemoOrder = {
  id: string;
  dealer: string;
  date: string;
  status: "CONFIRMED" | "ALLOCATED" | "PICKING" | "READY_TO_SHIP" | "SHIPPED" | "DELIVERED" | "BACKORDERED";
  units: number;
  value: number;
  payment: "PAID" | "TERMS" | "PENDING";
  shipDate: string;
};

export type DemoInventory = {
  sku: string;
  model: string;
  onHand: number;
  allocated: number;
  incoming: number;
  damaged: number;
  safety: number;
  location: string;
};

export type DemoVendor = {
  id: string;
  name: string;
  country: string;
  products: string;
  openPOs: number;
  leadTime: number;
  onTime: number;
  quality: number;
  status: "Preferred" | "Active" | "Review";
};

export type DemoPO = {
  id: string;
  vendor: string;
  status: "PENDING_APPROVAL" | "ISSUED" | "VENDOR_ACCEPTED" | "IN_PRODUCTION" | "READY_TO_SHIP" | "SHIPPED" | "RECEIVED";
  units: number;
  value: number;
  expected: string;
};

export type DealerApplication = {
  id: string;
  company: string;
  contact: string;
  email: string;
  phone: string;
  territory: string;
  locations: string;
  capability: string;
  submittedAt: string;
  status: "NEW" | "REVIEW" | "APPROVED" | "REJECTED";
};

export const products: DemoProduct[] = [
  { id: "s4", model: "Afiscooter S4", family: "S Series", sku: "AFI-S4-STD", image: "/assets/afiscooter-s4.png", position: "Four-wheel confidence for demanding outdoor journeys.", capabilities: ["All-terrain stability", "Long-distance comfort", "Premium suspension"], fit: "Outdoor adventure" },
  { id: "s3", model: "Afiscooter S3", family: "S Series", sku: "AFI-S3-STD", image: "/assets/afiscooter-s3.png", position: "Three-wheel maneuverability without sacrificing outdoor performance.", capabilities: ["Agile steering", "Orthopedic seating", "Weather-ready design"], fit: "Everyday freedom" },
  { id: "s3-wide", model: "Afiscooter S3 Wide", family: "S Series", sku: "AFI-S3-WIDE", image: "/assets/afiscooter-s3-wide.png", position: "Expanded comfort and shared mobility for life together.", capabilities: ["Wide seating", "Heavy-duty platform", "Flexible storage"], fit: "Shared journeys" },
  { id: "c4", model: "Afiscooter C4", family: "C Series", sku: "AFI-C4-STD", image: "/assets/afiscooter-c4.png", position: "Four-wheel stability in a versatile everyday platform.", capabilities: ["Indoor-outdoor use", "Easy controls", "Practical storage"], fit: "Daily versatility" },
  { id: "c3", model: "Afiscooter C3", family: "C Series", sku: "AFI-C3-STD", image: "/assets/afiscooter-c3.png", position: "Compact three-wheel agility with a premium ride.", capabilities: ["Compact footprint", "Tight turning", "Supportive comfort"], fit: "Urban mobility" },
  { id: "se", model: "Afiscooter SE", family: "SE Series", sku: "AFI-SE-STD", image: "/assets/afiscooter-se.png", position: "The unmistakable original, refined for a new generation.", capabilities: ["Iconic design", "Simple operation", "Built to endure"], fit: "Classic independence" },
  { id: "solar", model: "Afiscooter Solar", family: "S Series", sku: "AFI-SOLAR", image: "/assets/afiscooter-solar.png", position: "All-weather protection for extended outdoor independence.", capabilities: ["Protective canopy", "Four-wheel platform", "Outdoor focus"], fit: "All-weather mobility" },
];

export const dealers = [
  { name: "Atlanta Mobility Solutions", city: "Atlanta, GA", distance: "8.4 mi", phone: "(404) 555-0142", specialty: "Premier outdoor mobility" },
  { name: "Southern Independence Center", city: "Marietta, GA", distance: "14.7 mi", phone: "(770) 555-0196", specialty: "Sales, service & assessment" },
  { name: "Georgia Mobility Group", city: "Alpharetta, GA", distance: "23.1 mi", phone: "(678) 555-0118", specialty: "Authorized AFI Mobility dealer" },
];

export const baseOrders: DemoOrder[] = [
  { id: "SO-10482", dealer: "Freedom Mobility of Texas", date: "Aug 08", status: "ALLOCATED", units: 6, value: 42840, payment: "TERMS", shipDate: "Aug 13" },
  { id: "SO-10481", dealer: "Pacific Access Solutions", date: "Aug 08", status: "READY_TO_SHIP", units: 4, value: 29600, payment: "PAID", shipDate: "Aug 10" },
  { id: "SO-10480", dealer: "Carolina Mobility Partners", date: "Aug 07", status: "PICKING", units: 8, value: 53120, payment: "TERMS", shipDate: "Aug 12" },
  { id: "SO-10479", dealer: "Desert Medical Supply", date: "Aug 06", status: "SHIPPED", units: 3, value: 21750, payment: "PAID", shipDate: "Aug 07" },
  { id: "SO-10478", dealer: "Great Lakes Mobility", date: "Aug 05", status: "BACKORDERED", units: 7, value: 46480, payment: "PENDING", shipDate: "Aug 19" },
  { id: "SO-10477", dealer: "Northwest Living", date: "Aug 04", status: "DELIVERED", units: 5, value: 35400, payment: "PAID", shipDate: "Aug 05" },
];

export const baseInventory: DemoInventory[] = [
  { sku: "AFI-S4-STD", model: "Afiscooter S4", onHand: 38, allocated: 16, incoming: 24, damaged: 1, safety: 18, location: "Atlanta DC" },
  { sku: "AFI-S3-STD", model: "Afiscooter S3", onHand: 42, allocated: 11, incoming: 20, damaged: 0, safety: 16, location: "Atlanta DC" },
  { sku: "AFI-C4-STD", model: "Afiscooter C4", onHand: 29, allocated: 19, incoming: 36, damaged: 1, safety: 14, location: "Atlanta DC" },
  { sku: "AFI-C3-STD", model: "Afiscooter C3", onHand: 22, allocated: 15, incoming: 30, damaged: 0, safety: 12, location: "Atlanta DC" },
  { sku: "AFI-SE-STD", model: "Afiscooter SE", onHand: 18, allocated: 5, incoming: 12, damaged: 0, safety: 8, location: "Atlanta DC" },
  { sku: "AFI-SOLAR", model: "Afiscooter Solar", onHand: 9, allocated: 4, incoming: 8, damaged: 0, safety: 7, location: "Atlanta DC" },
];

export const baseVendors: DemoVendor[] = [
  { id: "V-101", name: "Affikim Manufacturing", country: "Israel", products: "S & C Series assemblies", openPOs: 4, leadTime: 48, onTime: 96, quality: 99, status: "Preferred" },
  { id: "V-102", name: "Jordan Valley Components", country: "Israel", products: "Drive systems & controllers", openPOs: 2, leadTime: 32, onTime: 92, quality: 98, status: "Preferred" },
  { id: "V-103", name: "Atlas Seating Systems", country: "United States", products: "Orthopedic seats & armrests", openPOs: 3, leadTime: 21, onTime: 89, quality: 96, status: "Active" },
  { id: "V-104", name: "VoltEdge Energy", country: "United States", products: "Batteries & charging", openPOs: 2, leadTime: 18, onTime: 94, quality: 97, status: "Active" },
  { id: "V-105", name: "Northstar Mobility Parts", country: "Canada", products: "Wheels, tires & suspension", openPOs: 1, leadTime: 24, onTime: 83, quality: 94, status: "Review" },
];

export const basePOs: DemoPO[] = [
  { id: "PO-2087", vendor: "Affikim Manufacturing", status: "IN_PRODUCTION", units: 24, value: 118400, expected: "Sep 18" },
  { id: "PO-2086", vendor: "Jordan Valley Components", status: "VENDOR_ACCEPTED", units: 40, value: 76800, expected: "Sep 02" },
  { id: "PO-2085", vendor: "Atlas Seating Systems", status: "ISSUED", units: 60, value: 42500, expected: "Aug 29" },
  { id: "PO-2084", vendor: "VoltEdge Energy", status: "READY_TO_SHIP", units: 48, value: 39400, expected: "Aug 21" },
  { id: "PO-2083", vendor: "Northstar Mobility Parts", status: "PENDING_APPROVAL", units: 80, value: 28750, expected: "Sep 06" },
];

export const shipments = [
  { id: "SHP-8814", type: "Inbound", partner: "VoltEdge Energy", status: "In transit", units: 48, eta: "Aug 13", tracking: "FX-849201835" },
  { id: "SHP-8813", type: "Outbound", partner: "Desert Medical Supply", status: "In transit", units: 3, eta: "Aug 11", tracking: "UPS-1Z84A29" },
  { id: "SHP-8812", type: "Outbound", partner: "Northwest Living", status: "Delivered", units: 5, eta: "Aug 08", tracking: "FX-849184201" },
  { id: "SHP-8811", type: "Inbound", partner: "Affikim Manufacturing", status: "Customs", units: 20, eta: "Aug 16", tracking: "DHL-49201847" },
];

export const baseApplications: DealerApplication[] = [
  { id: "DA-2408", company: "Coastal Independence", contact: "Maya Jennings", email: "maya@demo.example", phone: "(912) 555-0182", territory: "Savannah, Georgia", locations: "2", capability: "Full showroom and service", submittedAt: "Aug 09, 9:14 AM", status: "NEW" },
  { id: "DA-2407", company: "Blue Ridge Mobility", contact: "Evan Hart", email: "evan@demo.example", phone: "(828) 555-0170", territory: "Western North Carolina", locations: "1", capability: "Sales and field service", submittedAt: "Aug 08, 3:42 PM", status: "REVIEW" },
];

export const revenueTrend = [1.18, 1.26, 1.31, 1.42, 1.51, 1.58, 1.72, 1.84, 1.91, 2.08, 2.22, 2.38];

