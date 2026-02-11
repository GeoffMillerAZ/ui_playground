"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SCENARIOS } from './mockData';
import { Scenario, Role, Person, Region, ShiftSide, ScheduleEvent, ViewMode, LocationStatus, SelectionContext, STATUS_STYLES, ActualStatusBlock } from './types';
import { 
  ShieldCheck, 
  MapPin, 
  Home, 
  Car,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
  Plus,
  ArrowLeftRight,
  Clock,
  Calendar,
  UserPlus,
  Users,
  MoreVertical,
  Wrench,
  AlertTriangle,
  Info,
  Edit3,
  Move,
  Globe,
  Filter,
  Navigation,
  LayoutGrid,
  Handshake,
  Search,
  Lock,
  Zap,
  Activity
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- MAIN COMPONENT ---

export function ScheduleExplorer() {
  const [viewMode, setViewMode] = useState<ViewMode>("30min");
  const [isEditMode, setIsEditMode] = useState(false);
  const [regionFilter, setRegionFilter] = useState<Region | "All">("All");
  const [shiftFilter, setShiftFilter] = useState<ShiftSide>("All");
  const [groupBy, setGroupBy] = useState<"Role" | "Region">("Role");
  const [selection, setSelection] = useState<SelectionContext | null>(null);
  const [activeEventDetail, setActiveEventDetail] = useState<any>(null);
  const [isManagerView, setIsManagerView] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [now, setNow] = useState(new Date());
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const activeScenario = SCENARIOS[0];

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const zoomIn = () => {
    if (viewMode === "Day") setViewMode("1hour");
    else if (viewMode === "1hour") setViewMode("30min");
  };

  const zoomOut = () => {
    if (viewMode === "30min") setViewMode("1hour");
    else if (viewMode === "1hour") setViewMode("Day");
  };

  const handleEditToggle = (active: boolean) => {
    setIsEditMode(active);
    if (active) setIsCompact(false);
    setSelection(null);
  };

  const handleDragSelect = (type: 'person' | 'coverage', id: string, startIndex: number, endIndex: number, anchorIndex?: number) => {
    if (!isEditMode || isCompact || isPanning) return;
    if (startIndex === -1) {
      setSelection(null);
      return;
    }
    setSelection({ 
      type, 
      id, 
      start: Math.min(startIndex, endIndex), 
      end: Math.max(startIndex, endIndex),
      anchor: anchorIndex ?? startIndex
    });
  };

  const handlePanStart = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('[data-no-pan="true"]')) return;
    if (isEditMode && target.closest('.grid-cell-interactive')) return;

    setIsPanning(true);
    if (scrollContainerRef.current) {
      setPanStart({
        x: e.pageX - scrollContainerRef.current.offsetLeft,
        y: e.pageY - scrollContainerRef.current.offsetTop,
        scrollLeft: scrollContainerRef.current.scrollLeft,
        scrollTop: scrollContainerRef.current.scrollTop,
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isPanning || !scrollContainerRef.current) return;
      e.preventDefault();
      const x = e.pageX - scrollContainerRef.current.offsetLeft;
      const y = e.pageY - scrollContainerRef.current.offsetTop;
      const walkX = (x - panStart.x) * 1.5;
      const walkY = (y - panStart.y) * 1.5;
      scrollContainerRef.current.scrollLeft = panStart.scrollLeft - walkX;
      scrollContainerRef.current.scrollTop = panStart.scrollTop - walkY;
    };

    const handleMouseUp = () => setIsPanning(false);

    if (isPanning) {
      window.addEventListener('mousemove', handleMouseMove, { passive: false });
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isPanning, panStart]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelection(null);
        setActiveEventDetail(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-100/80 dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 select-none transition-colors duration-300">
      {/* 1. Global Filter & Action Bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm z-[140] relative text-left">
        <div className="flex items-center gap-4">
          {/* Grouping Control */}
          <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center px-3 gap-2 border-r border-slate-200 dark:border-slate-800 mr-1">
              <LayoutGrid className="size-3 text-slate-400 dark:text-slate-500" />
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider">Group</span>
            </div>
            {(["Role", "Region"] as const).map(g => (
              <button key={g} onClick={() => setGroupBy(g)} className={cn("px-3 py-1 text-[10px] font-black uppercase rounded-lg transition-all", groupBy === g ? "bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300")}>{g}</button>
            ))}
          </div>

          {/* Interaction Mode Control */}
          <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <button onClick={() => { setIsEditMode(false); setSelection(null); }} className={cn("flex items-center gap-2 px-4 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all", !isEditMode ? "bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700")}><Move className="size-3" /> View</button>
            <button onClick={() => handleEditToggle(true)} className={cn("flex items-center gap-2 px-4 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all", isEditMode ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700")}><Edit3 className="size-3" /> Edit</button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Vertical Density Control */}
          <button 
            onClick={() => { setIsCompact(!isCompact); if(!isCompact) setIsEditMode(false); setSelection(null); }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl border transition-all leading-none",
              isCompact ? "bg-slate-800 dark:bg-indigo-600 border-slate-900 dark:border-indigo-700 text-white shadow-lg" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 shadow-sm"
            )}
          >
            {isCompact ? "Standard View" : "Compact View"}
          </button>

          {/* Zoom Control */}
          <div className="flex items-center bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-2 py-1 shadow-sm transition-all">
            <button onClick={zoomOut} className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors disabled:opacity-20" disabled={viewMode === "Day"}><ZoomOut className="size-4" /></button>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1" />
            <span className="px-3 text-[10px] font-black text-gray-500 dark:text-slate-400 uppercase tracking-widest min-w-[80px] text-center leading-none">{viewMode.toUpperCase()}</span>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1" />
            <button onClick={zoomIn} className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors disabled:opacity-20" disabled={viewMode === "30min"}><ZoomIn className="size-4" /></button>
          </div>
        </div>
      </div>

      {/* 2. Main Scrolling Area */}
      <div 
        ref={scrollContainerRef}
        onMouseDown={handlePanStart}
        className={cn(
          "flex-1 overflow-auto relative scroll-smooth bg-white dark:bg-slate-950 transition-colors duration-300",
          isPanning ? "cursor-grabbing" : (isEditMode ? "cursor-default" : "cursor-grab")
        )}
      >
        <ScheduleGrid 
          scenario={activeScenario} 
          viewMode={viewMode} 
          onSelection={handleDragSelect} 
          selection={selection} 
          isManagerView={isManagerView} 
          isCompact={isCompact} 
          isEditMode={isEditMode}
          regionFilter={regionFilter}
          shiftFilter={shiftFilter}
          groupBy={groupBy}
          now={now}
          onEventClick={setActiveEventDetail}
        />
        
        {selection && <SelectionPopup selection={selection} viewMode={viewMode} onClose={() => setSelection(null)} />}
        {activeEventDetail && <EventDetailPopup event={activeEventDetail} onClose={() => setActiveEventDetail(null)} />}
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function EventDetailPopup({ event, onClose }: { event: any, onClose: () => void }) {
  const getIcon = () => {
    if (event.status === 'Seeking Coverage') return <Search className="size-6 text-rose-500" />;
    if (event.status === 'Covering') return <Handshake className="size-6 text-indigo-500" />;
    if (event.type === 'Holiday') return <Lock className="size-6 text-red-500" />;
    return <Info className="size-6 text-indigo-500" />;
  };

  return (
    <div data-no-pan="true" className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 text-left">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 transition-all">
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl transition-colors">{getIcon()}</div>
            <div className="text-left">
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">{event.type || 'Sync'}</span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{event.title || event.status}</h3>
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-left mb-4 text-slate-900 dark:text-white">
            <p className="text-sm font-black">{new Date(event.startTime).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} - {new Date(event.endTime).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Operational sync period. Review all global coverage metrics before acknowledgement.</p>
        </div>
        <div className="px-8 py-6 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
          <button onClick={onClose} className="w-full px-4 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-widest rounded-xl transition-all">OK</button>
        </div>
      </div>
    </div>
  );
}

function SelectionPopup({ selection, viewMode, onClose }: any) {
  return (
    <div data-no-pan="true" className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[250] bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-6 border border-white/10 dark:border-slate-300">
      <div className="flex flex-col border-r border-white/10 dark:border-slate-300 pr-6 text-left">
        <span className="text-[10px] font-bold text-white/50 dark:text-slate-500 uppercase tracking-widest leading-tight">Market Request</span>
        <span className="text-sm font-bold leading-tight">Range Selected</span>
      </div>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all hover:bg-indigo-500 whitespace-nowrap">REQUEST HELP</button>
      <button onClick={onClose} className="p-2 hover:bg-white/10 dark:hover:bg-slate-200 rounded-full transition-colors"><X className="size-4" /></button>
    </div>
  );
}

function ScheduleGrid({ scenario, viewMode, onSelection, selection, isManagerView, isCompact, isEditMode, regionFilter, shiftFilter, groupBy, now, onEventClick }: any) {
  const start = new Date(scenario.viewDate);
  if (viewMode !== "Day") start.setHours(5, 0, 0);
  const slots: Date[] = [];
  let current = new Date(start);
  const slotCount = viewMode === "Day" ? 14 : 100;
  for (let i = 0; i < slotCount; i++) {
    slots.push(new Date(current));
    if (viewMode === "Day") current.setDate(current.getDate() + 1);
    else current.setMinutes(current.getMinutes() + 30);
  }

  const slotWidth = viewMode === "30min" ? 50 : (viewMode === "1hour" ? 25 : 80);
  const slotDurationMs = viewMode === "Day" ? 24 * 60 * 60 * 1000 : 30 * 60 * 1000;
  const sideHeaderWidth = 288;

  const topHeaders = useMemo(() => {
    const groups: any[] = [];
    slots.forEach((time, i) => {
      const label = viewMode === "Day" 
        ? time.toLocaleDateString([], { month: 'long', year: 'numeric' })
        : time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
      if (groups.length === 0 || groups[groups.length-1].label !== label) groups.push({ label, startIndex: i, count: 1 });
      else groups[groups.length-1].count++;
    });
    return groups;
  }, [slots, viewMode]);

  const nowPos = useMemo(() => {
    const gridStart = new Date(start);
    const diffMs = now.getTime() - gridStart.getTime();
    return (diffMs / slotDurationMs) * slotWidth;
  }, [now, start, slotWidth, slotDurationMs]);

  const isNowVisible = nowPos >= 0 && nowPos < (slots.length * slotWidth);

  const eventPills = useMemo(() => {
    const gridStart = new Date(start);
    const pills: any[] = [];
    if (viewMode !== "Day") {
      scenario.handoffs.forEach((h: any) => {
        slots.forEach((slot, i) => {
          if (slot.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) === h.time) {
            pills.push({ type: 'Handoff', title: 'Handoff', startIdx: i, endIdx: i + 1, left: i * slotWidth, width: slotWidth, color: 'bg-indigo-600', icon: <Clock className="size-2.5" /> });
          }
        });
      });
    }
    scenario.events?.filter((e: ScheduleEvent) => e.type !== 'Holiday').forEach((e: ScheduleEvent) => {
      const eStart = new Date(e.startTime);
      const eEnd = new Date(e.endTime);
      if (eEnd < gridStart || eStart > slots[slots.length-1]) return;
      const startIdx = Math.max(0, (eStart.getTime() - gridStart.getTime()) / slotDurationMs);
      const endIdx = Math.min(slots.length, (eEnd.getTime() - gridStart.getTime()) / slotDurationMs);
      pills.push({ ...e, startIdx, endIdx, left: startIdx * slotWidth, width: (endIdx - startIdx) * slotWidth, color: e.type === 'Maintenance' ? 'bg-amber-500 text-slate-900' : 'bg-purple-500', icon: e.type === 'Maintenance' ? <Wrench className="size-2.5" /> : <Info className="size-2.5" /> });
    });
    pills.sort((a, b) => a.startIdx - b.startIdx || (b.endIdx - b.startIdx) - (a.endIdx - a.startIdx));
    const lanes: any[][] = [[], [], [], []];
    pills.forEach(p => {
      let assignedLane = lanes.findIndex(lane => lane.every(lp => p.startIdx >= lp.endIdx || p.endIdx <= lp.startIdx));
      if (assignedLane === -1) assignedLane = 3;
      lanes[assignedLane].push(p);
      p.top = assignedLane * 22 + 8;
    });
    const activeLanes = lanes.filter(l => l.length > 0).length;
    return { pills, activeLanes };
  }, [scenario, start, slots, slotWidth, slotDurationMs, viewMode]);

  const groupedPeople = useMemo(() => {
    const filtered = scenario.people.filter((p: Person) => {
      if (regionFilter !== "All" && p.region !== regionFilter) return false;
      if (shiftFilter !== "All" && p.shiftSide !== shiftFilter) return false;
      return true;
    });
    const groups: any[] = [];
    if (groupBy === "Role") {
      (["TDO", "ProdOps"] as const).forEach(role => {
        (["NA", "APAC"] as const).forEach(reg => {
          const people = filtered.filter((p: Person) => p.roles.includes(role) && p.region === reg);
          if (people.length > 0) groups.push({ reg, role, people, label: `${role} • ${reg === "NA" ? "Americas" : "Chennai"}` });
        });
      });
    } else {
      (["NA", "APAC"] as const).forEach(reg => {
        (["TDO", "ProdOps"] as const).forEach(role => {
          const people = filtered.filter((p: Person) => p.region === reg && p.roles.includes(role));
          if (people.length > 0) groups.push({ reg, role, people, label: `${reg === "NA" ? "Americas" : "Chennai"} • ${role}` });
        });
      });
    }
    return groups;
  }, [scenario.people, regionFilter, shiftFilter, groupBy]);

  const eventsLaneHeight = isCompact ? 48 : Math.max(64, eventPills.activeLanes * 24 + 16);

  return (
    <div className="relative w-max min-w-full pb-32 transition-colors duration-300">
      {isNowVisible && viewMode !== "Day" && <div className="absolute top-0 bottom-0 w-0.5 bg-indigo-500 z-[5] shadow-[0_0_8px_rgba(99,102,241,0.5)] pointer-events-none transition-all duration-1000" style={{ left: `${nowPos + sideHeaderWidth}px` }} />}

      <div className="sticky top-0 z-[120]">
        <div className="flex bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-8 transition-colors">
          <div className="flex-none border-r border-slate-200 dark:border-slate-800 w-72 bg-white dark:bg-slate-900 sticky left-0 z-[150] h-full flex items-center px-6 shadow-sm transition-colors text-left font-black uppercase tracking-widest text-[10px] text-slate-400 dark:text-slate-500">Timeline</div>
          <div className="flex flex-none">
            {topHeaders.map((group, idx) => (
              <div key={idx} className="flex-none border-r border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center px-4 transition-colors" style={{ width: `${group.count * slotWidth}px` }}>
                <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">{group.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm h-[40px] transition-colors">
          <div className="flex-none border-r border-slate-200 dark:border-slate-800 w-72 bg-white dark:bg-slate-900 sticky left-0 z-[150] h-full flex items-center px-6 transition-colors" />
          <div className="flex flex-none">
            {slots.map((time, i) => {
              const showLabel = viewMode === "Day" ? true : (i % 2 === 0);
              return (
                <div key={i} className={cn("flex-none border-r border-slate-100 dark:border-slate-800 flex items-center justify-center group transition-colors hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20")} style={{ width: `${slotWidth}px` }}>
                  {showLabel && <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase whitespace-nowrap">
                    {viewMode === "Day" ? time.toLocaleDateString([], { weekday: 'short', day: 'numeric' }) : (time.getHours() % 12 || 12) + (time.getHours() >= 12 ? 'p' : 'a')}
                  </span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex border-b border-white/5 dark:border-slate-800 bg-slate-800 dark:bg-slate-950 h-10 shadow-inner text-left transition-colors">
          <div className="flex-none border-r border-white/10 dark:border-slate-800 w-72 px-6 bg-slate-800 dark:bg-slate-950 sticky left-0 z-[150] shadow-[4px_0_12px_rgba(0,0,0,0.3)] text-white text-left flex items-center transition-colors">
            <div className="flex items-center gap-2 text-left text-white"><Lock className="size-3 text-red-400" /><span className="font-black uppercase tracking-[0.2em] text-white text-[9px]">Change Window</span></div>
          </div>
          <div className="flex flex-none">
            {slots.map((time, i) => {
              const freeze = scenario.events?.find((e: ScheduleEvent) => e.type === "Holiday" && new Date(e.startTime) <= time && new Date(e.endTime) > time);
              const maint = scenario.events?.find((e: ScheduleEvent) => e.type === "Maintenance" && new Date(e.startTime) <= time && new Date(e.endTime) > time);
              const status = freeze ? "LOCKED" : (maint ? "CAUTION" : "OPEN");
              return (
                <div key={i} onClick={() => { if(freeze) onEventClick(freeze); else if(maint) onEventClick(maint); }}
                     className={cn("flex-none border-r border-white/5 dark:border-slate-800 relative flex flex-col items-center justify-center transition-all cursor-pointer", status === "LOCKED" ? "bg-red-600/90 dark:bg-red-900/80 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.1)_4px,rgba(255,255,255,0.1)_8px)]" : (status === "CAUTION" ? "bg-amber-500/80 dark:bg-amber-900/80" : "bg-emerald-500/10 dark:bg-emerald-900/10"))} 
                     style={{ width: `${slotWidth}px` }}>
                  {status === "LOCKED" && i % (viewMode === "Day" ? 1 : 4) === 0 && <span className="text-[7px] font-black text-white/80 animate-pulse uppercase">Locked</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className={cn("flex border-b border-white/10 dark:border-slate-800 bg-slate-900 dark:bg-slate-950 transition-all")} style={{ height: `${eventsLaneHeight}px` }}>
          <div className="flex-none border-r border-white/10 dark:border-slate-800 w-72 px-6 bg-slate-900 dark:bg-slate-950 sticky left-0 z-[150] shadow-[4px_0_12px_rgba(0,0,0,0.3)] text-left flex items-center text-white font-black uppercase text-[10px] transition-colors">Events & Alerts</div>
          <div className="flex-1 relative h-full">
            {eventPills.pills.map((p, idx) => (
              <div key={idx} onClick={() => onEventClick(p)} className={cn("absolute h-[18px] rounded-md px-2 flex items-center gap-1.5 cursor-pointer hover:brightness-125 hover:scale-[1.01] transition-all shadow-md z-10 overflow-hidden", p.color)} style={{ left: `${p.left + 8}px`, width: `${p.width - 4}px`, top: `${p.top}px` }}>
                {p.icon}<span className="text-[9px] font-black uppercase tracking-tighter truncate whitespace-nowrap">{p.width > 40 ? p.title : ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
        {groupedPeople.map((group, gIdx) => (
          <div key={gIdx} className="border-b border-slate-100 dark:border-slate-800 text-left">
            <div className={cn("flex sticky left-0 z-[75] shadow-sm border-b border-slate-100 dark:border-slate-800 h-10 transition-all text-left", group.reg === "NA" ? "bg-indigo-50/95 dark:bg-indigo-900/20" : "bg-emerald-50/95 dark:bg-emerald-900/20")}>
              <div className="flex-none w-72 px-6 flex items-center justify-between border-r border-slate-200 dark:border-slate-800 sticky left-0 z-[80] bg-inherit h-full text-left">
                <div className="flex items-center gap-2 text-left"><div className={cn("size-2 rounded-full", group.reg === "NA" ? "bg-indigo-500" : "bg-emerald-500")} /><span className="text-[10px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{group.label}</span></div>
                <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500">{group.people.length} Staff</span>
              </div>
              <div className="flex flex-none">
                {slots.map((time, i) => {
                  const hour = time.getHours();
                  const isActivePeriod = group.reg === "NA" ? (hour >= 6 && hour < 18) : (hour >= 18 || hour < 6);
                  return (
                    <div key={i} className="flex-none border-r border-slate-200/50 dark:border-slate-800 relative flex items-center justify-center transition-colors" style={{ width: `${slotWidth}px` }}>
                      <div className="flex items-center gap-1 opacity-60"><div className={cn("size-1 rounded-full", isActivePeriod ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700")} /><span className={cn("text-[7px] font-black text-slate-500 dark:text-slate-400")}>{isActivePeriod ? '2/2' : '0/0'}</span></div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-900">
              {group.people.map((person: Person) => (
                <PersonTimelineRow key={person.id} person={person} slots={slots} scenario={scenario} viewMode={viewMode} onSelection={onSelection} selection={selection} isCompact={isCompact} slotWidth={slotWidth} slotDurationMs={slotDurationMs} isEditMode={isEditMode} onEventClick={onEventClick} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonTimelineRow({ person, slots, scenario, viewMode, onSelection, selection, isCompact, slotWidth, slotDurationMs, isEditMode, onEventClick }: {
  person: Person;
  slots: Date[];
  scenario: Scenario;
  viewMode: ViewMode;
  onSelection: any;
  selection: SelectionContext | null;
  isCompact: boolean;
  slotWidth: number;
  slotDurationMs: number;
  isEditMode: boolean;
  onEventClick: (event: any) => void;
}) {
  const [dragStart, setDragStart] = useState<number | null>(null);
  const isWorkingThisDay = (date: Date) => {
    const day = date.getDay();
    const hour = date.getHours();
    const isFront = (day >= 0 && day <= 2) || (day === 3 && person.wednesdayRotation === "Even");
    const isBack = (day >= 4 && day <= 6) || (day === 3 && person.wednesdayRotation === "Odd");
    const isActiveSide = person.shiftSide === "Front" ? isFront : isBack;
    return isActiveSide && (person.region === "NA" ? (hour >= 6 && hour < 18) : (hour >= 18 || hour < 6));
  };
  const shiftBlocks = useMemo(() => {
    const blocks: any[] = [];
    for (let s = 0; s < slots.length; s++) {
      const time = slots[s];
      const hour = time.getHours();
      const day = time.getDay();
      const isFront = (day >= 0 && day <= 2) || (day === 3 && person.wednesdayRotation === "Even");
      const isBack = (day >= 4 && day <= 6) || (day === 3 && person.wednesdayRotation === "Odd");
      const isActiveSide = person.shiftSide === "Front" ? isFront : isBack;
      if (isActiveSide) {
        const isNAWork = person.region === "NA" && hour >= 6 && hour < 18;
        const isAPACWork = person.region === "APAC" && (hour >= 18 || hour < 6);
        if (isNAWork || isAPACWork) {
          if (blocks.length === 0 || blocks[blocks.length-1].end !== s) blocks.push({ start: s, end: s + 1 });
          else blocks[blocks.length-1].end = s + 1;
        }
      }
    }
    return blocks;
  }, [person, slots]);

  const personStatuses = useMemo(() => {
    interface SpanningBlock extends ActualStatusBlock {
      left: number;
      width: number;
    }
    const blocks: SpanningBlock[] = [];
    const personActuals = scenario.actualStatuses.filter((s:ActualStatusBlock) => s.personId === person.id);
    const gridStart = slots[0];
    const gridEnd = new Date(slots[slots.length-1].getTime() + slotDurationMs);
    personActuals.forEach((s: ActualStatusBlock) => {
      const sStart = new Date(s.startTime);
      const sEnd = new Date(s.endTime);
      if (sEnd <= gridStart || sStart >= gridEnd) return;
      const startIdx = Math.max(0, (sStart.getTime() - gridStart.getTime()) / slotDurationMs);
      const endIdx = Math.min(slots.length, (sEnd.getTime() - gridStart.getTime()) / slotDurationMs);
      blocks.push({ ...s, left: startIdx * slotWidth, width: (endIdx - startIdx) * slotWidth });
    });
    return blocks;
  }, [person.id, scenario.actualStatuses, slots, slotWidth, slotDurationMs]);

  return (
    <div className={cn("flex group hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-slate-900 dark:text-slate-100", isCompact ? "h-6" : "h-12")} onMouseUp={() => setDragStart(null)}>
      <div className="flex-none border-r border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-950 sticky left-0 z-[60] shadow-sm transition-all h-full w-72 px-6 text-left">
        <div className="flex items-center gap-3 overflow-hidden text-left">
          <div className="relative flex-none text-left">
            <div className={cn("rounded bg-gradient-to-tr border flex items-center justify-center shadow-sm transition-all", isCompact ? "size-4" : "size-8", "from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border-slate-200 dark:border-slate-700")}>
              <span className={cn("font-black text-slate-600 dark:text-slate-400 transition-colors", isCompact ? "text-[6px]" : "text-[10px]")}>{person.name.split(' ').map((n:string) => n[0]).join('')}</span>
            </div>
            <div className={cn("absolute -bottom-0.5 -right-0.5 rounded-full border border-white dark:border-slate-900 shadow-sm", isCompact ? "size-1.5" : "size-2.5", person.location === "Unavailable" ? "bg-red-500" : STATUS_STYLES[person.location]?.color || "bg-gray-300")} />
          </div>
          <div className="flex flex-col overflow-hidden text-left text-slate-900 dark:text-slate-100">
            <span className={cn("font-bold leading-tight truncate", isCompact ? "text-[9px]" : "text-xs")}>{person.name}</span>
            {!isCompact && <div className="flex items-center gap-1 mt-0.5 text-left text-slate-400 dark:text-slate-500 font-bold"><span className={cn("text-[6px] font-black px-1 rounded border border-slate-200 dark:border-slate-800 uppercase tracking-wider")}>{person.city}</span><span className="text-[6px] font-bold uppercase">{person.shiftSide}</span></div>}
          </div>
        </div>
      </div>
      <div className="flex-none flex relative py-1 select-none z-[10] transition-colors duration-300">
        <div className="absolute inset-0 z-0 flex px-2 text-slate-900 dark:text-slate-100 opacity-50">
          {slots.map((time, i) => (
            <div key={i} className={cn("flex-none border-r border-slate-100 dark:border-slate-800/50 relative", (time.getHours() === 6 || time.getHours() === 18) && time.getMinutes() === 0 && viewMode !== "Day" ? "bg-indigo-500/10 ring-1 ring-indigo-500/20" : "")} style={{ width: `${slotWidth}px` }} />
          ))}
        </div>
        {shiftBlocks.map((block, idx) => (
          <div key={idx} className="absolute top-1 h-4 z-10 pointer-events-none flex px-2 text-left" style={{ marginLeft: `${block.start * slotWidth}px`, width: `${(block.end - block.start) * slotWidth}px` }}>
             <div className="bg-indigo-50/80 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded flex items-center px-2 shadow-sm w-full transition-all group-hover:bg-indigo-100/50"><span className="text-[6px] font-black text-indigo-400 dark:text-indigo-500 uppercase tracking-widest whitespace-nowrap">Planned Shift</span></div>
          </div>
        ))}
        <div className="absolute inset-0 z-[15] flex px-2 pointer-events-none">
          {personStatuses.map((s, idx) => (
            <div key={idx} onClick={(e) => { e.stopPropagation(); onEventClick(s); }}
                 className={cn(
                   "absolute rounded shadow-sm border border-white/20 dark:border-white/10 flex items-center justify-center transition-all pointer-events-auto cursor-pointer hover:brightness-110",
                   isCompact ? "inset-y-0.5" : "inset-y-1",
                   s.status === 'Covering' ? "bg-indigo-600 dark:bg-indigo-500" : (s.status === 'Seeking Coverage' ? "bg-rose-500 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.2)_4px,rgba(255,255,255,0.2)_8px)]" : STATUS_STYLES[s.status].color)
                 )}
                 style={{ left: `${s.left + 8}px`, width: `${s.width - 4}px` }}>
              {!isCompact && (
                <div className="flex items-center gap-1.5 px-2 overflow-hidden">
                  {s.status === "Seeking Coverage" && <Search className="size-2 text-white" />}
                  {s.status === "Covering" && <Handshake className="size-2 text-white" />}
                  {s.status === "Office" && <MapPin className="size-2 text-white/60" />}
                  {s.status === "Remote" && <Home className="size-2 text-white/60" />}
                  {s.status === "Traveling" && <Car className="size-2 text-white animate-pulse" />}
                  {s.width > 60 && <span className="text-[7px] font-black text-white/90 uppercase tracking-tighter truncate">{s.status}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="relative flex-none flex px-2 gap-px z-20">
          {slots.map((time, i) => {
            const isSelected = !isCompact && selection?.type === 'person' && selection.id === person.id && i >= selection.start && i <= selection.end;
            return (
              <div key={i} onMouseDown={(e) => isEditMode && !isCompact && (setDragStart(i), onSelection('person', person.id, i, i, i))} 
                   onMouseEnter={() => isEditMode && !isCompact && dragStart !== null && onSelection('person', person.id, dragStart, i, dragStart)}
                   className={cn("flex-none relative transition-all rounded group/cell", (isEditMode && !isCompact) ? "cursor-crosshair hover:bg-indigo-50/5 grid-cell-interactive" : "cursor-grab", isSelected ? "bg-indigo-600 ring-2 ring-white ring-inset z-30 scale-[1.05]" : "")} style={{ width: `${slotWidth}px` }}>
                {isSelected && <div className="absolute inset-0 bg-white/20 m-0.5 rounded" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
