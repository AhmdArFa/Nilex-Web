// Mock data layer — mirrors the field names of the real backend schema
// (Backend Architecture chapter, Section 2) so swapping this module for
// real API calls later doesn't require touching any component below it.

export type ExportTrendPoint = {
  month: string;
  volumeTons: number;
  revenueUsd: number;
};

export const exportTrend: ExportTrendPoint[] = [
  { month: "Jan", volumeTons: 1120, revenueUsd: 380000 },
  { month: "Feb", volumeTons: 1340, revenueUsd: 452000 },
  { month: "Mar", volumeTons: 1890, revenueUsd: 640000 },
  { month: "Apr", volumeTons: 2210, revenueUsd: 748000 },
  { month: "May", volumeTons: 1980, revenueUsd: 671000 },
  { month: "Jun", volumeTons: 2460, revenueUsd: 832000 },
  { month: "Jul", volumeTons: 2870, revenueUsd: 972000 },
];

export type DiseaseSlice = { name: string; value: number; color: string };

export const diseaseDistribution: DiseaseSlice[] = [
  { name: "Healthy", value: 62, color: "#2f9c80" },
  { name: "Citrus Canker", value: 14, color: "#e8823d" },
  { name: "Leaf Miner", value: 10, color: "#c76a2c" },
  { name: "Root Rot", value: 8, color: "#0b3d3a" },
  { name: "Other", value: 6, color: "#c9bfa0" },
];

export type Kpi = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
};

export const kpis: Kpi[] = [
  { label: "Export Revenue (MTD)", value: "$972,000", delta: "+14.5%", trend: "up" },
  { label: "Active Farmers", value: "2,140", delta: "+6.1%", trend: "up" },
  { label: "Post-Harvest Loss", value: "11.2%", delta: "-3.8pt", trend: "up" },
  { label: "CO\u2082 Saved (YTD)", value: "48,300t", delta: "+9.2%", trend: "up" },
];

export type Farmer = {
  id: string;
  name: string;
  governorate: string;
  crop: string;
  areaHa: number;
  yieldKgPerHa: number;
  exportGrade: "A" | "B" | "C";
  status: "active" | "pending" | "flagged";
};

export const farmers: Farmer[] = [
  { id: "F-1042", name: "Mostafa El-Sayed", governorate: "Beheira", crop: "Orange", areaHa: 4.2, yieldKgPerHa: 18200, exportGrade: "A", status: "active" },
  { id: "F-1043", name: "Amira Fathy", governorate: "Kafr El-Sheikh", crop: "Strawberry", areaHa: 1.8, yieldKgPerHa: 24500, exportGrade: "A", status: "active" },
  { id: "F-1044", name: "Hassan Ibrahim", governorate: "Ismailia", crop: "Potato", areaHa: 6.5, yieldKgPerHa: 15800, exportGrade: "B", status: "active" },
  { id: "F-1045", name: "Nourhan Adel", governorate: "Beni Suef", crop: "Tomato", areaHa: 3.1, yieldKgPerHa: 21200, exportGrade: "B", status: "pending" },
  { id: "F-1046", name: "Karim Youssef", governorate: "Beheira", crop: "Orange", areaHa: 5.0, yieldKgPerHa: 16700, exportGrade: "C", status: "flagged" },
  { id: "F-1047", name: "Salma Reda", governorate: "Minya", crop: "Onion", areaHa: 2.4, yieldKgPerHa: 19300, exportGrade: "A", status: "active" },
];

export type PredictionRow = {
  id: string;
  farmerName: string;
  crop: string;
  label: string;
  confidence: number;
  isHealthy: boolean;
  createdAt: string;
};

export const predictions: PredictionRow[] = [
  { id: "P-88231", farmerName: "Mostafa El-Sayed", crop: "Orange", label: "Citrus Canker", confidence: 0.87, isHealthy: false, createdAt: "2026-07-12T09:12:00Z" },
  { id: "P-88232", farmerName: "Amira Fathy", crop: "Strawberry", label: "Healthy", confidence: 0.95, isHealthy: true, createdAt: "2026-07-12T08:41:00Z" },
  { id: "P-88233", farmerName: "Hassan Ibrahim", crop: "Potato", label: "Healthy", confidence: 0.91, isHealthy: true, createdAt: "2026-07-11T17:03:00Z" },
  { id: "P-88234", farmerName: "Karim Youssef", crop: "Orange", label: "Root Rot", confidence: 0.79, isHealthy: false, createdAt: "2026-07-11T14:22:00Z" },
  { id: "P-88235", farmerName: "Nourhan Adel", crop: "Tomato", label: "Leaf Miner", confidence: 0.68, isHealthy: false, createdAt: "2026-07-10T11:56:00Z" },
  { id: "P-88236", farmerName: "Salma Reda", crop: "Onion", label: "Healthy", confidence: 0.97, isHealthy: true, createdAt: "2026-07-10T09:30:00Z" },
];

export const manifestTicker = [
  "ORANGE \u2022 BEHEIRA \u2192 ROTTERDAM \u2022 18.4t \u2022 GRADE A",
  "STRAWBERRY \u2022 KAFR EL-SHEIKH \u2192 DUBAI \u2022 6.2t \u2022 GRADE A",
  "POTATO \u2022 ISMAILIA \u2192 JEDDAH \u2022 42.0t \u2022 GRADE B",
  "TOMATO \u2022 BENI SUEF \u2192 AMMAN \u2022 11.7t \u2022 GRADE B",
  "ONION \u2022 MINYA \u2192 MUNICH \u2022 24.5t \u2022 GRADE A",
];

// --- mock auth ---
export type MockUser = { id: string; name: string; email: string; role: string };

export const mockUsers: (MockUser & { password: string })[] = [
  { id: "u-1", name: "Youssef Tarek", email: "ceo@nilex.ai", password: "demo1234", role: "Executive" },
  { id: "u-2", name: "Mona Hassan", email: "gov@nilex.ai", password: "demo1234", role: "Government" },
];
