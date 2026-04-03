
'use client';

import React, { useState } from 'react';
import KnowledgeGraph from '@/components/graph/KnowledgeGraph';
import SummaryDrawer from '@/components/graph/SummaryDrawer';
import NLPAnalyzer from '@/components/dashboard/NLPAnalyzer';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Database, Network, Microscope, BrainCircuit } from 'lucide-react';

export default function ScientistView() {
  const [selectedNode, setSelectedNode] = useState<any | null>(null);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        <Tabs defaultValue="map" className="flex-1 flex flex-col">
          <Card className="flex-1 bg-card/40 border-border/50 backdrop-blur-sm overflow-hidden flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4">
              <div className="flex items-center gap-3">
                <Network className="w-5 h-5 text-primary" />
                <CardTitle className="text-xl font-headline">Intelligence Workspace</CardTitle>
              </div>
              <TabsList className="bg-background/50 border border-white/5">
                <TabsTrigger value="map" className="gap-2"><Network className="w-4 h-4" /> Graph Map</TabsTrigger>
                <TabsTrigger value="nlp" className="gap-2"><BrainCircuit className="w-4 h-4" /> Live NLP</TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent className="p-0 flex-1 min-h-[600px] relative">
              <TabsContent value="map" className="m-0 h-full">
                <div className="absolute top-4 right-4 z-10">
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-[180px] bg-background/80 backdrop-blur-md border-white/10">
                      <SelectValue placeholder="Filter Entity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Entities</SelectItem>
                      <SelectItem value="Radiation Type">Radiation Types</SelectItem>
                      <SelectItem value="Biological Sample">Bio-Samples</SelectItem>
                      <SelectItem value="Experiment">Experiments</SelectItem>
                      <SelectItem value="Gene">Genetics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <KnowledgeGraph onNodeClick={setSelectedNode} filterType={filterType} />
              </TabsContent>
              <TabsContent value="nlp" className="m-0 p-6 h-full overflow-y-auto">
                <NLPAnalyzer />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <Card className="bg-card/40 border-border/50 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Microscope className="w-5 h-5 text-accent" />
              <CardTitle className="text-lg">Semantic Entity Search</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                className="pl-10 bg-background/50 border-white/10" 
                placeholder="Query publications (e.g. 'DNA damage')" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="mt-6 space-y-4">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Recent Findings</p>
              {[
                { title: 'TP53 Mutation Patterns', confidence: '98%' },
                { title: 'Gamma Ray Absorption Coeff.', confidence: '92%' },
                { title: 'ISS Rodent Habitat Air Quality', confidence: '87%' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-background/30 border border-white/5 group hover:border-primary/50 transition-colors cursor-pointer">
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="text-[10px] bg-primary/20 text-primary px-2 py-1 rounded-full font-bold">{item.confidence} Match</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/40 border-border/50 backdrop-blur-sm flex-1">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-accent" />
              <CardTitle className="text-lg">Extracted Catalog</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               <div className="flex justify-between text-xs text-muted-foreground font-bold uppercase pb-2 border-b border-white/5">
                 <span>ID</span>
                 <span>Entity Name</span>
                 <span>Status</span>
               </div>
               {[
                 { id: 'rad-55', name: 'Proton Beam', status: 'Verified' },
                 { id: 'bio-12', name: 'Human Myocyte', status: 'Pending' },
                 { id: 'exp-99', name: 'Gateway Alpha', status: 'Verified' },
                 { id: 'pub-608', name: 'Tech Paper 608', status: 'Processing' }
               ].map((e, idx) => (
                 <div key={idx} className="flex justify-between items-center text-sm py-1">
                   <span className="font-mono text-xs text-primary">{e.id}</span>
                   <span className="font-medium text-foreground/80">{e.name}</span>
                   <span className={`text-[10px] uppercase font-bold ${e.status === 'Verified' ? 'text-green-400' : 'text-orange-400'}`}>{e.status}</span>
                 </div>
               ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <SummaryDrawer 
        node={selectedNode} 
        isOpen={!!selectedNode} 
        onClose={() => setSelectedNode(null)} 
      />
    </div>
  );
}
