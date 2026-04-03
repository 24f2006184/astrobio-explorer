
'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, Thermometer, Radio, Zap } from 'lucide-react';

export default function MissionArchitectView() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Mission Critical Risks: Project Artemis</CardTitle>
              </div>
              <Badge className="bg-destructive/20 text-destructive border-destructive/20 font-bold tracking-tight">HIGH RISK STATUS</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { label: 'GCR Exposure Resistance', risk: 'Medium', value: 68, description: 'Galaxy Cosmic Radiation shielding protocols currently at Phase 2.' },
              { label: 'Biological Sample Integrity', risk: 'Low', value: 92, description: 'Preservation of Mus musculus samples exceeding requirements.' },
              { label: 'Long-term Osteo Health', risk: 'High', value: 41, description: 'Aggregated findings suggest severe bone loss in Mars transit durations.' },
              { label: 'Vision System Impact (SANS)', risk: 'Medium', value: 74, description: 'Intracranial pressure findings stabilized but require monitoring.' }
            ].map((risk, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{risk.label}</span>
                    <Badge variant="outline" className={`text-[10px] font-bold ${risk.risk === 'High' ? 'text-destructive' : risk.risk === 'Medium' ? 'text-orange-400' : 'text-green-400'}`}>
                      {risk.risk} RISK
                    </Badge>
                  </div>
                  <span className="text-sm font-mono">{risk.value}% Safety Score</span>
                </div>
                <Progress value={risk.value} className="h-2 bg-white/5" />
                <p className="text-xs text-muted-foreground">{risk.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
             <CardHeader>
               <div className="flex items-center gap-2">
                 <AlertTriangle className="w-5 h-5 text-destructive animate-pulse-subtle" />
                 <CardTitle className="text-base">Top Radiation Findings</CardTitle>
               </div>
             </CardHeader>
             <CardContent className="space-y-3">
               {[
                 'High-LET particles show 4x DNA fragmentation vs predicted.',
                 'Gamma-induced oxidative stress remains elevated post-shielding.',
                 'Solar particle events correlate strongly with metabolic drift.'
               ].map((f, i) => (
                 <div key={i} className="flex gap-2 text-xs text-muted-foreground">
                   <span className="text-destructive font-bold">•</span>
                   {f}
                 </div>
               ))}
             </CardContent>
           </Card>

           <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
             <CardHeader>
               <div className="flex items-center gap-2">
                 <Zap className="w-5 h-5 text-accent" />
                 <CardTitle className="text-base">Biological Mitigation Strategies</CardTitle>
               </div>
             </CardHeader>
             <CardContent className="space-y-3">
               {[
                 'Pharmacological intervention for TP53 protection identified.',
                 'Optimized exercise regimes for microgravity bone health.',
                 'Dietary antioxidants effectively lowering stress markers.'
               ].map((f, i) => (
                 <div key={i} className="flex gap-2 text-xs text-muted-foreground">
                   <span className="text-accent font-bold">•</span>
                   {f}
                 </div>
               ))}
             </CardContent>
           </Card>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Real-time Telemetry (Sim)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="p-2 rounded-lg bg-primary/10 border border-primary/20"><Radio className="w-5 h-5 text-primary" /></div>
                 <div>
                   <p className="text-[10px] text-muted-foreground uppercase font-bold">ISS Rad Monitor</p>
                   <p className="font-headline">0.42 mSv/hr</p>
                 </div>
               </div>
               <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="p-2 rounded-lg bg-accent/10 border border-accent/20"><Thermometer className="w-5 h-5 text-accent" /></div>
                 <div>
                   <p className="text-[10px] text-muted-foreground uppercase font-bold">Biomodule Core</p>
                   <p className="font-headline">37.2°C</p>
                 </div>
               </div>
               <span className="w-2 h-2 rounded-full bg-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/40 border-border/50 backdrop-blur-sm border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-tighter">Mission Architect Directive</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              "Focus ingestion priorities on Galactic Cosmic Radiation (GCR) impacts on human hematopoietic stem cells. Current models in the knowledge graph suggest a 15% discrepancy between simulated and observed data in Tech Paper 608."
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">NASA</div>
              <span className="text-[10px] font-mono opacity-50">TX-ARTHUR-01-LOG</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
