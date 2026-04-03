
'use client';

import React, { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MOCK_GRAPH_DATA, GraphNode, GraphLink } from '@/lib/mock-data';

// Dynamically import to avoid SSR issues with canvas
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { 
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-card rounded-lg border border-border">Loading Neural Map...</div>
});

interface KnowledgeGraphProps {
  onNodeClick: (node: any) => void;
  filterType?: string;
}

export default function KnowledgeGraph({ onNodeClick, filterType }: KnowledgeGraphProps) {
  const fgRef = useRef<any>();
  const [data, setData] = useState(MOCK_GRAPH_DATA);

  useEffect(() => {
    if (filterType && filterType !== 'All') {
      const filteredNodes = MOCK_GRAPH_DATA.nodes.filter(n => n.type === filterType);
      const nodeIds = new Set(filteredNodes.map(n => n.id));
      const filteredLinks = MOCK_GRAPH_DATA.links.filter(l => 
        nodeIds.has(l.source as string) || nodeIds.has(l.target as string)
      );
      setData({ nodes: filteredNodes, links: filteredLinks });
    } else {
      setData(MOCK_GRAPH_DATA);
    }
  }, [filterType]);

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'Radiation Type': return '#FF5151'; // Red
      case 'Biological Sample': return '#51FF8C'; // Green
      case 'Experiment': return '#518CFF'; // Blue (Primary)
      case 'Finding': return '#FFEB51'; // Yellow
      case 'Publication': return '#75DBED'; // Cyan (Accent)
      default: return '#A0A0A0';
    }
  };

  return (
    <div className="w-full h-full min-h-[500px] relative mission-control-grid rounded-xl border border-border/50 overflow-hidden bg-background/50">
      <ForceGraph2D
        ref={fgRef}
        graphData={data}
        nodeLabel={(node: any) => `${node.name} (${node.type})`}
        nodeColor={(node: any) => getNodeColor(node.type)}
        nodeVal={(node: any) => node.val || 10}
        linkColor={() => 'rgba(255, 255, 255, 0.15)'}
        linkDirectionalArrowLength={3.5}
        linkDirectionalArrowRelPos={1}
        onNodeClick={onNodeClick}
        backgroundColor="rgba(0,0,0,0)"
        cooldownTicks={100}
        onEngineStop={() => fgRef.current?.zoomToFit(400, 50)}
        nodeCanvasObject={(node: any, ctx, globalScale) => {
          const label = node.name;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Inter`;
          const textWidth = ctx.measureText(label).width;
          const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);

          ctx.fillStyle = getNodeColor(node.type);
          ctx.beginPath();
          ctx.arc(node.x, node.y, (node.val || 10) / globalScale + 2, 0, 2 * Math.PI, false);
          ctx.fill();

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = 'white';
          ctx.fillText(label, node.x, node.y + (node.val || 10) / globalScale + 6);
        }}
      />
      <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 bg-black/40 backdrop-blur-md p-3 rounded-lg border border-white/10">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#FF5151]" /> <span className="text-xs text-muted-foreground font-medium">Radiation</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#51FF8C]" /> <span className="text-xs text-muted-foreground font-medium">Biology</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#518CFF]" /> <span className="text-xs text-muted-foreground font-medium">Experiment</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#75DBED]" /> <span className="text-xs text-muted-foreground font-medium">Publication</span></div>
      </div>
    </div>
  );
}
