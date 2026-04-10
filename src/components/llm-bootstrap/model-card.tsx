'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LLMModel } from '@/lib/llm-data';
import { 
  Trophy, 
  Cpu, 
  FileText, 
  CheckCircle,
  Zap,
  Brain,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModelCardProps {
  model: LLMModel;
  isSelected: boolean;
  onClick: () => void;
}

export function ModelCard({ model, isSelected, onClick }: ModelCardProps) {
  const categoryColors = {
    'open-source': 'bg-green-500/10 text-green-600 border-green-200 dark:border-green-800',
    'proprietary': 'bg-purple-500/10 text-purple-600 border-purple-200 dark:border-purple-800',
    'research': 'bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800'
  };

  const rankingBadge = model.ranking <= 3 ? (
    <div className="flex items-center gap-1 text-amber-500">
      <Trophy className="h-4 w-4" />
      <span className="text-sm font-semibold">#{model.ranking}</span>
    </div>
  ) : (
    <div className="text-muted-foreground text-sm font-medium">#{model.ranking}</div>
  );

  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-lg",
        isSelected 
          ? "ring-2 ring-primary border-primary bg-primary/5" 
          : "hover:border-primary/50"
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{model.name}</CardTitle>
            <CardDescription className="flex items-center gap-2">
              <span>{model.provider}</span>
              <span className="text-muted-foreground/50">•</span>
              <span>{model.parameters}</span>
            </CardDescription>
          </div>
          <div className="flex flex-col items-end gap-2">
            {rankingBadge}
            {isSelected && <CheckCircle className="h-5 w-5 text-primary" />}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {model.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className={cn("text-xs", categoryColors[model.category])}>
            {model.category === 'open-source' && <Globe className="h-3 w-3 mr-1" />}
            {model.category === 'proprietary' && <Brain className="h-3 w-3 mr-1" />}
            {model.category === 'research' && <Zap className="h-3 w-3 mr-1" />}
            {model.category}
          </Badge>
          <Badge variant="outline" className="text-xs">
            <FileText className="h-3 w-3 mr-1" />
            {model.license}
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Cpu className="h-3 w-3 mr-1" />
            {(model.contextLength / 1000).toFixed(0)}K ctx
          </Badge>
        </div>

        <div className="flex flex-wrap gap-1">
          {model.strengths.slice(0, 3).map((strength) => (
            <Badge key={strength} variant="secondary" className="text-xs">
              {strength}
            </Badge>
          ))}
        </div>

        {/* Benchmarks */}
        {model.benchmarks && (
          <div className="grid grid-cols-3 gap-2 pt-2 border-t">
            {model.benchmarks.arenaElo && (
              <div className="text-center">
                <div className="text-lg font-bold text-primary">{model.benchmarks.arenaElo}</div>
                <div className="text-xs text-muted-foreground">ELO</div>
              </div>
            )}
            {model.benchmarks.mmlu && (
              <div className="text-center">
                <div className="text-lg font-bold">{model.benchmarks.mmlu}%</div>
                <div className="text-xs text-muted-foreground">MMLU</div>
              </div>
            )}
            {model.benchmarks.humanEval && (
              <div className="text-center">
                <div className="text-lg font-bold text-green-600 dark:text-green-400">{model.benchmarks.humanEval}%</div>
                <div className="text-xs text-muted-foreground">HumanEval</div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
