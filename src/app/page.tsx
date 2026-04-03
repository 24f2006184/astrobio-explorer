
'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import ScientistView from '@/components/dashboard/ScientistView';
import ManagerView from '@/components/dashboard/ManagerView';
import MissionArchitectView from '@/components/dashboard/MissionArchitectView';
import { UserRole, USER_ROLES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Terminal, LayoutDashboard, Database, HelpCircle } from 'lucide-react';

export default function DashboardPage() {
  const [role, setRole] = useState<UserRole>(USER_ROLES.SCIENTIST);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar currentRole={role} onRoleChange={setRole} />
      
      <main className="flex-1 mt-16 p-6 overflow-y-auto max-w-[1600px] mx-auto w-full">
        {/* Breadcrumb / Header Area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-primary font-mono text-[10px] uppercase tracking-widest mb-1">
              <Terminal className="w-3 h-3" />
              <span>System Status: Online</span>
              <span className="opacity-30">|</span>
              <span>Uplink: Active</span>
            </div>
            <h2 className="text-3xl font-headline font-bold">Mission Control Dashboard</h2>
            <p className="text-muted-foreground mt-1 text-sm">Exploration of NASA bioscience publications and entity relationship graphs.</p>
          </div>

          <div className="flex items-center gap-3 bg-card/50 p-1.5 rounded-xl border border-white/5">
             <Tabs value={role} onValueChange={(v) => setRole(v as UserRole)}>
                <TabsList className="bg-transparent h-auto p-0 gap-1">
                  <TabsTrigger 
                    value={USER_ROLES.SCIENTIST} 
                    className="data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all"
                  >
                    Research
                  </TabsTrigger>
                  <TabsTrigger 
                    value={USER_ROLES.MANAGER} 
                    className="data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all"
                  >
                    Intelligence
                  </TabsTrigger>
                  <TabsTrigger 
                    value={USER_ROLES.MISSION_ARCHITECT} 
                    className="data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all"
                  >
                    Safety
                  </TabsTrigger>
                </TabsList>
             </Tabs>
          </div>
        </div>

        {/* Dynamic Content based on Role */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          {role === USER_ROLES.SCIENTIST && <ScientistView />}
          {role === USER_ROLES.MANAGER && <ManagerView />}
          {role === USER_ROLES.MISSION_ARCHITECT && <MissionArchitectView />}
        </div>
      </main>

      {/* Futuristic Bottom Bar */}
      <footer className="h-10 border-t border-white/5 bg-background/80 backdrop-blur-md px-6 flex items-center justify-between text-[10px] font-mono text-muted-foreground/60">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><LayoutDashboard className="w-3 h-3" /> NODE_STATE: SYNCED</span>
          <span className="flex items-center gap-1"><Database className="w-3 h-3" /> DB_LATENCY: 12ms</span>
        </div>
        <div className="flex items-center gap-4">
          <span>&copy; 2024 NASA ASTROBIO-EXPLORER PROGRAM</span>
          <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1 hover:text-primary"><HelpCircle className="w-3 h-3" /> SUPPORT</Button>
        </div>
      </footer>
    </div>
  );
}
