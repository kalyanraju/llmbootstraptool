'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { modelConfigs, ConfigOption } from '@/lib/llm-data';
import { Badge } from '@/components/ui/badge';

interface ConfigPanelProps {
  configType: 'inference' | 'training' | 'peft' | 'quantization' | 'deployment';
  values: Record<string, string | number | boolean | string[]>;
  onChange: (key: string, value: string | number | boolean | string[]) => void;
}

export function ConfigPanel({ configType, values, onChange }: ConfigPanelProps) {
  const config = modelConfigs.find(c => c.type === configType);
  
  if (!config) return null;

  const renderOption = (option: ConfigOption) => {
    const value = values[option.id] ?? option.default;

    switch (option.type) {
      case 'number':
        return (
          <div key={option.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={option.id} className="text-sm font-medium">
                {option.name}
              </Label>
              <Badge variant="outline" className="font-mono">
                {typeof value === 'number' ? (option.min && option.max && option.max > 1 ? value : value.toExponential(2)) : value}
              </Badge>
            </div>
            {option.min !== undefined && option.max !== undefined && option.max > 1 ? (
              <Slider
                id={option.id}
                min={option.min}
                max={option.max}
                step={(option.max - option.min) / 100}
                value={[typeof value === 'number' ? value : option.min]}
                onValueChange={([v]) => onChange(option.id, v)}
                className="w-full"
              />
            ) : (
              <Input
                id={option.id}
                type="number"
                value={typeof value === 'number' ? value : ''}
                onChange={(e) => onChange(option.id, parseFloat(e.target.value))}
                className="font-mono"
              />
            )}
            <p className="text-xs text-muted-foreground">{option.description}</p>
          </div>
        );

      case 'boolean':
        return (
          <div key={option.id} className="flex items-center justify-between py-2">
            <div className="space-y-0.5">
              <Label htmlFor={option.id} className="text-sm font-medium">
                {option.name}
              </Label>
              <p className="text-xs text-muted-foreground">{option.description}</p>
            </div>
            <Switch
              id={option.id}
              checked={typeof value === 'boolean' ? value : false}
              onCheckedChange={(checked) => onChange(option.id, checked)}
            />
          </div>
        );

      case 'select':
        return (
          <div key={option.id} className="space-y-2">
            <Label htmlFor={option.id} className="text-sm font-medium">
              {option.name}
            </Label>
            <Select
              value={typeof value === 'string' ? value : String(option.default)}
              onValueChange={(v) => onChange(option.id, v)}
            >
              <SelectTrigger id={option.id}>
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                {option.options?.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">{option.description}</p>
          </div>
        );

      case 'multiselect':
        return (
          <div key={option.id} className="space-y-2">
            <Label className="text-sm font-medium">{option.name}</Label>
            <div className="flex flex-wrap gap-2">
              {option.options?.map((opt) => {
                const isSelected = Array.isArray(value) && value.includes(opt.value);
                return (
                  <Badge
                    key={opt.value}
                    variant={isSelected ? "default" : "outline"}
                    className="cursor-pointer select-none"
                    onClick={() => {
                      const currentArray = Array.isArray(value) ? value : [];
                      const newArray = isSelected
                        ? currentArray.filter((v) => v !== opt.value)
                        : [...currentArray, opt.value];
                      onChange(option.id, newArray);
                    }}
                  >
                    {opt.label}
                  </Badge>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground">{option.description}</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{config.name}</CardTitle>
        <CardDescription>{config.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {config.options.map(renderOption)}
      </CardContent>
    </Card>
  );
}
