// Predefined templates for quick start
export interface QuickStartTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  useCase: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  selections: {
    task: string;
    model: string;
    library: string;
  };
  config: {
    inference?: Record<string, string | number | boolean | string[]>;
    training?: Record<string, string | number | boolean | string[]>;
    peft?: Record<string, string | number | boolean | string[]>;
    quantization?: Record<string, string | number | boolean | string[]>;
  };
}

export const quickStartTemplates: QuickStartTemplate[] = [
  {
    id: 'simple-chatbot',
    name: 'Simple Chatbot',
    description: 'Build a basic chatbot with conversation memory using a powerful open-source model',
    icon: '💬',
    useCase: 'Customer support, virtual assistants, FAQ bots',
    difficulty: 'beginner',
    selections: {
      task: 'chat',
      model: 'llama-3.1-70b',
      library: 'transformers'
    },
    config: {
      inference: {
        temperature: 0.7,
        top_p: 0.9,
        max_tokens: 512,
        do_sample: true
      }
    }
  },
  {
    id: 'code-assistant',
    name: 'Code Assistant',
    description: 'AI coding assistant that helps write, explain, and debug code',
    icon: '💻',
    useCase: 'IDE integration, code review, debugging help',
    difficulty: 'beginner',
    selections: {
      task: 'code-generation',
      model: 'qwen2.5-72b',
      library: 'transformers'
    },
    config: {
      inference: {
        temperature: 0.3,
        top_p: 0.95,
        max_tokens: 1024,
        do_sample: true
      }
    }
  },
  {
    id: 'local-llm',
    name: 'Run LLM Locally',
    description: 'Run a capable LLM on your own machine with minimal setup',
    icon: '🏠',
    useCase: 'Privacy-first apps, offline usage, development',
    difficulty: 'beginner',
    selections: {
      task: 'text-generation',
      model: 'llama-3.1-8b',
      library: 'ollama'
    },
    config: {
      inference: {
        temperature: 0.8,
        top_p: 0.9,
        max_tokens: 256
      }
    }
  },
  {
    id: 'fine-tune-lora',
    name: 'Fine-tune with LoRA',
    description: 'Efficiently customize a model for your specific domain or task',
    icon: '🔧',
    useCase: 'Domain adaptation, style transfer, custom datasets',
    difficulty: 'intermediate',
    selections: {
      task: 'fine-tuning',
      model: 'llama-3.1-8b',
      library: 'peft'
    },
    config: {
      inference: {
        max_tokens: 512
      },
      training: {
        learning_rate: 2e-4,
        batch_size: 4,
        epochs: 3,
        warmup_steps: 100
      },
      peft: {
        peft_method: 'lora',
        lora_r: 16,
        lora_alpha: 32,
        lora_dropout: 0.05,
        target_modules: ['q_proj', 'v_proj', 'k_proj', 'o_proj']
      }
    }
  },
  {
    id: 'rag-pipeline',
    name: 'RAG Pipeline',
    description: 'Build a retrieval-augmented generation system for document Q&A',
    icon: '📚',
    useCase: 'Document search, knowledge base, research assistant',
    difficulty: 'intermediate',
    selections: {
      task: 'rag',
      model: 'llama-3.1-70b',
      library: 'langchain'
    },
    config: {
      inference: {
        temperature: 0.1,
        max_tokens: 512
      }
    }
  },
  {
    id: 'quantized-model',
    name: '4-bit Quantized Model',
    description: 'Load large models with minimal memory using 4-bit quantization',
    icon: '📦',
    useCase: 'Limited GPU memory, production deployment, cost optimization',
    difficulty: 'intermediate',
    selections: {
      task: 'quantization',
      model: 'llama-3.1-70b',
      library: 'bitsandbytes'
    },
    config: {
      quantization: {
        load_in_4bit: true,
        load_in_8bit: false,
        compute_dtype: 'float16'
      },
      inference: {
        max_tokens: 512,
        temperature: 0.7
      }
    }
  },
  {
    id: 'api-chatgpt',
    name: 'ChatGPT API Integration',
    description: 'Quick integration with OpenAI GPT models via API',
    icon: '🚀',
    useCase: 'Production apps, prototyping, API-first development',
    difficulty: 'beginner',
    selections: {
      task: 'chat',
      model: 'gpt-4o',
      library: 'openai-api'
    },
    config: {
      inference: {
        temperature: 0.7,
        top_p: 0.9,
        max_tokens: 1024
      }
    }
  },
  {
    id: 'claude-assistant',
    name: 'Claude Assistant',
    description: 'Build with Anthropic Claude for long-context applications',
    icon: '🤖',
    useCase: 'Document analysis, long conversations, nuanced reasoning',
    difficulty: 'beginner',
    selections: {
      task: 'chat',
      model: 'claude-3.5-sonnet',
      library: 'anthropic-api'
    },
    config: {
      inference: {
        temperature: 0.7,
        max_tokens: 2048
      }
    }
  },
  {
    id: 'high-throughput-serving',
    name: 'High-Throughput Serving',
    description: 'Production-grade LLM serving with vLLM for maximum throughput',
    icon: '⚡',
    useCase: 'API backends, high traffic applications, batch processing',
    difficulty: 'intermediate',
    selections: {
      task: 'text-generation',
      model: 'llama-3.1-70b',
      library: 'vllm'
    },
    config: {
      inference: {
        temperature: 0.7,
        top_p: 0.9,
        max_tokens: 512
      }
    }
  },
  {
    id: 'qlora-finetuning',
    name: 'QLoRA Fine-tuning',
    description: 'Fine-tune large models on consumer GPUs using quantized LoRA',
    icon: '🎯',
    useCase: 'Fine-tuning 70B+ models on limited hardware',
    difficulty: 'advanced',
    selections: {
      task: 'fine-tuning',
      model: 'llama-3.1-70b',
      library: 'transformers'
    },
    config: {
      inference: {
        max_tokens: 512
      },
      training: {
        learning_rate: 2e-4,
        batch_size: 1,
        epochs: 1,
        gradient_accumulation_steps: 16
      },
      peft: {
        peft_method: 'qlora',
        lora_r: 64,
        lora_alpha: 16,
        lora_dropout: 0.1,
        target_modules: ['q_proj', 'v_proj', 'k_proj', 'o_proj', 'gate_proj', 'up_proj', 'down_proj']
      },
      quantization: {
        load_in_4bit: true,
        compute_dtype: 'bfloat16'
      }
    }
  },
  {
    id: 'rlhf-training',
    name: 'RLHF Training',
    description: 'Train models with human feedback for better alignment',
    icon: '🎓',
    useCase: 'Model alignment, preference optimization, safety training',
    difficulty: 'advanced',
    selections: {
      task: 'rlhf',
      model: 'llama-3.1-8b',
      library: 'trl'
    },
    config: {
      training: {
        learning_rate: 1e-5,
        batch_size: 8,
        epochs: 1
      }
    }
  },
  {
    id: 'embeddings-rag',
    name: 'Text Embeddings',
    description: 'Generate text embeddings for semantic search and RAG',
    icon: '🔢',
    useCase: 'Semantic search, similarity matching, clustering',
    difficulty: 'beginner',
    selections: {
      task: 'embedding',
      model: 'llama-3.1-8b',
      library: 'transformers'
    },
    config: {}
  }
];

// Get templates by difficulty
export function getTemplatesByDifficulty(difficulty: QuickStartTemplate['difficulty']): QuickStartTemplate[] {
  return quickStartTemplates.filter(t => t.difficulty === difficulty);
}

// Get templates by task
export function getTemplatesByTask(task: string): QuickStartTemplate[] {
  return quickStartTemplates.filter(t => t.selections.task === task);
}
