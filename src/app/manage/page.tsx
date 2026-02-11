"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from "@/components/ThemeToggle";
import { SCENARIOS } from '@/components/scheduling/mockData';
import { 
  Settings, 
  Users, 
  ShoppingCart, 
  Activity, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Plus, 
  ChevronRight, 
  ArrowRightLeft, 
  Save, 
  AlertTriangle,
  MapPin,
  Lock,
  Target,
  LayoutGrid,
  TrendingUp,
  UserPlus,
  Repeat,
  RotateCcw,
  CalendarDays,
  Wrench,
  Trash2,
  Edit2,
  X,
  CheckCircle2,
  Users2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- CONSTANTS ---
const ROLES = ["TDO", "ProdOps", "SRE"];
const REGIONS = ["NA", "APAC"];
const SHIFTS = ["Front", "Back", "Wed-Alt"];

// --- MAIN PAGE COMPONENT ---

export default function ManagerHub() {
  const [activeTab, setActiveTab] = useState<'coverage' | 'shifts' | 'freeze' | 'overlays'>('coverage');
  const [mounted, setMounted] = useState(false);
  const [isEditingShift, setIsEditingShift] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <main className="h-screen bg-slate-100/80 dark:bg-slate-950 p-4 lg:p-8 font-sans overflow-hidden flex flex-col transition-colors duration-300">
      <div className="max-w-[1600px] w-full mx-auto flex-1 flex flex-col min-h-0 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between flex-none text-left">
          <div className="space-y-1 text-left">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">Manager Hub</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest flex items-center gap-2">
              <Settings className="size-4 text-indigo-500 animate-spin-slow" />
              Administrative Command & Policy Engine
            </p>
          </div>
          
          <div className="flex items-center gap-4 text-left">
            <ThemeToggle />
            <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl transition-all text-left">
              <Link href="/" className="px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all">Roster Grid</Link>
              <Link href="/market" className="px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all text-left">Market</Link>
              <Link href="/manage" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg transition-all">Manage</Link>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-between bg-white/50 dark:bg-slate-900/50 p-3 rounded-3xl border border-slate-200 dark:border-slate-800 flex-none text-left shadow-sm transition-all">
          <div className="flex bg-white dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-left">
            <button onClick={() => setActiveTab('coverage')} className={cn("px-5 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all", activeTab === 'coverage' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300")}>Coverage Patterns</button>
            <button onClick={() => setActiveTab('shifts')} className={cn("px-5 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all", activeTab === 'shifts' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300")}>Shift Templates</button>
            <button onClick={() => setActiveTab('freeze')} className={cn("px-5 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all", activeTab === 'freeze' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300")}>Freeze Windows</button>
            <button onClick={() => setActiveTab('overlays')} className={cn("px-5 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all", activeTab === 'overlays' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300")}>Event Overlays</button>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-emerald-900/20 active:scale-95">
            <Save className="size-3.5" /> Deploy Patterns
          </button>
        </div>

        {/* Dynamic Panel */}
        <div className="flex-1 overflow-hidden min-h-0 bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 flex transition-all shadow-2xl relative text-left">
          {activeTab === 'coverage' && <CoveragePatternView />}
          {activeTab === 'shifts' && <ShiftTemplateView onEdit={() => setIsEditingShift(true)} />}
          {activeTab === 'freeze' && <FreezeWindowView />}
          {activeTab === 'overlays' && <EventOverlayView />}
        </div>

      </div>

      {/* SHIFT PATTERN EDITOR MODAL */}
      {isEditingShift && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-left">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl transition-all">
            <div className="p-10 text-left">
              <div className="flex items-center justify-between mb-10 text-left">
                <div className="text-left space-y-1">
                  <h3 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">Edit Shift Blueprint</h3>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-widest text-left">Configuring: NA Front 12h Standard</p>
                </div>
                <button onClick={() => setIsEditingShift(false)} className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-rose-500/10 hover:text-rose-500 rounded-2xl transition-all text-slate-400"><X className="size-6" /></button>
              </div>

              <div className="space-y-10 text-left">
                <section className="space-y-4 text-left">
                  <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">1. Rotation Pattern</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-500/5 text-left transition-all"><p className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase">Fixed Days</p><p className="text-[10px] text-slate-500 font-medium mt-1 leading-tight">Sun-Tue Baseline</p></button>
                    <button className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-indigo-500/50 transition-all"><p className="text-xs font-black text-slate-900 dark:text-white uppercase">2-2-3 Rolling</p><p className="text-[10px] text-slate-500 font-medium mt-1 leading-tight">Panama Schedule</p></button>
                    <button className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-left hover:border-indigo-500/50 transition-all"><p className="text-xs font-black text-slate-900 dark:text-white uppercase">4-on-4-off</p><p className="text-[10px] text-slate-500 font-medium mt-1 leading-tight">Rolling Lock</p></button>
                  </div>
                </section>
                <section className="space-y-4 text-left">
                  <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">2. Alternating Crossover</h4>
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-left">
                    <div className="space-y-1 text-left"><p className="text-sm font-bold text-slate-900 dark:text-white">Wednesday Rotation</p><p className="text-xs text-slate-500 font-medium">Define which week this shift covers the crossover day.</p></div>
                    <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-left shadow-sm"><button className="px-4 py-2 text-[10px] font-black uppercase rounded-lg bg-indigo-600 text-white shadow-lg transition-all">Even Week</button><button className="px-4 py-2 text-[10px] font-black uppercase text-slate-500 hover:text-slate-700 transition-all">Odd Week</button></div>
                  </div>
                </section>
                <div className="pt-4 flex items-center gap-4">
                  <button onClick={() => setIsEditingShift(false)} className="flex-1 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-900/30 transition-all active:scale-95">Update Pattern Logic</button>
                  <button onClick={() => setIsEditingShift(false)} className="px-8 py-5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-3xl text-xs font-black uppercase tracking-widest transition-all">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// --- SUB-VIEWS ---

function CoveragePatternView() {
  return (
    <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar text-left transition-colors">
      <div className="max-w-5xl mx-auto space-y-12 text-left">
        <div className="flex items-center justify-between text-left">
          <div className="text-left space-y-1">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight italic">Headcount Pattern Rules</h2>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Define baseline staffing requirements per region and role.</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-900/20 active:scale-95"><Plus className="size-4" /> Add New Pattern</button>
        </div>

        <div className="grid grid-cols-1 gap-6 text-left">
          <PatternCard title="Global 24/7 Baseline" type="Daily" region="All Regions" headcount="2 TDO / 2 ProdOps" active reasoning="Ensures minimum safety standards are met across all active timezones." />
          <PatternCard title="NA Weekend Minimum" type="Weekends" region="NA (Scottsdale/SJ)" headcount="1 TDO / 1 ProdOps" reasoning="Scaled back response during low-traffic windows in the Americas." />
          <PatternCard title="APAC Batch Peak" type="Custom (Mon, Fri)" region="APAC (Chennai)" headcount="4 TDO" reasoning="Additional staffing for high-volume reconciliation and settlement windows." />
        </div>

        <section className="pt-8 border-t border-slate-100 dark:border-slate-800 space-y-6 text-left">
          <div className="flex items-center gap-3 text-left"><Lock className="size-5 text-rose-500" /><h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">Environmental Overrides</h3></div>
          <div className="bg-rose-500/5 border border-rose-500/10 rounded-[2.5rem] p-8 flex items-center justify-between shadow-sm text-left">
            <div className="flex items-center gap-8 text-left">
              <div className="size-16 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center shadow-inner"><ShieldCheck className="size-8 text-rose-500" /></div>
              <div className="space-y-1 text-left"><h4 className="text-xl font-black text-slate-900 dark:text-white">Active "LOCKED" Boost</h4><p className="text-sm font-medium text-slate-500 leading-relaxed max-w-xl">During designated Change Freezes, all minimum staffing rules for TDO roles are automatically incremented by +1 globally.</p></div>
            </div>
            <div className="flex flex-col items-end gap-3"><span className="px-3 py-1 bg-rose-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse shadow-lg">Rule Active</span><button className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md transition-all active:scale-95">Configure Override</button></div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ShiftTemplateView({ onEdit }: { onEdit: () => void }) {
  return (
    <div className="flex-1 flex overflow-hidden text-left">
      <div className="w-96 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors text-left">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-left">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">Shift Blueprints</h3>
          <button onClick={onEdit} className="p-1.5 bg-indigo-600 text-white rounded-lg shadow-lg hover:scale-105 transition-all"><Plus className="size-3.5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar text-left">
          <div onClick={onEdit}><ShiftBlueprintCard title="NA Front 12h" role="TDO" parity="Even Week Wed" active /></div>
          <ShiftBlueprintCard title="NA Back 12h" role="TDO" parity="Odd Week Wed" />
          <ShiftBlueprintCard title="APAC Rotating" role="ProdOps" parity="Standard" />
        </div>
      </div>
      <div className="flex-1 bg-white dark:bg-slate-950 p-10 overflow-y-auto custom-scrollbar text-left transition-colors">
        <div className="max-w-3xl mx-auto space-y-8 text-left">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 text-left">
            <div className="text-left space-y-1"><h2 className="text-2xl font-black text-slate-900 dark:text-white">NA Front 12h Template</h2><p className="text-xs font-medium text-slate-500">Assigning staff to the Front Half rotation (Sun-Tue + Alt Wed).</p></div>
            <button onClick={onEdit} className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-500 font-black text-[10px] uppercase hover:bg-indigo-500 hover:text-white transition-all">Edit Logic</button>
          </div>
          <div className="grid grid-cols-1 gap-8 text-left">
            <section className="space-y-4 text-left"><h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Rotation Preview</h3><div className="grid grid-cols-2 gap-4 text-left"><div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-left shadow-sm"><p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Pattern</p><p className="text-sm font-black text-slate-900 dark:text-white">Sun, Mon, Tue (Fixed)</p></div><div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl text-left shadow-sm"><p className="text-[9px] font-bold text-indigo-500 uppercase mb-1">Wed Parity</p><p className="text-sm font-black text-indigo-600 dark:text-indigo-400">Even Weeks Only</p></div></div></section>
            <section className="space-y-4 text-left"><div className="flex items-center justify-between text-left"><h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Assigned Responders</h3><button className="flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase text-indigo-500 shadow-sm"><UserPlus className="size-3" /> Assign Staff</button></div><div className="grid grid-cols-2 gap-3 text-left"><ResponderAssignment name="Sarah Connor" role="TDO Lead" /><ResponderAssignment name="John Smith" role="TDO" /></div></section>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreezeWindowView() {
  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar text-left transition-colors">
      <div className="max-w-4xl mx-auto space-y-10 text-left">
        <div className="flex items-center justify-between text-left"><div className="text-left space-y-1"><h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Environmental Lock Schedule</h2><p className="text-sm font-medium text-slate-500 italic">"Global Change Freezes and Operational Lockouts."</p></div><button className="flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-rose-900/20"><Plus className="size-4" /> Schedule Freeze</button></div>
        <div className="space-y-4 text-left"><FreezeEntry title="Q1 Quarterly Maintenance" date="Feb 15 - Feb 17" type="Full Lockout" status="Active" /><FreezeEntry title="Primary Gateway Migration" date="Mar 02" type="NA Region Only" status="Scheduled" /></div>
      </div>
    </div>
  );
}

function EventOverlayView() {
  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar text-left transition-colors">
      <div className="max-w-4xl mx-auto space-y-10 text-left"><div className="flex items-center justify-between text-left"><div className="text-left space-y-1"><h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Global Operational Overlays</h2><p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Schedule meetings, stress tests, and drills.</p></div><button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-900/20"><Plus className="size-4" /> Add Overlay</button></div><div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"><OverlayCard title="Weekly TDO Sync" type="Meeting" time="Every Wed @ 10:00" color="bg-indigo-500" /><OverlayCard title="Chaos Mesh Drills" type="Stress Test" time="Monthly (First Tue)" color="bg-purple-500" /></div></div>
    </div>
  );
}

// --- SHARED COMPONENTS ---

function PatternCard({ title, type, region, headcount, active, reasoning }: any) {
  return (
    <div className={cn("bg-white dark:bg-slate-900 border rounded-[2rem] p-8 flex items-center justify-between group transition-all text-left shadow-md", active ? "border-indigo-500/30 ring-1 ring-indigo-500/10" : "border-slate-200 dark:border-slate-800 hover:border-indigo-500/50")}>
      <div className="flex items-center gap-8 flex-1 text-left">
        <div className={cn("size-14 rounded-2xl flex items-center justify-center shadow-xl transition-all", active ? "bg-indigo-600 text-white scale-110" : "bg-slate-100 dark:bg-slate-800 text-slate-400")}><Repeat className="size-7" /></div>
        <div className="space-y-2 text-left"><div className="flex items-center gap-3"><h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{title}</h3>{active && <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 rounded-md text-[8px] font-black uppercase tracking-widest">Base Rule</span>}</div><p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed italic text-left">"{reasoning}"</p><div className="flex items-center gap-6 pt-1"><div className="flex items-center gap-2 text-slate-400"><Calendar className="size-3.5 text-indigo-500" /><span className="text-[10px] font-black uppercase tracking-widest">{type}</span></div><div className="flex items-center gap-2 text-slate-400"><MapPin className="size-3.5 text-indigo-500" /><span className="text-[10px] font-black uppercase tracking-widest">{region}</span></div><div className="flex items-center gap-2 text-slate-400"><Users2 className="size-3.5 text-indigo-500" /><span className="text-[10px] font-black uppercase tracking-widest">{headcount}</span></div></div></div>
      </div>
      <div className="flex items-center gap-3 flex-none"><button className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 rounded-2xl transition-all shadow-sm"><Edit2 className="size-5" /></button><button className="p-3 bg-slate-50 dark:bg-slate-900 text-slate-400 hover:text-rose-500 rounded-2xl transition-all shadow-sm"><Trash2 className="size-5" /></button></div>
    </div>
  );
}

function ShiftBlueprintCard({ title, role, parity, active }: any) {
  return (
    <div className={cn("p-4 rounded-2xl border transition-all cursor-pointer shadow-sm text-left group", active ? "bg-indigo-600 border-indigo-500 text-white shadow-xl" : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-500/50")}>
      <div className="flex items-start justify-between mb-2 text-left"><p className="text-[11px] font-black uppercase tracking-widest text-left">{title}</p>{active && <div className="size-1.5 rounded-full bg-white shadow-[0_0_8px_white]" />}</div>
      <div className={cn("text-[9px] font-bold uppercase space-y-0.5 text-left", active ? "text-indigo-100" : "text-slate-500")}><p>Role: {role}</p><p className="flex items-center gap-1">{parity === 'Standard' ? '' : <RotateCcw className="size-2.5" />} {parity}</p></div>
    </div>
  );
}

function ResponderAssignment({ name, role }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm text-left group hover:border-indigo-500/30 transition-all">
      <div className="flex items-center gap-3 text-left"><div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-black text-slate-500">{name.split(' ').map((n:any) => n[0]).join('')}</div><div className="text-left"><p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{name}</p><p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter leading-tight">{role}</p></div></div>
      <button className="text-slate-300 hover:text-rose-500 transition-all p-1 hover:bg-rose-500/10 rounded-lg"><X className="size-3.5" /></button>
    </div>
  );
}

function FreezeEntry({ title, date, type, status }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex items-center justify-between shadow-sm transition-all hover:border-rose-500/50 text-left">
      <div className="flex items-center gap-6 text-left"><div className="size-12 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center text-rose-500 text-left"><Lock className="size-6 text-left" /></div><div className="space-y-1 text-left"><h3 className="text-lg font-black text-slate-900 dark:text-white text-left">{title}</h3><div className="flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-left"><span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" /> {date}</span><span className="flex items-center gap-1.5"><Settings className="size-3.5" /> {type}</span></div></div></div>
      <span className={cn("px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border", status === 'Active' ? "bg-rose-600 text-white" : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500")}>{status}</span>
    </div>
  );
}

function OverlayCard({ title, type, time, color }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm transition-all hover:border-indigo-500/50 text-left">
      <div className="flex items-start justify-between text-left"><div className="space-y-1 text-left"><div className={cn("size-10 rounded-xl flex items-center justify-center text-white mb-2 shadow-lg", color)}>{type === 'Meeting' ? <Users className="size-5" /> : (type === 'Stress Test' ? <Activity className="size-5" /> : <Wrench className="size-5" />)}</div><h3 className="text-lg font-black text-slate-900 dark:text-white text-left">{title}</h3><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">{type}</p></div><button className="text-slate-300 hover:text-indigo-500"><Edit2 className="size-4" /></button></div>
      <div className="flex items-center gap-2 text-indigo-500 bg-indigo-500/5 p-3 rounded-xl border border-indigo-500/10 text-left"><Clock className="size-3.5" /><span className="text-[10px] font-black uppercase tracking-widest">{time}</span></div>
    </div>
  );
}