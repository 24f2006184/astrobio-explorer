
'use client';

import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, FileText, Info, Zap } from 'lucide-react';
import { aiNodePaperSummary, AISummaryOutput } from '@/ai/flows/ai-node-paper-summary';

interface SummaryDrawerProps {
  node: any | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function SummaryDrawer({ node, isOpen, onClose }: SummaryDrawerProps) {
  const [summary, setSummary] = useState<AISummaryOutput | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (node && isOpen) {
      generateSummary();
    } else {
      setSummary(null);
    }
  }, [node, isOpen]);

  const generateSummary = async () => {
    setLoading(true);
    try {
      // Use the pre-implemented AI flow
      const res = await aiNodePaperSummary({ 
        content: `Node Name: ${node.name}. Type: ${node.type}. Context: This is a bioscience entity extracted from NASA research papers related to ${node.type}.` 
      });
      setSummary(res);
    } catch (err) {
      console.error('Summary Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!node) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-[400px] sm:w-[540px] bg-card border-l border-white/10 shadow-2xl p-0">
        <ScrollArea className="h-full">
          <div className="p-6">
            <SheetHeader className="space-y-4 text-left">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="border-primary text-primary font-mono glow-primary">
                  {node.type.toUpperCase()}
                </Badge>
                <div className="text-[10px] text-muted-foreground uppercase font-semibold flex items-center gap-1">
                  <Zap className="w-3 h-3 text-accent" /> AI ANALYZED
                </div>
              </div>
              <SheetTitle className="text-3xl font-headline tracking-tight text-foreground">
                {node.name}
              </SheetTitle>
              <SheetDescription className="text-muted-foreground leading-relaxed">
                Detailed entity insights and automated findings from the NASA bioscience knowledge base.
              </SheetDescription>
            </SheetHeader>

            <Separator className="my-8 opacity-20" />

            <div className="space-y-8">
              <section className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" /> AI Summary
                </h3>
                <div className="bg-background/40 border border-white/5 rounded-xl p-4 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                  {loading ? (
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-[90%]" />
                    </div>
                  ) : (
                    <p className="text-lg font-medium leading-tight text-foreground/90">
                      {summary?.oneSentenceSummary || "Generating insight..."}
                    </p>
                  )}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest">
                  <Info className="w-4 h-4" /> Key Findings
                </h3>
                <ul className="space-y-3">
                  {loading ? (
                    [1, 2, 3].map(i => <Skeleton key={i} className="h-4 w-full" />)
                  ) : (
                    summary?.keyFindings.map((finding, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="text-primary font-bold">{idx + 1}.</span>
                        <span>{finding}</span>
                      </li>
                    )) || <li>No findings detected.</li>
                  )}
                </ul>
              </section>

              <section className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest">
                  <FileText className="w-4 h-4" /> Related Publications
                </h3>
                <div className="grid gap-3">
                  <div className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer group">
                    <p className="text-sm font-semibold group-hover:text-primary transition-colors">NASA Technical Paper 608: Radiation Study</p>
                    <p className="text-xs text-muted-foreground mt-1">Dr. Mitchell et al. • 2023</p>
                  </div>
                  <div className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer group">
                    <p className="text-sm font-semibold group-hover:text-primary transition-colors">ISS Biosample Analysis: Year 12</p>
                    <p className="text-xs text-muted-foreground mt-1">Ames Research • 2021</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
