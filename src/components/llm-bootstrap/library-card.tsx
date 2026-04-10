'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Library } from '@/lib/llm-data';
import { 
  CheckCircle, 
  Star, 
  ExternalLink,
  Code,
  Wrench,
  Package,
  Cloud
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LibraryCardProps {
  library: Library;
  isSelected: boolean;
  onClick: () => void;
}

export function LibraryCard({ library, isSelected, onClick }: LibraryCardProps) {
  const categoryIcons = {
    'framework': Code,
    'library': Package,
    'tool': Wrench,
    'platform': Cloud
  };

  const difficultyColors = {
    'beginner': 'bg-green-500/10 text-green-600 border-green-200 dark:border-green-800',
    'intermediate': 'bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800',
    'advanced': 'bg-red-500/10 text-red-600 border-red-200 dark:border-red-800'
  };

  const Icon = categoryIcons[library.category];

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
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {library.name}
                {library.popular && (
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                )}
              </CardTitle>
              <CardDescription>{library.language}</CardDescription>
            </div>
          </div>
          {isSelected && <CheckCircle className="h-5 w-5 text-primary" />}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {library.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className={cn("text-xs capitalize", difficultyColors[library.difficulty])}>
            {library.difficulty}
          </Badge>
          <Badge variant="outline" className="text-xs capitalize">
            {library.category}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-1">
          {library.features.slice(0, 3).map((feature) => (
            <Badge key={feature} variant="secondary" className="text-xs">
              {feature}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2 border-t">
          <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">
            {library.installation}
          </code>
          <a 
            href={library.docs} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 hover:bg-muted rounded transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-muted-foreground" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
