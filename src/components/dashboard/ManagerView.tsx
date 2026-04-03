
'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Activity, FileText, Share2, TrendingUp, Users } from 'lucide-react';

const DATA_PUBLICATION_TREND = [
  { name: 'Jan', papers: 12 },
  { name: 'Feb', papers: 19 },
  { name: 'Mar', papers: 15 },
  { name: 'Apr', papers: 22 },
  { name: 'May', papers: 30 },
  { name: 'Jun', papers: 28 },
];

const DATA_ENTITY_DISTRIBUTION = [
  { name: 'Radiation', count: 45 },
  { name: 'Genetics', count: 32 },
  { name: 'Microgravity', count: 28 },
  { name: 'Bone Health', count: 18 },
  { name: 'Vision', count: 12 },
];

export default function ManagerView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Publications', value: '608', icon: FileText, color: 'text-primary' },
          { label: 'Active Researchers', value: '124', icon: Users, color: 'text-accent' },
          { label: 'Identified Entities', value: '4,281', icon: Activity, color: 'text-green-400' },
          { label: 'Graph Density', value: '0.64', icon: Share2, color: 'text-orange-400' }
        ].map((stat, idx) => (
          <Card key={idx} className="bg-card/40 border-border/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  <p className="text-3xl font-headline mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color} opacity-80`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Ingestion Pipeline Progress</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA_PUBLICATION_TREND}>
                <defs>
                  <linearGradient id="colorPapers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#518CFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#518CFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141C24', border: '1px solid #334155' }}
                  itemStyle={{ color: '#518CFF' }}
                />
                <Area type="monotone" dataKey="papers" stroke="#518CFF" fillOpacity={1} fill="url(#colorPapers)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-accent" />
              <CardTitle className="text-lg">Knowledge Entity Distribution</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA_ENTITY_DISTRIBUTION}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#141C24', border: '1px solid #334155' }}
                />
                <Bar dataKey="count" fill="#75DBED" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Top Ingested Papers Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: 'pub-608', title: 'Solar Radiation Assessment ISS 2024', status: 'Completed', entities: 42, summary: 'Comprehensive analysis of radiation shielding effectiveness.' },
              { id: 'pub-592', title: 'Bone Mineral Density Rodent Study', status: 'Completed', entities: 28, summary: 'New findings on rapid bone loss in microgravity conditions.' },
              { id: 'pub-601', title: 'Deep Space Gene Expression Alterations', status: 'Review', entities: 56, summary: 'Observation of significant TP53 mutation rate increases.' }
            ].map((paper, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-background/30 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary">{paper.id}</span>
                    <h4 className="font-semibold text-foreground/90">{paper.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{paper.summary}</p>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                   <div className="text-center">
                     <p className="text-[10px] text-muted-foreground uppercase font-bold">Entities</p>
                     <p className="font-headline text-lg">{paper.entities}</p>
                   </div>
                   <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${paper.status === 'Completed' ? 'bg-green-400/10 text-green-400 border-green-400/20' : 'bg-orange-400/10 text-orange-400 border-orange-400/20'}`}>
                     {paper.status}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
