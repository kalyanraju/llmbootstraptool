'use client';

import { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  Sparkles, 
  Library as LibraryIcon, 
  Settings, 
  Code2,
  Cpu,
  Filter,
  Zap
} from 'lucide-react';
import { useLLMStore } from '@/lib/llm-store';
import { llmModels, libraries } from '@/lib/llm-data';
import type { QuickStartTemplate } from '@/lib/templates';
import { ModelCard } from './model-card';
import { LibraryCard } from './library-card';
import { TaskSelector } from './task-selector';
import { ConfigPanel } from './config-panel';
import { CodeOutput } from './code-output';
import { QuickStartTemplates } from './quick-start-templates';
import { cn } from '@/lib/utils';

export function LLMBootstrap() {
  const {
    selectedModel,
    selectedLibrary,
    selectedTask,
    inferenceConfig,
    trainingConfig,
    peftConfig,
    quantizationConfig,
    deploymentConfig,
    activeTab,
    searchQuery,
    filterCategory,
    setSelectedModel,
    setSelectedLibrary,
    setSelectedTask,
    updateConfig,
    setActiveTab,
    setSearchQuery,
    setFilterCategory,
    generateCode,
    applyTemplate
  } = useLLMStore();

  // Handle template selection
  const handleTemplateSelect = (template: QuickStartTemplate) => {
    applyTemplate(template);
  };

  // Generate code when selections change
  const code = useMemo(() => generateCode(), [selectedModel, selectedLibrary, selectedTask, inferenceConfig, trainingConfig, peftConfig, quantizationConfig, generateCode]);

  // Filter models based on search and category
  const filteredModels = llmModels.filter((model) => {
    const matchesSearch = searchQuery
      ? model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = filterCategory === 'all' || model.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Filter libraries based on search and category
  const filteredLibraries = libraries.filter((library) => {
    const matchesSearch = searchQuery
      ? library.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        library.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = filterCategory === 'all' || library.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Get compatible libraries for selected task
  const compatibleLibraries = selectedTask
    ? filteredLibraries.filter((lib) => {
        // Simple compatibility check - can be expanded
        if (selectedTask.id === 'fine-tuning') {
          return ['peft', 'transformers', 'trl', 'deepspeed'].includes(lib.id);
        }
        if (selectedTask.id === 'rlhf') {
          return ['trl'].includes(lib.id);
        }
        if (selectedTask.id === 'quantization') {
          return ['bitsandbytes', 'transformers', 'llama-cpp-python'].includes(lib.id);
        }
        return true;
      })
    : filteredLibraries;

  const configTabs = [
    { id: 'inference', label: 'Inference', icon: Zap },
    { id: 'training', label: 'Training', icon: Cpu },
    { id: 'peft', label: 'PEFT', icon: Settings },
    { id: 'quantization', label: 'Quantization', icon: LibraryIcon }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">LLM Bootstrap</h1>
                <p className="text-sm text-muted-foreground">
                  Generate starter code for building and customizing LLMs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {selectedModel && (
                <Badge variant="secondary" className="gap-1">
                  <Cpu className="h-3 w-3" />
                  {selectedModel.name}
                </Badge>
              )}
              {selectedLibrary && (
                <Badge variant="secondary" className="gap-1">
                  <LibraryIcon className="h-3 w-3" />
                  {selectedLibrary.name}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Selection */}
          <div className="space-y-6">
            {/* Quick Start Templates */}
            <QuickStartTemplates onTemplateSelect={handleTemplateSelect} />

            {/* Task Selector */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code2 className="h-5 w-5" />
                  Select Task
                </CardTitle>
                <CardDescription>
                  Choose what you want to accomplish
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TaskSelector
                  selectedTask={selectedTask}
                  onTaskSelect={setSelectedTask}
                />
              </CardContent>
            </Card>

            {/* Tabs for Models and Libraries */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="models" className="gap-1">
                  <Cpu className="h-4 w-4" />
                  Models
                </TabsTrigger>
                <TabsTrigger value="libraries" className="gap-1">
                  <LibraryIcon className="h-4 w-4" />
                  Libraries
                </TabsTrigger>
              </TabsList>

              {/* Models Tab */}
              <TabsContent value="models" className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search models..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-40">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="open-source">Open Source</SelectItem>
                      <SelectItem value="proprietary">Proprietary</SelectItem>
                      <SelectItem value="research">Research</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <ScrollArea className="h-[500px] pr-4">
                  <div className="grid grid-cols-1 gap-3">
                    {filteredModels.map((model) => (
                      <ModelCard
                        key={model.id}
                        model={model}
                        isSelected={selectedModel?.id === model.id}
                        onClick={() => setSelectedModel(selectedModel?.id === model.id ? null : model)}
                      />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Libraries Tab */}
              <TabsContent value="libraries" className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search libraries..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-40">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="framework">Frameworks</SelectItem>
                      <SelectItem value="library">Libraries</SelectItem>
                      <SelectItem value="tool">Tools</SelectItem>
                      <SelectItem value="platform">Platforms</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <ScrollArea className="h-[500px] pr-4">
                  <div className="grid grid-cols-1 gap-3">
                    {compatibleLibraries.map((library) => (
                      <LibraryCard
                        key={library.id}
                        library={library}
                        isSelected={selectedLibrary?.id === library.id}
                        onClick={() => setSelectedLibrary(selectedLibrary?.id === library.id ? null : library)}
                      />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>

            {/* Configuration */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configuration
                </CardTitle>
                <CardDescription>
                  Adjust parameters for your use case
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="inference">
                  <TabsList className="w-full grid grid-cols-4">
                    {configTabs.map((tab) => (
                      <TabsTrigger key={tab.id} value={tab.id} className="text-xs">
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <div className="mt-4">
                    <TabsContent value="inference" className="mt-0">
                      <ConfigPanel
                        configType="inference"
                        values={inferenceConfig}
                        onChange={(key, value) => updateConfig('inference', key, value)}
                      />
                    </TabsContent>
                    <TabsContent value="training" className="mt-0">
                      <ConfigPanel
                        configType="training"
                        values={trainingConfig}
                        onChange={(key, value) => updateConfig('training', key, value)}
                      />
                    </TabsContent>
                    <TabsContent value="peft" className="mt-0">
                      <ConfigPanel
                        configType="peft"
                        values={peftConfig}
                        onChange={(key, value) => updateConfig('peft', key, value)}
                      />
                    </TabsContent>
                    <TabsContent value="quantization" className="mt-0">
                      <ConfigPanel
                        configType="quantization"
                        values={quantizationConfig}
                        onChange={(key, value) => updateConfig('quantization', key, value)}
                      />
                    </TabsContent>
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Code Output */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <CodeOutput code={code} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p>LLM Bootstrap - Generate starter code for LLM development</p>
            <div className="flex items-center gap-4">
              <span>{llmModels.length} models</span>
              <Separator orientation="vertical" className="h-4" />
              <span>{libraries.length} libraries</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
