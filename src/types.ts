import { LucideIcon } from "lucide-react";

export type TabType =
  | "dashboard"
  | "products"
  | "customers"
  | "orders"
  | "employees"
  | "suppliers";

export interface NavItem {
  id: TabType;
  label: string;
  icon: LucideIcon;
}

export interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  isPositive: boolean;
  icon: LucideIcon;
  color: string;
}

export interface TableProps {
  title: string;
  headers: string[];
  data: any[];
}
