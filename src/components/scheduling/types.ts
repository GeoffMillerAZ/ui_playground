import { MapPin, Home, Car, X, Users } from 'lucide-react';

export type Role = "TDO" | "ProdOps";
export type Region = "NA" | "APAC";
export type ShiftSide = "Front" | "Back" | "All";

export interface CoverageRequirement {
  role: Role;
  required: number;
  current: number;
}

export type LocationStatus = "Remote" | "Office" | "Traveling" | "Unavailable" | "Seeking Coverage" | "Covering";

export interface Person {
  id: string;
  name: string;
  roles: Role[];
  region: Region;
  city: string;
  location: LocationStatus;
  shiftSide: "Front" | "Back";
  wednesdayRotation: "Even" | "Odd";
}

export interface ActualStatusBlock {
  personId: string;
  startTime: string;
  endTime: string;
  status: LocationStatus;
  coveredBy?: string; // ID of the person covering
  originalPersonId?: string; // ID of the person being covered
}

export interface ScheduleEvent {
  id: string;
  type: "Meeting" | "Handoff" | "Drill" | "Maintenance" | "Holiday" | "Coverage Market";
  title: string;
  startTime: string;
  endTime: string;
  isOverlay?: boolean;
}

export type ViewMode = "30min" | "1hour" | "Day";

export interface Scenario {
  id: string;
  name: string;
  description: string;
  viewMode: ViewMode;
  viewDate: string;
  requirements: { role: Role; required: number; current: number }[];
  people: Person[];
  handoffs: { time: string }[];
  events?: ScheduleEvent[];
  actualStatuses: ActualStatusBlock[];
}

export type SelectionContext = {
  type: 'person' | 'coverage';
  id: string; 
  start: number;
  end: number;
  anchor: number;
};

export const STATUS_STYLES: Record<LocationStatus, { color: string, icon: any, label: string }> = {
  Office: { color: "bg-indigo-500", icon: MapPin, label: "OFFICE" },
  Remote: { color: "bg-emerald-500", icon: Home, label: "REMOTE" },
  Traveling: { color: "bg-amber-500", icon: Car, label: "TRAVEL" },
  Unavailable: { color: "bg-red-500", icon: X, label: "GAP" },
  "Seeking Coverage": { color: "bg-rose-100 border-rose-300", icon: AlertTriangle, label: "SEEKING" },
  Covering: { color: "bg-indigo-600 border-indigo-400", icon: Users, label: "COVERING" }
};

import { AlertTriangle } from 'lucide-react';