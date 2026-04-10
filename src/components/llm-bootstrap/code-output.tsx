'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Copy, 
  Check, 
  Download, 
  Code2, 
  FileCode,
  Terminal
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeOutputProps {
  code: string;
  language?: string;
}

export function CodeOutput({ code, language = 'python' }: CodeOutputProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('code');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `llm_code_${Date.now()}.py`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getDependencies = () => {
    const deps: string[] = [];
    const importRegex = /^(?:import|from)\s+(\S+)/gm;
    let match;
    while ((match = importRegex.exec(code)) !== null) {
      const pkg = match[1].split('.')[0];
      if (!deps.includes(pkg) && !['os', 'sys', 'json', 're', 'math', 'typing', 'pathlib', 'collections'].includes(pkg)) {
        deps.push(pkg);
      }
    }
    return deps;
  };

  const dependencies = getDependencies();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Code2 className="h-5 w-5" />
            Generated Code
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1" />
                  Copy
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <TabsList className="mx-6 mb-2">
            <TabsTrigger value="code" className="gap-1">
              <FileCode className="h-4 w-4" />
              Code
            </TabsTrigger>
            <TabsTrigger value="requirements" className="gap-1">
              <Terminal className="h-4 w-4" />
              Requirements
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="code" className="flex-1 mt-0">
            <div className="relative h-full min-h-[400px] overflow-auto rounded-b-lg">
              <SyntaxHighlighter
                language={language}
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: 0,
                  fontSize: '0.875rem',
                  minHeight: '400px',
                  height: '100%'
                }}
                showLineNumbers
                wrapLines
              >
                {code || '# Select a model, library, and task to generate code'}
              </SyntaxHighlighter>
            </div>
          </TabsContent>
          
          <TabsContent value="requirements" className="flex-1 mt-0 p-6">
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground mb-4">
                Add these dependencies to your project:
              </div>
              <div className="flex flex-wrap gap-2">
                {dependencies.map((dep) => (
                  <Badge key={dep} variant="secondary" className="font-mono">
                    {dep}
                  </Badge>
                ))}
              </div>
              <div className="mt-4">
                <div className="text-sm font-medium mb-2">requirements.txt</div>
                <pre className="bg-muted p-4 rounded-lg text-sm font-mono overflow-x-auto">
                  {dependencies.join('\n')}
                </pre>
              </div>
              <div className="mt-4">
                <div className="text-sm font-medium mb-2">pip install</div>
                <pre className="bg-muted p-4 rounded-lg text-sm font-mono overflow-x-auto">
                  pip install {dependencies.join(' ')}
                </pre>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
