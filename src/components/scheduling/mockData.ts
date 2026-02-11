import { Scenario } from "./types";

// Helper to create dates
const d = (day: number, month = 2, hour = 0, min = 0) => `2026-0${month}-${day < 10 ? '0'+day : day}T${hour < 10 ? '0'+hour : hour}:${min < 10 ? '0'+min : min}:00`;

export const SCENARIOS: Scenario[] = [
  {
    id: "quarterly-market-scenario",
    name: "Global Ops - Q1 2026",
    description: "High-density tracking and planning for 20+ staff.",
    viewMode: "30min",
    viewDate: "2026-02-01T00:00:00",
    requirements: [
      { role: "TDO", required: 2, current: 2 },
      { role: "ProdOps", required: 2, current: 2 },
    ],
    people: [
      // NA TDOs
      { id: "na-t-f1", name: "Sarah Connor", roles: ["TDO"], region: "NA", city: "Scottsdale", location: "Office", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "na-t-f2", name: "John Smith", roles: ["TDO"], region: "NA", city: "San Jose", location: "Remote", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "na-t-f3", name: "Ellen Ripley", roles: ["TDO"], region: "NA", city: "Scottsdale", location: "Office", shiftSide: "Front", wednesdayRotation: "Odd" },
      { id: "na-t-b1", name: "Arthur Dent", roles: ["TDO"], region: "NA", city: "San Jose", location: "Remote", shiftSide: "Back", wednesdayRotation: "Even" },
      { id: "na-t-b2", name: "James Holden", roles: ["TDO"], region: "NA", city: "Scottsdale", location: "Office", shiftSide: "Back", wednesdayRotation: "Odd" },
      { id: "na-t-b3", name: "Naomi Nagata", roles: ["TDO"], region: "NA", city: "San Jose", location: "Office", shiftSide: "Back", wednesdayRotation: "Odd" },

      // APAC TDOs
      { id: "ap-t-f1", name: "Arjun Mehta", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "ap-t-f2", name: "Priya Sharma", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Remote", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "ap-t-f3", name: "Deepak Rao", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Front", wednesdayRotation: "Odd" },
      { id: "ap-t-b1", name: "Ananya Iyer", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Back", wednesdayRotation: "Even" },
      { id: "ap-t-b2", name: "Vikram Singh", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Remote", shiftSide: "Back", wednesdayRotation: "Odd" },
      { id: "ap-t-b3", name: "Suresh G", roles: ["TDO"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Back", wednesdayRotation: "Odd" },

      // NA ProdOps
      { id: "na-p-f1", name: "Luke Skywalker", roles: ["ProdOps"], region: "NA", city: "San Jose", location: "Office", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "na-p-f2", name: "Leia Organa", roles: ["ProdOps"], region: "NA", city: "Scottsdale", location: "Remote", shiftSide: "Front", wednesdayRotation: "Odd" },
      { id: "na-p-b1", name: "Jean-Luc Picard", roles: ["ProdOps"], region: "NA", city: "San Jose", location: "Office", shiftSide: "Back", wednesdayRotation: "Even" },
      { id: "na-p-b2", name: "William Riker", roles: ["ProdOps"], region: "NA", city: "Scottsdale", location: "Remote", shiftSide: "Back", wednesdayRotation: "Odd" },

      // APAC ProdOps
      { id: "ap-p-f1", name: "Kavita Reddy", roles: ["ProdOps"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Front", wednesdayRotation: "Even" },
      { id: "ap-p-f2", name: "Rahul Desh", roles: ["ProdOps"], region: "APAC", city: "Chennai", location: "Remote", shiftSide: "Front", wednesdayRotation: "Odd" },
      { id: "ap-p-b1", name: "Sunita K", roles: ["ProdOps"], region: "APAC", city: "Chennai", location: "Office", shiftSide: "Back", wednesdayRotation: "Even" },
      { id: "ap-p-b2", name: "Manoj P", roles: ["ProdOps"], region: "APAC", city: "Chennai", location: "Remote", shiftSide: "Back", wednesdayRotation: "Odd" },
    ],
    handoffs: [ { time: "06:00" }, { time: "18:00" } ],
    events: [
      // Weekly recurring freezes
      { id: "cf1", type: "Holiday", title: "Financial Lock", startTime: d(1), endTime: d(2), isOverlay: true },
      { id: "cf2", type: "Holiday", title: "Change Freeze", startTime: d(10, 2, 14), endTime: d(10, 2, 22), isOverlay: true },
      { id: "cf3", type: "Holiday", title: "March Freeze", startTime: d(10, 3, 14), endTime: d(10, 3, 22), isOverlay: true },
      
      // Maintenance windows
      { id: "m1", type: "Maintenance", title: "Core Patching", startTime: d(5, 2, 2), endTime: d(5, 2, 6), isOverlay: true },
      { id: "m2", type: "Maintenance", title: "Database Sync", startTime: d(15, 2, 18), endTime: d(15, 2, 22), isOverlay: true },
      { id: "m3", type: "Maintenance", title: "Fiber Work", startTime: d(25, 2, 0), endTime: d(25, 2, 4), isOverlay: true },
    ],
    actualStatuses: [
      // --- Dense Tracking for Early Feb ---
      // Day 1
      { personId: "na-t-f1", startTime: d(1, 2, 6), endTime: d(1, 2, 18), status: "Office" },
      { personId: "na-t-f2", startTime: d(1, 2, 6), endTime: d(1, 2, 18), status: "Remote" },
      { personId: "ap-t-f1", startTime: d(1, 2, 18), endTime: d(2, 2, 6), status: "Office" },
      
      // Day 2 (Market Examples)
      { personId: "na-t-f1", startTime: d(2, 2, 6), endTime: d(2, 2, 12), status: "Office" },
      { personId: "na-t-f1", startTime: d(2, 2, 12), endTime: d(2, 2, 18), status: "Seeking Coverage" },
      { personId: "na-t-f2", startTime: d(2, 2, 12), endTime: d(2, 2, 18), status: "Covering", originalPersonId: "na-t-f1" },

      // Travel Example
      { personId: "na-p-f1", startTime: d(3, 2, 6), endTime: d(3, 2, 7, 30), status: "Traveling" },
      { personId: "na-p-f1", startTime: d(3, 2, 7, 30), endTime: d(3, 2, 18), status: "Office" },

      // Mid-month activity
      { personId: "na-t-b1", startTime: d(10, 2, 6), endTime: d(10, 2, 18), status: "Office" },
      { personId: "na-t-b2", startTime: d(10, 2, 6), endTime: d(10, 2, 18), status: "Seeking Coverage" },
    ]
  }
];