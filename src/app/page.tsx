import { ScheduleExplorer } from "../components/scheduling/ScheduleExplorer";
import Link from 'next/link';
import { ShoppingCart, Users, Activity, Settings } from 'lucide-react';
import { ThemeToggle } from "../components/ThemeToggle";

export default function Home() {
  return (
    <main className="h-screen bg-slate-100/80 dark:bg-slate-950 p-4 lg:p-8 font-sans overflow-hidden flex flex-col transition-colors duration-300">
      <div className="max-w-[1800px] w-full mx-auto space-y-6 flex-1 flex flex-col min-h-0">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between flex-none">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">Ops Command Center</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest flex items-center gap-2">
              <Activity className="size-4 text-emerald-500 animate-pulse" />
              Global System Status: Operational
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl transition-all">
              <Link href="/" className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg transition-all">
                <Users className="size-4" /> Roster Grid
              </Link>
              <Link href="/market" className="flex items-center gap-2 px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                <ShoppingCart className="size-4" /> Marketplace
              </Link>
              <Link href="/manage" className="flex items-center gap-2 px-6 py-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                <Settings className="size-4" /> Manager Hub
              </Link>
            </div>
          </div>
        </div>

        {/* Main Component Container */}
        <div className="flex-1 min-h-0">
          <ScheduleExplorer />
        </div>
      </div>
    </main>
  );
}
