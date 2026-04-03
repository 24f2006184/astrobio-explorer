
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BrainCircuit, Loader2, Sparkles, Network, ArrowRight } from 'lucide-react';
import { extractGraphData, AiDataExtractionForGraphOutput } from '@/ai/flows/ai-data-extraction-for-graph';

export default function NLPAnalyzer() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiDataExtractionForGraphOutput | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const data = await extractGraphData({ documentContent: text });
      setResult(data);
    } catch (error) {
      console.error('NLP Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-primary" /> Input Raw Bioscience Document
        </label>
        <Textarea 
          placeholder="Paste NASA research text here (e.g., 'Radiation exposure in ISS study resulted in DNA fragmentation of human blood samples...')"
          className="min-h-[150px] bg-background/50 border-white/10 font-sans text-sm leading-relaxed"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button 
          onClick={handleAnalyze} 
          disabled={loading || !text.trim()} 
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing NLP Pipeline...
            </>
          ) : (
            <>
              <BrainCircuit className="mr-2 h-4 w-4" />
              Analyze Entities & Relationships
            </>
          )}
        </Button>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <Card className="bg-background/40 border-white/5 h-[300px] flex flex-col">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Extracted Entities</span>
              <Badge variant="outline" className="text-[10px]">{result.entities.length}</Badge>
            </div>
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-2">
                {result.entities.map((entity) => (
                  <div key={entity.id} className="p-2 rounded bg-white/5 border border-white/5 hover:border-primary/30 transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{entity.name}</span>
                      <Badge className="text-[8px] h-4 uppercase">{entity.type}</Badge>
                    </div>
                    {entity.description && (
                      <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{entity.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          <Card className="bg-background/40 border-white/5 h-[300px] flex flex-col">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Neural Links</span>
              <Badge variant="outline" className="text-[10px]">{result.relationships.length}</Badge>
            </div>
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-2">
                {result.relationships.map((rel, idx) => (
                  <div key={idx} className="p-2 rounded bg-white/5 border border-white/5 flex items-center gap-2">
                    <div className="flex-1 truncate text-xs font-mono text-primary text-right">{rel.sourceId}</div>
                    <div className="flex flex-col items-center px-2">
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[8px] font-bold text-accent uppercase">{rel.type}</span>
                    </div>
                    <div className="flex-1 truncate text-xs font-mono text-primary">{rel.targetId}</div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>
      )}

      {!result && !loading && (
        <div className="h-[200px] border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center text-muted-foreground opacity-50">
          <Network className="w-8 h-8 mb-2" />
          <p className="text-xs font-medium">Results will appear here after analysis</p>
        </div>
      )}
    </div>
  );
}
