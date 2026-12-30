// Edit this file to put in your real pharmacy details.
export const PHARMACY = {
  name: "Your Pharmacy",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  email: "hello@example.com",
  hours: "Open daily · 8:00 AM – 10:00 PM",
  address: "Shop No. 00, Main Road, Your City, State – 000000",
};

export const LICENSE = {
  number: "XX00XX0000000000",
  validUntil: "01 Jan 2030",
  holder: "Owner Name",
  type: "Drugs & Cosmetic License (Form 20)",
  authority: "State Food Safety & Drug Administration",
  issued: "02 Jan 2025",
};

export const PHARMACISTS = [
  { initials: "AB", name: "Mr. Pharmacist One", degree: "B. Pharma", reg: "REG/000000/0000000", authority: "State Pharmacy Council" },
  { initials: "CD", name: "Ms. Pharmacist Two", degree: "B. Pharma", reg: "REG/000000/0000001", authority: "State Pharmacy Council" },
];

export const STATS = [
  { n: 5000, suffix: "+", label: "Medicines available" },
  { n: PHARMACISTS.length, label: "Registered pharmacists" },
  { n: 15, suffix: "+", label: "Medicine categories" },
  { n: 7, label: "Days a week" },
];

export const STOCK_LABEL = { in: "In stock", low: "Low stock", out: "Out of stock" };

// Sample catalogue — replace with real stock (or fetch from an API).
export const MEDS = [
  ["Paracetamol 500mg","Pain & Fever","💊","in"],["Ibuprofen 400mg","Pain & Fever","💊","in"],
  ["Amoxicillin 500mg","Antibiotics","💊","in"],["Azithromycin 500mg","Antibiotics","💊","low"],
  ["Cetirizine 10mg","Allergy","💊","in"],["Montelukast 10mg","Allergy","💊","in"],
  ["Pantoprazole 40mg","Digestive","💊","in"],["ORS Sachet","Digestive","🧂","in"],
  ["Metformin 500mg","Diabetes","💊","in"],["Glimepiride 2mg","Diabetes","💊","low"],
  ["Amlodipine 5mg","Heart & BP","❤️","in"],["Atorvastatin 10mg","Heart & BP","❤️","out"],
  ["Cough Syrup 100ml","Cold & Cough","🧴","in"],["Nasal Drops","Cold & Cough","💧","in"],
  ["Vitamin D3 60K","Vitamins","🟡","in"],["Multivitamin Tablets","Vitamins","🟡","in"],
  ["Antiseptic Solution","First Aid","🩹","in"],["Bandage Roll","First Aid","🩹","in"],
  ["Digital Thermometer","Devices","🌡️","low"],["BP Monitor","Devices","🩺","in"],
].map(([name, cat, icon, status]) => ({ name, cat, icon, status }));
