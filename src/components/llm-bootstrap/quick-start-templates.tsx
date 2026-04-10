'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { quickStartTemplates, QuickStartTemplate } from '@/lib/templates';
import { cn } from '@/lib/utils';
import { Zap, Target, Lightbulb } from 'lucide-react';

interface QuickStartProps {
  onTemplateSelect: (template: QuickStartTemplate) => void;
}

export function QuickStartTemplates({ onTemplateSelect }: QuickStartProps) {
  const difficultyColors = {
    'beginner': 'bg-green-500/10 text-green-600 border-green-200 dark:border-green-800',
    'intermediate': 'bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800',
    'advanced': 'bg-red-500/10 text-red-600 border-red-200 dark:border-red-800'
  };

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Zap className="h-4 w-4 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg">Quick Start Templates</CardTitle>
            <CardDescription>
              Click a template to auto-fill selections and get started quickly
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickStartTemplates.map((template) => (
            <Card
              key={template.id}
              className={cn(
                "cursor-pointer transition-all duration-200 hover:shadow-md",
                "hover:border-primary/50 hover:bg-primary/5"
              )}
              onClick={() => onTemplateSelect(template)}
            >
              <CardContent className="p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{template.icon}</span>
                    <div className="font-medium text-sm">{template.name}</div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={cn("text-xs capitalize", difficultyColors[template.difficulty])}
                  >
                    {template.difficulty}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {template.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Target className="h-3 w-3" />
                  <span className="truncate">{template.useCase}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
