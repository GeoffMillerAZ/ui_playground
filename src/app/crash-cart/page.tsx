"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { ThemeToggle } from "@/components/ThemeToggle";
import { 
  Ambulance, 
  Activity, 
  Clock, 
  Plus, 
  ChevronRight, 
  Zap, 
  ShieldAlert, 
  LayoutGrid, 
  Archive, 
  ExternalLink, 
  Users2, 
  FileText, 
  CheckCircle2, 
  Timer, 
  X, 
  Target, 
  Terminal, 
  RefreshCcw, 
  CheckCircle, 
  Settings2, 
  Sparkles, 
  ThumbsDown, 
  ThumbsUp,
  UserPlus,
  Send,
  BellRing,
  RotateCcw,
  Paperclip
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- MOCK DATA ---

const INCIDENTS_DATA = [
  { id: 'inc-ai', severity: 'P0', title: 'AI INSIGHT: Pattern Anomaly (Human-in-Loop)', status: 'Active', duration: '2m', lead: 'Sarah Connor' },
  { id: 'inc-demo', severity: 'P0', title: 'CRITICAL: API Gateway Timeout (Timer Demo)', status: 'Active', duration: '5m', lead: 'Sarah Connor' },
  { id: 'inc-1', severity: 'P0', title: 'Global Checkout Service Failure', status: 'Active', duration: '42m', lead: 'Sarah Connor' },
];

const ROSTER_SEED = [
  { id: 'r1', name: "Sarah Connor", role: "TDO", status: "Online", isPriority: true },
  { id: 'r2', name: "Ellen Ripley", role: "Deputy TDO", status: "Online", isPriority: true },
];

const PAGE_SEED = [
  { id: 'p-demo', team: "Site Reliability", person: "Sarah Connor", status: "Paged", role: "SRE Lead" },
  { id: 'p1', team: "Network Engineering", person: "Sarah Connor", status: "Requested", role: "Network SME" },
];

// --- MAIN PAGE COMPONENT ---

export default function CrashCartApp() {
  const [view, setView] = useState<'landing' | 'management'>('landing');
  const [statusFilter, setStatusFilter] = useState<'Active' | 'Closed'>('Active');
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [mounted, setNowMounted] = useState(false);

  useEffect(() => { setNowMounted(true); }, []);

  if (!mounted) return null;

  if (view === 'landing') {
    return (
      <main className="h-screen bg-slate-100/80 dark:bg-slate-950 p-4 lg:p-8 font-sans overflow-hidden flex flex-col transition-colors duration-300 text-slate-900 dark:text-white">
        <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col min-h-0 space-y-8 text-left">
          <div className="flex items-center justify-between flex-none">
            <div className="space-y-1 text-left">
              <h1 className="text-3xl font-black tracking-tighter uppercase italic leading-none">Crash Cart</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest flex items-center gap-2">
                <ShieldAlert className="size-4 text-rose-500 animate-pulse" />
                Emergency Command Interface
              </p>
            </div>
            <div className="flex items-center gap-4 text-left">
              <ThemeToggle />
              <div className="px-6 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2">
                <Ambulance className="size-4" /> Ops Ready
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-900/50 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex-none text-left">
            <div className="flex bg-white dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-left">
              <button onClick={() => setStatusFilter('Active')} className={cn("flex items-center gap-2 px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all", statusFilter === 'Active' ? "bg-rose-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-300")}>
                <Zap className="size-3" /> Active
              </button>
              <button onClick={() => setStatusFilter('Closed')} className={cn("flex items-center gap-2 px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all", statusFilter === 'Closed' ? "bg-slate-800 text-white shadow-lg" : "text-slate-500 hover:text-slate-300")}>
                <Archive className="size-3" /> Resolved
              </button>
            </div>
            <button onClick={() => setView('management')} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-900/20">Declare Incident</button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
            <div className="grid grid-cols-1 gap-4">
              {INCIDENTS_DATA.map(incident => (
                <IncidentCard key={incident.id} incident={incident} onClick={() => { setSelectedIncident(incident); setView('management'); }} />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return <IncidentWorkspace onBack={() => setView('landing')} incident={selectedIncident} />;
}

// --- WORKSPACE COMPONENT ---

function IncidentWorkspace({ onBack, incident }: any) {
  const [timelineFocused, setTimelineFocused] = useState(false);
  const [activeTrack, setActiveTrack] = useState<any>(null);
  
  // Dynamic States
  const [roster, setRoster] = useState(ROSTER_SEED);
  const [tracks, setTracks] = useState([{ id: 't1', title: "Persistence Layer Correlation", lead: "Naomi Nagata", status: "In-Progress", evidenceCount: 4, taskCount: 2 }]);
  const [pages, setPages] = useState(PAGE_SEED);
  const [timeline, setTimeline] = useState<any[]>([{ id: 1, time: "14:42", text: "Incident Response Initiated", type: "system" }]);

  // Timer/AI State
  const [timerExpired, setTimerExpired] = useState(incident?.id === 'inc-demo');
  const [aiProposals, setAiProposals] = useState<any[]>(
    incident?.id === 'inc-ai' ? [{ id: 'prop-canary', title: 'Canary Cluster Configuration Audit', reasoning: "98% correlation between traffic drop and 'canary-v3' deploy.", status: 'pending' }] : []
  );

  const addEvent = (text: string, type: string = 'action', proposalId?: string) => {
    const now = new Date();
    const time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
    setTimeline(prev => [...prev, { id: Date.now(), time, text, type, proposalId }]);
  };

  const handleAcceptAI = (propId: string) => {
    const prop = aiProposals.find(p => p.id === propId);
    if (!prop) return;
    setTracks(prev => [{ id: `t-${Date.now()}`, title: prop.title, lead: "AI Agent (Athena)", status: 'In-Progress', evidenceCount: 0, taskCount: 0 }, ...prev]);
    setAiProposals(prev => prev.map(p => p.id === propId ? { ...p, status: 'accepted' } : p));
    addEvent(`AI Proposal Accepted: ${prop.title}`, 'action');
  };

  const handleRejectAI = (propId: string) => {
    const prop = aiProposals.find(p => p.id === propId);
    if (!prop) return;
    setAiProposals(prev => prev.map(p => p.id === propId ? { ...p, status: 'rejected' } : p));
    addEvent(`AI Proposal Rejected: ${prop.title}`, 'ai-rejected', propId);
  };

  const handleResponderJoin = (pageId: string) => {
    const page = pages.find(p => p.id === pageId);
    if (!page) return;
    setRoster(prev => [...prev, { id: `r-${Date.now()}`, name: page.team, role: page.role, status: "Online", isPriority: false }]);
    setPages(prev => prev.filter(p => p.id !== pageId));
    addEvent(`${page.team} joined the bridge`, 'system');
    if (page.team === 'Site Reliability') setTimerExpired(false);
  };

  return (
    <main className="h-screen bg-slate-100/80 dark:bg-slate-950 flex flex-col overflow-hidden text-slate-900 dark:text-white transition-colors relative">
      
      {/* Timer Banner */}
      {timerExpired && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[1000] animate-in slide-in-from-top-8 duration-500">
          <div className="bg-rose-600 text-white px-8 py-4 rounded-3xl shadow-[0_20px_50px_rgba(225,29,72,0.4)] border-2 border-white/20 flex items-center gap-8 backdrop-blur-md">
            <BellRing className="size-6 text-white animate-bounce" /><div className="text-left"><p className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-100">Timer Expired</p><p className="text-sm font-bold">Join SLA Missed: Site Reliability</p></div><button onClick={() => setTimerExpired(false)} className="px-4 py-2 bg-white text-rose-600 rounded-xl text-[10px] font-black shadow-lg">Acknowledge</button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between flex-none z-[100] text-left">
        <div className="flex items-center gap-6 text-left">
          <button onClick={onBack} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-all text-slate-400"><ChevronRight className="size-5 rotate-180" /></button>
          <div className="flex items-center gap-4 text-left">
            <div className="px-3 py-1 bg-rose-500 rounded-lg text-white font-black text-sm uppercase italic">INC-4221</div>
            <h1 className="text-lg font-black uppercase tracking-tight text-left">{incident?.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-4 text-left">
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="size-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Active Response</span>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden min-h-0 text-left">
        
        {/* LEFT PANEL */}
        <div className="w-80 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col flex-none overflow-y-auto custom-scrollbar p-4 space-y-5 text-left transition-colors">
          <section className="space-y-3">
            <div className="flex items-center justify-between text-left"><h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Command Roster</h3><button className="p-1 hover:bg-indigo-500/10 rounded text-indigo-500"><Settings2 className="size-3.5" /></button></div>
            <div className="space-y-1.5 text-left">{roster.map(person => <RoleCard key={person.id} {...person} />)}</div>
          </section>
          <section className="space-y-3 text-left">
            <div className="flex items-center justify-between text-left"><h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Mobilization</h3><Plus className="size-3.5 text-indigo-500" /></div>
            <div className="space-y-1.5 text-left">{pages.map(page => <PageCard key={page.id} {...page} isExpired={page.team === 'Site Reliability' && timerExpired} onJoin={() => handleResponderJoin(page.id)} />)}</div>
          </section>
        </div>

        {/* CENTER PANEL */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-100/50 dark:bg-slate-950 transition-colors relative text-left">
          <div className={cn("flex-1 overflow-y-auto p-8 transition-all duration-500", timelineFocused ? "opacity-20 scale-95 pointer-events-none" : "opacity-100 scale-100")}>
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="flex items-center justify-between text-left">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] flex items-center gap-2">
                  <LayoutGrid className="size-4 text-indigo-500" /> Investigation Tracks
                </h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all"><Plus className="size-3" /> New Track</button>
              </div>
              <div className="grid grid-cols-1 gap-4 text-left">
                {aiProposals.filter(p => p.status === 'pending').map(prop => (
                  <AIProposedTrack key={prop.id} {...prop} onAccept={() => handleAcceptAI(prop.id)} onReject={() => handleRejectAI(prop.id)} />
                ))}
                {tracks.map(track => <InvestigationTrack key={track.id} {...track} onClick={() => setActiveTrack(track)} />)}
              </div>
            </div>
          </div>

          <div className={cn("bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-6 flex flex-col transition-all duration-500 shadow-2xl", timelineFocused ? "h-[85%] z-50" : "h-40")}>
            <div className="flex items-center justify-between mb-6 flex-none text-left">
              <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2 text-left"><Terminal className="size-4 text-rose-500" /> Log Feed</h2>
              <button onClick={() => setTimelineFocused(!timelineFocused)} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest">{timelineFocused ? "Close Feed" : "Focus Timeline"}</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar text-left">
              {timeline.map(e => <TimelineEvent key={e.id} event={e} onRevalidate={() => handleAcceptAI(e.proposalId)} />)}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-80 bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col flex-none overflow-y-auto custom-scrollbar p-6 space-y-8 transition-colors text-left">
          <section className="space-y-4 text-left">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">Incident Status</h3>
            <div className="grid grid-cols-1 gap-3 text-left">
              <MetricCard label="Error Rate" value="12.2%" trend="+8.2%" status="critical" />
              <MetricCard label="Latency" value="2,840ms" trend="+1.2s" status="critical" />
            </div>
          </section>
          <div className="flex-1" />
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-3xl text-left"><p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1 text-left">Time Active</p><p className="text-3xl font-black text-rose-500 leading-none italic text-left">00:42:12</p></div>
        </div>
      </div>
    </main>
  );
}

// --- SUB-COMPONENTS ---

function TimelineEvent({ event, onRevalidate }: any) {
  const isRejectedAI = event.type === 'ai-rejected';
  return (
    <div className="flex items-start gap-3 group text-left animate-in slide-in-from-left duration-200">
      <span className="text-[9px] font-black text-slate-400 dark:text-slate-600 w-8 flex-none text-left">{event.time}</span>
      <div className="flex flex-col items-center gap-1 flex-none pt-1">
        <div className={cn("size-1.5 rounded-full", isRejectedAI ? 'bg-slate-400 shadow-none' : (event.type === 'system' ? 'bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.5)]' : 'bg-indigo-500 shadow-[0_0_6px_rgba(99,102,241,0.5)]'))} />
        <div className="w-px flex-1 bg-slate-200 dark:bg-slate-800 group-last:hidden" />
      </div>
      <div className="flex-1 space-y-2 pb-3">
        <p className={cn("text-xs font-medium transition-colors", isRejectedAI ? "text-slate-400 dark:text-slate-500 line-through italic" : "text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200")}>{event.text}</p>
        {isRejectedAI && (
          <button onClick={onRevalidate} className="flex items-center gap-2 px-3 py-1 bg-indigo-600 text-white rounded-lg text-[8px] font-black uppercase tracking-widest shadow-md hover:bg-indigo-500 transition-all"><RotateCcw className="size-2.5" /> Re-validate & Launch Track</button>
        )}
      </div>
    </div>
  );
}

function AIProposedTrack({ title, reasoning, onAccept, onReject }: any) {
  return (
    <div className="relative group animate-in slide-in-from-left duration-500 text-left">
      <div className="absolute -inset-0.5 bg-indigo-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity" />
      <div className="relative bg-white dark:bg-slate-900 border-2 border-dashed border-indigo-500/40 rounded-2xl p-4 flex items-center justify-between gap-6 shadow-sm text-left">
        <div className="flex items-center gap-4 flex-1 text-left overflow-hidden">
          <div className="size-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg flex-none"><Sparkles className="size-5" /></div>
          <div className="flex flex-col text-left overflow-hidden">
            <div className="flex items-center gap-2 text-left"><span className="text-[8px] font-black text-indigo-500 uppercase tracking-widest">AI Proposal</span><h3 className="text-sm font-black text-slate-900 dark:text-white truncate">{title}</h3></div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium italic truncate text-left">"{reasoning}"</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-none">
          <button onClick={onReject} className="p-2 hover:bg-rose-500/10 hover:text-rose-500 text-slate-400 rounded-lg transition-all"><ThumbsDown className="size-4" /></button>
          <button onClick={onAccept} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg transition-all active:scale-95"><ThumbsUp className="size-3" /> Accept</button>
        </div>
      </div>
    </div>
  );
}

function PageCard({ team, status, person, isExpired, onJoin }: any) {
  return (
    <div className={cn("p-3 rounded-xl border transition-all text-left shadow-sm relative overflow-hidden", isExpired ? "bg-rose-500/10 border-rose-500 ring-2 ring-rose-500 animate-pulse" : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800")}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-left text-slate-900 dark:text-white"><p className="text-[11px] font-bold">{team}</p><p className="text-[8px] text-slate-500">Pager: {person}</p></div>
        <span className={cn("text-[8px] font-black uppercase px-1.5 py-0.5 rounded", isExpired ? "bg-rose-600 text-white" : "bg-amber-500 text-slate-900")}>{isExpired ? 'EXPIRED' : status}</span>
      </div>
      <div className="flex gap-1.5 relative z-10"><button className={cn("flex-1 py-1 text-[8px] font-black uppercase rounded-lg shadow-sm transition-all", isExpired ? "bg-rose-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500")}>{isExpired ? 'ESCALATE' : 'Resend'}</button><button onClick={onJoin} className="flex-1 py-1 bg-emerald-600 text-white text-[8px] font-black uppercase rounded-lg shadow-md hover:bg-emerald-500 transition-all">Joined</button></div>
    </div>
  );
}

function RoleCard({ name, role, status, isPriority }: any) {
  return (
    <div className={cn("flex items-center justify-between px-3 py-2 rounded-xl border transition-all text-left shadow-sm", isPriority ? "bg-indigo-600 border-indigo-500 text-white shadow-md" : "bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400")}>
      <div className="flex flex-col text-left"><p className={cn("text-[8px] font-black uppercase tracking-wider", isPriority ? "text-indigo-200" : "text-slate-500")}>{role}</p><p className="text-[11px] font-bold truncate">{name}</p></div>
      <div className={cn("size-1.5 rounded-full", status === 'Online' ? "bg-emerald-500" : "bg-slate-400 dark:bg-slate-600")} />
    </div>
  );
}

function MetricCard({ label, value, trend, status }: any) {
  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl space-y-0.5 text-left shadow-sm">
      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
      <div className="flex items-end justify-between text-left"><p className={cn("text-lg font-black", status === 'critical' ? "text-rose-500" : (status === 'warning' ? "text-amber-500" : "text-slate-900 dark:text-white"))}>{value}</p><span className={cn("text-[8px] font-black px-1 rounded", status === 'critical' ? "bg-rose-500/10 text-rose-500" : "bg-emerald-500/10 text-emerald-500")}>{trend}</span></div>
    </div>
  );
}

function InvestigationTrack({ title, lead, status, evidenceCount, taskCount, onClick }: any) {
  return (
    <div onClick={onClick} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 transition-all cursor-pointer group text-left shadow-sm">
      <div className="flex items-start justify-between mb-4 text-left">
        <div className="space-y-0.5 text-left"><h3 className="text-[15px] font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{title}</h3><p className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-left">Lead: {lead}</p></div>
        <span className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border bg-indigo-500/10 border-indigo-500/20 text-indigo-500">{status}</span>
      </div>
      <div className="flex items-center gap-4 text-slate-400 dark:text-slate-500"><div className="flex items-center gap-1.5"><FileText className="size-3.5" /><span className="text-[9px] font-black uppercase tracking-widest">{evidenceCount}</span></div><div className="flex items-center gap-1.5"><CheckCircle2 className="size-3.5" /><span className="text-[9px] font-black uppercase tracking-widest">{taskCount}</span></div></div>
    </div>
  );
}

function IncidentCard({ incident, onClick }: any) {
  return (
    <div onClick={onClick} className="group bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 flex items-center justify-between transition-all cursor-pointer shadow-sm hover:shadow-lg dark:shadow-none text-left">
      <div className="flex items-center gap-6 text-left">
        <div className="flex flex-col items-center justify-center size-12 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-500 text-left"><span className="text-xl font-black">{incident.severity}</span></div>
        <div className="space-y-0.5 text-left"><h3 className="text-lg font-bold group-hover:text-rose-500 transition-colors">{incident.title}</h3><div className="flex items-center gap-4 text-[9px] font-black text-slate-500 uppercase tracking-widest text-left"><span>{incident.duration}</span><span>Lead: {incident.lead}</span></div></div>
      </div>
      <ChevronRight className="size-5 text-slate-400 group-hover:text-rose-500 transition-all group-hover:translate-x-1" />
    </div>
  );
}