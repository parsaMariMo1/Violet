export interface Phase {
  id: string;
  numberLabel: string;
  title: string;
  subtitle?: string;
  goal: string;
  deliverables: string[];
}

export interface RiskItem {
  id: string;
  risk: string;
  control: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  category: "core" | "input" | "output" | "b2b";
  description: string;
  x: number; // percentage coordinate
  y: number; // percentage coordinate
  connections: string[]; // target node ids
}

export interface ProductField {
  field: string;
  description: string;
  importance: string;
}

export interface VisualDirection {
  title: string;
  description: string;
  visualLabel: string;
}
