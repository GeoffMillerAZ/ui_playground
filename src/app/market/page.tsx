"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { SCENARIOS } from '../../components/scheduling/mockData';
import { STATUS_STYLES } from '../../components/scheduling/types';
import { ThemeToggle } from "../../components/ThemeToggle";
import { 
  ShoppingCart, 
  Users, 
  Activity, 
  Search, 
  Clock, 
  Navigation, 
  ChevronRight, 
  Filter,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Heart,
  Info,
  Settings
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function MarketPage() {
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const activeScenario = SCENARIOS[0];

  const marketShifts = useMemo(() => {
    const shifts: any[] = [];
    activeScenario.actualStatuses
      .filter(s => s.status === "Seeking Coverage")
      .forEach(s => {
        const person = activeScenario.people.find(p => p.id === s.personId);
        if (person) {
          shifts.push({
            ...s,
            person,
            priority: person.roles.includes("TDO") ? "High" : "Normal"
          });
        }
      });
    
    return shifts.filter(s => regionFilter === "All" || s.person.region === regionFilter);
  }, [activeScenario, regionFilter]);

  return (
    <main className="h-screen bg-slate-100/80 dark:bg-slate-950 p-4 lg:p-8 font-sans overflow-hidden flex flex-col transition-colors duration-300">
      <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col min-h-0 space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex items-center justify-between flex-none">
          <div className="space-y-1 text-left">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">Coverage Board</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest flex items-center gap-2">
              <Heart className="size-4 text-rose-500 animate-pulse fill-rose-500/20" />
              {marketShifts.length} Coworkers Seeking Help • Real-time Sync
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl transition-all">
              <Link href="/" className="flex items-center gap-2 px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                <Users className="size-4" /> Roster Grid
              </Link>
              <Link href="/market" className="flex items-center gap-2 px-6 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg transition-all text-left">
                <ShoppingCart className="size-4" /> Marketplace
              </Link>
              <Link href="/manage" className="flex items-center gap-2 px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                <Settings className="size-4" /> Manager Hub
              </Link>
            </div>
          </div>
        </div>

        {/* Filters & Stats Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 backdrop-blur-xl flex-none transition-colors duration-300 text-left">
          <div className="flex items-center gap-4 text-left">
            <div className="flex bg-white dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-left">
              <div className="flex items-center px-3 gap-2 border-r border-slate-200 dark:border-slate-800 mr-1 text-left">
                <Navigation className="size-3 text-slate-400 dark:text-slate-500" />
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider">Region</span>
              </div>
              {["All", "NA", "APAC"].map(r => (
                <button 
                  key={r} 
                  onClick={() => setRegionFilter(r)}
                  className={cn(
                    "px-4 py-1.5 text-[10px] font-black uppercase rounded-lg transition-all",
                    regionFilter === r ? "bg-rose-600 text-white shadow-lg" : "text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Open Requests</p>
              <p className="text-xl font-black text-rose-500">{marketShifts.length}</p>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Team Coverage</p>
              <p className="text-xl font-black text-indigo-600 dark:text-indigo-400">92%</p>
            </div>
          </div>
        </div>

        {/* Marketplace Grid */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
            {marketShifts.length > 0 ? marketShifts.map((shift, idx) => (
              <MarketShiftCard key={idx} shift={shift} />
            )) : (
              <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 space-y-4 text-left">
                <CheckCircle2 className="size-12 opacity-20" />
                <p className="font-black uppercase tracking-widest text-sm text-left">All shifts are currently covered</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}

function MarketShiftCard({ shift }: { shift: any }) {
  const startTime = new Date(shift.startTime);
  const endTime = new Date(shift.endTime);
  const durationHours = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);

  return (
    <div className="group relative bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-1 overflow-hidden transition-all hover:border-rose-500/50 hover:shadow-[0_0_40px_-10px_rgba(225,29,72,0.2)] text-left">
      <div className="p-6 flex flex-col h-full space-y-6">
        
        {/* Card Header: Person & Priority */}
        <div className="flex items-start justify-between text-left">
          <div className="flex items-center gap-4 text-left">
            <div className="relative flex-none text-left">
              <div className="size-14 rounded-2xl bg-gradient-to-tr from-white to-slate-100 dark:from-slate-800 dark:to-slate-700 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-2xl">
                <span className="text-lg font-black text-slate-900 dark:text-white">{shift.person.name.split(' ').map((n:any) => n[0]).join('')}</span>
              </div>
              <div className="absolute -bottom-1 -right-1 size-5 rounded-full bg-rose-500 border-4 border-slate-50 dark:border-slate-900 flex items-center justify-center">
                <AlertCircle className="size-2.5 text-white" />
              </div>
            </div>
            <div className="text-left overflow-hidden">
              <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight truncate">{shift.person.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-widest">{shift.person.region}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-widest">{shift.person.city}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2 flex-none">
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
              shift.priority === "High" ? "bg-rose-500/10 border-rose-500/20 text-rose-500" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500"
            )}>
              {shift.priority} Need
            </span>
          </div>
        </div>

        {/* Shift Details: Time & Type */}
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="bg-white dark:bg-slate-950/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-800/50 flex flex-col items-start">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 mb-1">
              <Clock className="size-3" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Requested Window</span>
            </div>
            <p className="text-sm font-black text-slate-900 dark:text-white truncate w-full text-left">
              {startTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} - {endTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
            </p>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-0.5 uppercase">{startTime.toLocaleDateString([], { month: 'short', day: 'numeric', weekday: 'short' })}</p>
          </div>
          <div className="bg-white dark:bg-slate-950/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-800/50 flex flex-col items-start">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 mb-1">
              <ShieldCheck className="size-3" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Role Type</span>
            </div>
            <p className="text-sm font-black text-slate-900 dark:text-white uppercase truncate w-full text-left">{shift.person.roles[0]}</p>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-0.5 uppercase">{durationHours} Hour Gap</p>
          </div>
        </div>

        {/* Action Area */}
        <div className="pt-2 flex items-center gap-3">
          <button className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group/btn shadow-xl shadow-indigo-900/20 active:scale-[0.98]">
            HELP WITH COVERAGE
            <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
          <button className="size-12 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-2xl flex items-center justify-center transition-all border border-slate-200 dark:border-slate-700 shadow-sm">
            <Info className="size-5 text-slate-400" />
          </button>
        </div>

      </div>
      
      {/* Visual Accent Strip */}
      <div className="absolute top-0 left-0 bottom-0 w-1 bg-rose-500 opacity-50 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
