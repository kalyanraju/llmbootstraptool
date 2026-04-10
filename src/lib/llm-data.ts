// LLM Models Data with Rankings (based on various benchmarks)
export interface LLMModel {
  id: string;
  name: string;
  provider: string;
  parameters: string;
  contextLength: number;
  license: string;
  ranking: number;
  category: 'open-source' | 'proprietary' | 'research';
  tasks: string[];
  description: string;
  huggingFaceId?: string;
  strengths: string[];
  benchmarks: {
    mmlu?: number;
    humanEval?: number;
    mtBench?: number;
    arenaElo?: number;
  };
}

export interface Library {
  id: string;
  name: string;
  category: 'framework' | 'library' | 'tool' | 'platform';
  description: string;
  language: string;
  features: string[];
  installation: string;
  docs: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  popular: boolean;
}

export interface TaskType {
  id: string;
  name: string;
  description: string;
  icon: string;
  codeTemplate: string;
  requiredParams: string[];
}

export interface ModelConfig {
  id: string;
  name: string;
  type: 'inference' | 'fine-tuning' | 'training' | 'quantization' | 'deployment';
  description: string;
  options: ConfigOption[];
}

export interface ConfigOption {
  id: string;
  name: string;
  type: 'number' | 'string' | 'boolean' | 'select' | 'multiselect';
  default: string | number | boolean | string[];
  options?: { value: string; label: string }[];
  description: string;
  min?: number;
  max?: number;
}

// Popular LLM Models ranked by various benchmarks
export const llmModels: LLMModel[] = [
  // Top Tier - State of the Art
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    parameters: 'Unknown',
    contextLength: 128000,
    license: 'Proprietary',
    ranking: 1,
    category: 'proprietary',
    tasks: ['text-generation', 'chat', 'code', 'vision', 'function-calling'],
    description: 'Most capable GPT-4 model with multimodal capabilities',
    strengths: ['Reasoning', 'Code', 'Multimodal', 'Speed'],
    benchmarks: { mmlu: 88.7, humanEval: 90.2, arenaElo: 1287 }
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    parameters: 'Unknown',
    contextLength: 200000,
    license: 'Proprietary',
    ranking: 2,
    category: 'proprietary',
    tasks: ['text-generation', 'chat', 'code', 'vision', 'artifact'],
    description: 'Excellent for coding, analysis, and creative tasks',
    strengths: ['Coding', 'Analysis', 'Long Context', 'Safety'],
    benchmarks: { mmlu: 88.3, humanEval: 92.0, arenaElo: 1271 }
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    parameters: 'Unknown',
    contextLength: 200000,
    license: 'Proprietary',
    ranking: 3,
    category: 'proprietary',
    tasks: ['text-generation', 'chat', 'code', 'vision'],
    description: 'Most intelligent Claude model for complex tasks',
    strengths: ['Complex Reasoning', 'Nuance', 'Long Context'],
    benchmarks: { mmlu: 86.8, humanEval: 84.9, arenaElo: 1248 }
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    parameters: 'Unknown',
    contextLength: 1000000,
    license: 'Proprietary',
    ranking: 4,
    category: 'proprietary',
    tasks: ['text-generation', 'chat', 'code', 'vision', 'audio'],
    description: 'Google\'s most capable model with 1M token context',
    strengths: ['Long Context', 'Multimodal', 'Reasoning'],
    benchmarks: { mmlu: 85.9, humanEval: 84.1, arenaElo: 1260 }
  },
  
  // Open Source - Top Tier
  {
    id: 'llama-3.1-405b',
    name: 'Llama 3.1 405B',
    provider: 'Meta',
    parameters: '405B',
    contextLength: 128000,
    license: 'Llama 3.1',
    ranking: 5,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'fine-tuning'],
    huggingFaceId: 'meta-llama/Meta-Llama-3.1-405B',
    description: 'Largest open-source model, competitive with GPT-4',
    strengths: ['Open Source', 'Performance', 'Fine-tuning'],
    benchmarks: { mmlu: 88.6, humanEval: 89.0, arenaElo: 1257 }
  },
  {
    id: 'llama-3.1-70b',
    name: 'Llama 3.1 70B',
    provider: 'Meta',
    parameters: '70B',
    contextLength: 128000,
    license: 'Llama 3.1',
    ranking: 6,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'fine-tuning'],
    huggingFaceId: 'meta-llama/Meta-Llama-3.1-70B',
    description: 'Best open-source model for most use cases',
    strengths: ['Performance', 'Efficiency', 'Open Source'],
    benchmarks: { mmlu: 83.6, humanEval: 80.5, arenaElo: 1214 }
  },
  {
    id: 'qwen2.5-72b',
    name: 'Qwen2.5 72B',
    provider: 'Alibaba',
    parameters: '72B',
    contextLength: 128000,
    license: 'Apache 2.0',
    ranking: 7,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'math'],
    huggingFaceId: 'Qwen/Qwen2.5-72B',
    description: 'Excellent for coding and mathematical reasoning',
    strengths: ['Coding', 'Math', 'Multilingual'],
    benchmarks: { mmlu: 85.3, humanEval: 86.4, arenaElo: 1224 }
  },
  {
    id: 'mistral-large',
    name: 'Mistral Large',
    provider: 'Mistral AI',
    parameters: '123B',
    contextLength: 128000,
    license: 'Mistral Research',
    ranking: 8,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code'],
    huggingFaceId: 'mistralai/Mistral-Large-Instruct-2407',
    description: 'Strong multilingual capabilities',
    strengths: ['Multilingual', 'Efficiency', 'European'],
    benchmarks: { mmlu: 84.0, humanEval: 92.0, arenaElo: 1221 }
  },
  {
    id: 'deepseek-v2.5',
    name: 'DeepSeek V2.5',
    provider: 'DeepSeek',
    parameters: '236B',
    contextLength: 128000,
    license: 'MIT',
    ranking: 9,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'math'],
    huggingFaceId: 'deepseek-ai/DeepSeek-V2.5',
    description: 'Excellent for coding and math tasks',
    strengths: ['Coding', 'Math', 'Open Source'],
    benchmarks: { mmlu: 87.5, humanEval: 89.2, arenaElo: 1230 }
  },
  
  // Open Source - Efficient Models
  {
    id: 'llama-3.1-8b',
    name: 'Llama 3.1 8B',
    provider: 'Meta',
    parameters: '8B',
    contextLength: 128000,
    license: 'Llama 3.1',
    ranking: 10,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'fine-tuning', 'edge'],
    huggingFaceId: 'meta-llama/Meta-Llama-3.1-8B',
    description: 'Efficient model for local deployment',
    strengths: ['Efficiency', 'Local Deployment', 'Fast'],
    benchmarks: { mmlu: 69.4, humanEval: 62.2, arenaElo: 1132 }
  },
  {
    id: 'mistral-7b',
    name: 'Mistral 7B',
    provider: 'Mistral AI',
    parameters: '7B',
    contextLength: 32768,
    license: 'Apache 2.0',
    ranking: 11,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'fine-tuning', 'edge'],
    huggingFaceId: 'mistralai/Mistral-7B-v0.3',
    description: 'Highly efficient open-source model',
    strengths: ['Efficiency', 'Apache 2.0', 'Community'],
    benchmarks: { mmlu: 62.5, humanEval: 28.6, arenaElo: 1071 }
  },
  {
    id: 'phi-3-medium',
    name: 'Phi-3 Medium',
    provider: 'Microsoft',
    parameters: '14B',
    contextLength: 128000,
    license: 'MIT',
    ranking: 12,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'reasoning'],
    huggingFaceId: 'microsoft/Phi-3-medium-4k-instruct',
    description: 'Small but highly capable reasoning model',
    strengths: ['Reasoning', 'Small Size', 'MIT License'],
    benchmarks: { mmlu: 78.0, humanEval: 62.0, arenaElo: 1145 }
  },
  {
    id: 'gemma-2-27b',
    name: 'Gemma 2 27B',
    provider: 'Google',
    parameters: '27B',
    contextLength: 8192,
    license: 'Gemma',
    ranking: 13,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code'],
    huggingFaceId: 'google/gemma-2-27b',
    description: 'Google\'s open model with strong performance',
    strengths: ['Safety', 'Performance', 'Google'],
    benchmarks: { mmlu: 75.2, humanEval: 63.0, arenaElo: 1175 }
  },
  {
    id: 'qwen2.5-7b',
    name: 'Qwen2.5 7B',
    provider: 'Alibaba',
    parameters: '7B',
    contextLength: 32768,
    license: 'Apache 2.0',
    ranking: 14,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'code', 'edge'],
    huggingFaceId: 'Qwen/Qwen2.5-7B',
    description: 'Best small open-source model for coding',
    strengths: ['Coding', 'Small Size', 'Open Source'],
    benchmarks: { mmlu: 74.3, humanEval: 75.2, arenaElo: 1125 }
  },
  
  // Specialized Models
  {
    id: 'codellama-70b',
    name: 'CodeLlama 70B',
    provider: 'Meta',
    parameters: '70B',
    contextLength: 100000,
    license: 'Llama 2',
    ranking: 15,
    category: 'open-source',
    tasks: ['code-generation', 'code-completion', 'code-explanation'],
    huggingFaceId: 'codellama/CodeLlama-70b-Instruct-hf',
    description: 'Specialized for code generation and understanding',
    strengths: ['Code Generation', 'Long Context', 'Multiple Languages'],
    benchmarks: { humanEval: 67.8, mbpp: 76.5 }
  },
  {
    id: 'starcoder2-15b',
    name: 'StarCoder2 15B',
    provider: 'BigCode',
    parameters: '15B',
    contextLength: 16384,
    license: 'BigCode Open Model',
    ranking: 16,
    category: 'open-source',
    tasks: ['code-generation', 'code-completion'],
    huggingFaceId: 'bigcode/starcoder2-15b',
    description: 'Code-focused model trained on 600+ languages',
    strengths: ['Multi-language', 'Code Completion', 'Open Source'],
    benchmarks: { humanEval: 46.3, ds1000: 28.5 }
  },
  {
    id: 'wizardlm-2-8x22b',
    name: 'WizardLM 2 8x22B',
    provider: 'Microsoft',
    parameters: '141B',
    contextLength: 65536,
    license: 'Apache 2.0',
    ranking: 17,
    category: 'open-source',
    tasks: ['text-generation', 'chat', 'reasoning'],
    huggingFaceId: 'alpindale/WizardLM-2-8x22B',
    description: 'MoE model with excellent reasoning',
    strengths: ['Reasoning', 'MoE Efficiency', 'Open Source'],
    benchmarks: { mmlu: 85.3, humanEval: 76.1, arenaElo: 1197 }
  },
  
  // Research Models
  {
    id: 'falcon-180b',
    name: 'Falcon 180B',
    provider: 'TII',
    parameters: '180B',
    contextLength: 2048,
    license: 'Falcon-180B TII',
    ranking: 18,
    category: 'research',
    tasks: ['text-generation', 'research'],
    huggingFaceId: 'tiiuae/falcon-180B',
    description: 'Large research model from TII',
    strengths: ['Scale', 'Research', 'Open Weights'],
    benchmarks: { mmlu: 70.4, humanEval: 43.3 }
  }
];

// Libraries and Frameworks
export const libraries: Library[] = [
  // Core Frameworks
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'framework',
    description: 'Deep learning framework for research and production',
    language: 'Python',
    features: ['Dynamic computation graph', 'GPU acceleration', 'Autograd', 'Distributed training'],
    installation: 'pip install torch torchvision torchaudio',
    docs: 'https://pytorch.org/docs/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'framework',
    description: 'End-to-end platform for machine learning',
    language: 'Python',
    features: ['Production deployment', 'TensorBoard', 'TF Serving', 'Mobile deployment'],
    installation: 'pip install tensorflow',
    docs: 'https://www.tensorflow.org/api_docs',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'jax',
    name: 'JAX',
    category: 'framework',
    description: 'High-performance numerical computing and ML research',
    language: 'Python',
    features: ['Automatic differentiation', 'XLA compilation', 'TPU support', 'Functional transforms'],
    installation: 'pip install jax jaxlib',
    docs: 'https://jax.readthedocs.io/',
    difficulty: 'advanced',
    popular: true
  },
  
  // LLM Libraries
  {
    id: 'transformers',
    name: 'Hugging Face Transformers',
    category: 'library',
    description: 'State-of-the-art ML for PyTorch, TensorFlow, and JAX',
    language: 'Python',
    features: ['Pre-trained models', 'Tokenizers', 'Pipelines', 'Model hub'],
    installation: 'pip install transformers',
    docs: 'https://huggingface.co/docs/transformers/',
    difficulty: 'beginner',
    popular: true
  },
  {
    id: 'accelerate',
    name: 'Hugging Face Accelerate',
    category: 'library',
    description: 'Run distributed and mixed precision training',
    language: 'Python',
    features: ['Multi-GPU', 'Mixed precision', 'Gradient accumulation', 'FSDP'],
    installation: 'pip install accelerate',
    docs: 'https://huggingface.co/docs/accelerate/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'peft',
    name: 'PEFT',
    category: 'library',
    description: 'Parameter-efficient fine-tuning methods',
    language: 'Python',
    features: ['LoRA', 'Prefix Tuning', 'Prompt Tuning', 'AdaLoRA'],
    installation: 'pip install peft',
    docs: 'https://huggingface.co/docs/peft/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'bitsandbytes',
    name: 'bitsandbytes',
    category: 'library',
    description: '8-bit optimizers and quantization for GPU',
    language: 'Python',
    features: ['8-bit Adam', '4-bit quantization', '8-bit quantization', 'Memory efficient'],
    installation: 'pip install bitsandbytes',
    docs: 'https://github.com/TimDettmers/bitsandbytes',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'trl',
    name: 'TRL',
    category: 'library',
    description: 'Train transformer models with reinforcement learning',
    language: 'Python',
    features: ['RLHF', 'PPO', 'DPO', 'SFT'],
    installation: 'pip install trl',
    docs: 'https://huggingface.co/docs/trl/',
    difficulty: 'advanced',
    popular: true
  },
  {
    id: 'deepspeed',
    name: 'DeepSpeed',
    category: 'library',
    description: 'Deep learning optimization library',
    language: 'Python',
    features: ['ZeRO optimization', 'Pipeline parallelism', 'Mixed precision', 'Model offloading'],
    installation: 'pip install deepspeed',
    docs: 'https://www.deepspeed.ai/',
    difficulty: 'advanced',
    popular: true
  },
  {
    id: 'flash-attention',
    name: 'Flash Attention',
    category: 'library',
    description: 'Fast and memory-efficient attention',
    language: 'Python',
    features: ['Memory efficient', 'IO-aware', 'Exact attention', 'CUDA kernels'],
    installation: 'pip install flash-attn --no-build-isolation',
    docs: 'https://github.com/Dao-AILab/flash-attention',
    difficulty: 'advanced',
    popular: true
  },
  
  // Inference Tools
  {
    id: 'vllm',
    name: 'vLLM',
    category: 'tool',
    description: 'High-throughput LLM serving',
    language: 'Python',
    features: ['PagedAttention', 'Continuous batching', 'Fast inference', 'OpenAI-compatible API'],
    installation: 'pip install vllm',
    docs: 'https://vllm.readthedocs.io/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'llama-cpp-python',
    name: 'llama-cpp-python',
    category: 'tool',
    description: 'Python bindings for llama.cpp',
    language: 'Python',
    features: ['CPU inference', 'GGML/GGUF support', 'GPU offloading', 'OpenAI API'],
    installation: 'pip install llama-cpp-python',
    docs: 'https://llama-cpp-python.readthedocs.io/',
    difficulty: 'beginner',
    popular: true
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'tool',
    description: 'Run LLMs locally with simple CLI',
    language: 'Go',
    features: ['Local inference', 'Model management', 'REST API', 'Easy setup'],
    installation: 'curl -fsSL https://ollama.com/install.sh | sh',
    docs: 'https://ollama.com/docs',
    difficulty: 'beginner',
    popular: true
  },
  {
    id: 'text-generation-inference',
    name: 'Text Generation Inference',
    category: 'tool',
    description: 'Hugging Face production inference server',
    language: 'Python',
    features: ['Production ready', 'Flash Attention', 'Quantization', 'Scales well'],
    installation: 'pip install text-generation',
    docs: 'https://huggingface.co/docs/text-generation-inference/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'tensorrt-llm',
    name: 'TensorRT-LLM',
    category: 'tool',
    description: 'NVIDIA\'s high-performance LLM inference',
    language: 'Python',
    features: ['NVIDIA optimized', 'Quantization', 'Kernel fusion', 'Multi-GPU'],
    installation: 'pip install tensorrt_llm',
    docs: 'https://nvidia.github.io/TensorRT-LLM/',
    difficulty: 'advanced',
    popular: false
  },
  
  // Datasets
  {
    id: 'datasets',
    name: 'Hugging Face Datasets',
    category: 'library',
    description: 'Access and share datasets for ML',
    language: 'Python',
    features: ['Dataset hub', 'Streaming', 'Data processing', 'Arrow format'],
    installation: 'pip install datasets',
    docs: 'https://huggingface.co/docs/datasets/',
    difficulty: 'beginner',
    popular: true
  },
  
  // Platforms
  {
    id: 'openai-api',
    name: 'OpenAI API',
    category: 'platform',
    description: 'Access GPT models via API',
    language: 'Python',
    features: ['GPT-4', 'GPT-4o', 'DALL-E', 'Whisper'],
    installation: 'pip install openai',
    docs: 'https://platform.openai.com/docs/',
    difficulty: 'beginner',
    popular: true
  },
  {
    id: 'anthropic-api',
    name: 'Anthropic API',
    category: 'platform',
    description: 'Access Claude models via API',
    language: 'Python',
    features: ['Claude 3.5 Sonnet', 'Claude 3 Opus', 'Vision', 'Long context'],
    installation: 'pip install anthropic',
    docs: 'https://docs.anthropic.com/',
    difficulty: 'beginner',
    popular: true
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'library',
    description: 'Build LLM-powered applications',
    language: 'Python',
    features: ['Chains', 'Agents', 'Memory', 'RAG'],
    installation: 'pip install langchain',
    docs: 'https://python.langchain.com/docs/',
    difficulty: 'intermediate',
    popular: true
  },
  {
    id: 'litellm',
    name: 'LiteLLM',
    category: 'library',
    description: 'Unified API for all LLM providers',
    language: 'Python',
    features: ['Multi-provider', 'OpenAI compatible', 'Cost tracking', 'Fallbacks'],
    installation: 'pip install litellm',
    docs: 'https://docs.litellm.ai/',
    difficulty: 'beginner',
    popular: true
  }
];

// Task Types
export const taskTypes: TaskType[] = [
  {
    id: 'text-generation',
    name: 'Text Generation',
    description: 'Generate text from a prompt',
    icon: '✍️',
    codeTemplate: 'text-generation',
    requiredParams: ['model', 'prompt']
  },
  {
    id: 'chat',
    name: 'Chat / Conversation',
    description: 'Multi-turn conversation with context',
    icon: '💬',
    codeTemplate: 'chat',
    requiredParams: ['model', 'messages']
  },
  {
    id: 'code-generation',
    name: 'Code Generation',
    description: 'Generate code from natural language',
    icon: '💻',
    codeTemplate: 'code-generation',
    requiredParams: ['model', 'prompt']
  },
  {
    id: 'fine-tuning',
    name: 'Fine-tuning',
    description: 'Adapt a model to your specific task',
    icon: '🔧',
    codeTemplate: 'fine-tuning',
    requiredParams: ['model', 'dataset']
  },
  {
    id: 'rlhf',
    name: 'RLHF Training',
    description: 'Train with human feedback',
    icon: '🎯',
    codeTemplate: 'rlhf',
    requiredParams: ['model', 'reward_model']
  },
  {
    id: 'quantization',
    name: 'Quantization',
    description: 'Compress model for efficient deployment',
    icon: '📦',
    codeTemplate: 'quantization',
    requiredParams: ['model']
  },
  {
    id: 'embedding',
    name: 'Text Embeddings',
    description: 'Generate vector representations of text',
    icon: '🔢',
    codeTemplate: 'embedding',
    requiredParams: ['model', 'text']
  },
  {
    id: 'rag',
    name: 'RAG Pipeline',
    description: 'Retrieval-augmented generation',
    icon: '🔍',
    codeTemplate: 'rag',
    requiredParams: ['model', 'documents']
  }
];

// Configuration Options
export const modelConfigs: ModelConfig[] = [
  {
    id: 'inference',
    name: 'Inference Settings',
    type: 'inference',
    description: 'Settings for model inference',
    options: [
      {
        id: 'temperature',
        name: 'Temperature',
        type: 'number',
        default: 0.7,
        min: 0,
        max: 2,
        description: 'Controls randomness (0 = deterministic, 2 = very random)'
      },
      {
        id: 'top_p',
        name: 'Top P',
        type: 'number',
        default: 0.9,
        min: 0,
        max: 1,
        description: 'Nucleus sampling threshold'
      },
      {
        id: 'top_k',
        name: 'Top K',
        type: 'number',
        default: 50,
        min: 1,
        max: 100,
        description: 'Limit to top K tokens'
      },
      {
        id: 'max_tokens',
        name: 'Max Tokens',
        type: 'number',
        default: 512,
        min: 1,
        max: 128000,
        description: 'Maximum tokens to generate'
      },
      {
        id: 'repetition_penalty',
        name: 'Repetition Penalty',
        type: 'number',
        default: 1.0,
        min: 1,
        max: 2,
        description: 'Penalty for repeated tokens'
      },
      {
        id: 'do_sample',
        name: 'Do Sample',
        type: 'boolean',
        default: true,
        description: 'Whether to use sampling'
      }
    ]
  },
  {
    id: 'training',
    name: 'Training Settings',
    type: 'training',
    description: 'Settings for model training',
    options: [
      {
        id: 'learning_rate',
        name: 'Learning Rate',
        type: 'number',
        default: 2e-5,
        min: 1e-7,
        max: 1e-3,
        description: 'Learning rate for optimizer'
      },
      {
        id: 'batch_size',
        name: 'Batch Size',
        type: 'number',
        default: 8,
        min: 1,
        max: 256,
        description: 'Training batch size'
      },
      {
        id: 'epochs',
        name: 'Epochs',
        type: 'number',
        default: 3,
        min: 1,
        max: 100,
        description: 'Number of training epochs'
      },
      {
        id: 'warmup_steps',
        name: 'Warmup Steps',
        type: 'number',
        default: 100,
        min: 0,
        max: 10000,
        description: 'Number of warmup steps'
      },
      {
        id: 'weight_decay',
        name: 'Weight Decay',
        type: 'number',
        default: 0.01,
        min: 0,
        max: 0.1,
        description: 'Weight decay for regularization'
      },
      {
        id: 'gradient_accumulation_steps',
        name: 'Gradient Accumulation',
        type: 'number',
        default: 1,
        min: 1,
        max: 128,
        description: 'Gradient accumulation steps'
      }
    ]
  },
  {
    id: 'peft',
    name: 'PEFT Settings',
    type: 'fine-tuning',
    description: 'Parameter-efficient fine-tuning options',
    options: [
      {
        id: 'peft_method',
        name: 'PEFT Method',
        type: 'select',
        default: 'lora',
        options: [
          { value: 'lora', label: 'LoRA' },
          { value: 'qlora', label: 'QLoRA' },
          { value: 'prefix_tuning', label: 'Prefix Tuning' },
          { value: 'prompt_tuning', label: 'Prompt Tuning' },
          { value: 'adalora', label: 'AdaLoRA' }
        ],
        description: 'Parameter-efficient method to use'
      },
      {
        id: 'lora_r',
        name: 'LoRA Rank',
        type: 'number',
        default: 8,
        min: 1,
        max: 256,
        description: 'LoRA rank (higher = more parameters)'
      },
      {
        id: 'lora_alpha',
        name: 'LoRA Alpha',
        type: 'number',
        default: 16,
        min: 1,
        max: 512,
        description: 'LoRA alpha scaling parameter'
      },
      {
        id: 'lora_dropout',
        name: 'LoRA Dropout',
        type: 'number',
        default: 0.05,
        min: 0,
        max: 0.5,
        description: 'LoRA dropout probability'
      },
      {
        id: 'target_modules',
        name: 'Target Modules',
        type: 'multiselect',
        default: ['q_proj', 'v_proj'],
        options: [
          { value: 'q_proj', label: 'q_proj (Query)' },
          { value: 'k_proj', label: 'k_proj (Key)' },
          { value: 'v_proj', label: 'v_proj (Value)' },
          { value: 'o_proj', label: 'o_proj (Output)' },
          { value: 'gate_proj', label: 'gate_proj' },
          { value: 'up_proj', label: 'up_proj' },
          { value: 'down_proj', label: 'down_proj' }
        ],
        description: 'Modules to apply LoRA to'
      }
    ]
  },
  {
    id: 'quantization',
    name: 'Quantization Settings',
    type: 'quantization',
    description: 'Model quantization options',
    options: [
      {
        id: 'quantization_method',
        name: 'Quantization Method',
        type: 'select',
        default: 'bitsandbytes',
        options: [
          { value: 'bitsandbytes', label: 'bitsandbytes' },
          { value: 'gptq', label: 'GPTQ' },
          { value: 'awq', label: 'AWQ' },
          { value: 'gguf', label: 'GGUF' },
          { value: 'fp8', label: 'FP8' }
        ],
        description: 'Quantization method to use'
      },
      {
        id: 'load_in_4bit',
        name: '4-bit Quantization',
        type: 'boolean',
        default: false,
        description: 'Load model in 4-bit precision'
      },
      {
        id: 'load_in_8bit',
        name: '8-bit Quantization',
        type: 'boolean',
        default: false,
        description: 'Load model in 8-bit precision'
      },
      {
        id: 'compute_dtype',
        name: 'Compute Dtype',
        type: 'select',
        default: 'float16',
        options: [
          { value: 'float16', label: 'float16' },
          { value: 'bfloat16', label: 'bfloat16' },
          { value: 'float32', label: 'float32' }
        ],
        description: 'Data type for computations'
      }
    ]
  },
  {
    id: 'deployment',
    name: 'Deployment Settings',
    type: 'deployment',
    description: 'Settings for model deployment',
    options: [
      {
        id: 'device',
        name: 'Device',
        type: 'select',
        default: 'auto',
        options: [
          { value: 'auto', label: 'Auto' },
          { value: 'cuda', label: 'CUDA (GPU)' },
          { value: 'cpu', label: 'CPU' },
          { value: 'mps', label: 'MPS (Apple Silicon)' }
        ],
        description: 'Device to run inference on'
      },
      {
        id: 'torch_dtype',
        name: 'Torch Dtype',
        type: 'select',
        default: 'auto',
        options: [
          { value: 'auto', label: 'Auto' },
          { value: 'float16', label: 'float16' },
          { value: 'bfloat16', label: 'bfloat16' },
          { value: 'float32', label: 'float32' }
        ],
        description: 'PyTorch data type'
      },
      {
        id: 'device_map',
        name: 'Device Map',
        type: 'select',
        default: 'auto',
        options: [
          { value: 'auto', label: 'Auto' },
          { value: 'balanced', label: 'Balanced' },
          { value: 'sequential', label: 'Sequential' }
        ],
        description: 'How to distribute model across devices'
      },
      {
        id: 'max_memory',
        name: 'Max Memory (GB)',
        type: 'number',
        default: 0,
        min: 0,
        max: 1000,
        description: 'Maximum GPU memory (0 = auto)'
      }
    ]
  }
];

// Code Templates
export const codeTemplates = {
  'text-generation': {
    huggingface: `from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

# Load model and tokenizer
model_name = "{{model_id}}"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype=torch.float16,
    device_map="auto"
)

# Generate text
prompt = "Write a short story about AI:"
inputs = tokenizer(prompt, return_tensors="pt").to(model.device)

outputs = model.generate(
    **inputs,
    max_new_tokens={{max_tokens}},
    temperature={{temperature}},
    top_p={{top_p}},
    do_sample={{do_sample}}
)

print(tokenizer.decode(outputs[0], skip_special_tokens=True))`,

    openai: `from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
    model="{{model_id}}",
    messages=[
        {"role": "user", "content": "Write a short story about AI:"}
    ],
    max_tokens={{max_tokens}},
    temperature={{temperature}},
    top_p={{top_p}}
)

print(response.choices[0].message.content)`,

    anthropic: `import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="{{model_id}}",
    max_tokens={{max_tokens}},
    temperature={{temperature}},
    messages=[
        {"role": "user", "content": "Write a short story about AI:"}
    ]
)

print(message.content[0].text)`,

    vllm: `from vllm import LLM, SamplingParams

# Initialize model
llm = LLM(model="{{model_id}}")

# Set sampling parameters
sampling_params = SamplingParams(
    temperature={{temperature}},
    top_p={{top_p}},
    max_tokens={{max_tokens}}
)

# Generate
prompts = ["Write a short story about AI:"]
outputs = llm.generate(prompts, sampling_params)

for output in outputs:
    print(output.outputs[0].text)`,

    ollama: `import ollama

response = ollama.chat(
    model="{{model_id}}",
    messages=[
        {"role": "user", "content": "Write a short story about AI:"}
    ]
)

print(response['message']['content'])`,

    litellm: `from litellm import completion

response = completion(
    model="{{model_id}}",
    messages=[
        {"role": "user", "content": "Write a short story about AI:"}
    ],
    max_tokens={{max_tokens}},
    temperature={{temperature}}
)

print(response.choices[0].message.content)`
  },

  chat: {
    huggingface: `from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

# Load model and tokenizer
model_name = "{{model_id}}"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype=torch.float16,
    device_map="auto"
)

# Chat function
def chat(messages, max_new_tokens=512):
    # Format messages into prompt
    prompt = tokenizer.apply_chat_template(messages, tokenize=False)
    inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
    
    outputs = model.generate(
        **inputs,
        max_new_tokens=max_new_tokens,
        temperature={{temperature}},
        top_p={{top_p}},
        do_sample={{do_sample}}
    )
    
    response = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return response

# Example conversation
messages = [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello! How are you?"}
]

response = chat(messages)
print(response)`,

    langchain: `from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

# Initialize model
llm = ChatOpenAI(
    model="{{model_id}}",
    temperature={{temperature}},
    max_tokens={{max_tokens}}
)

# Create messages
messages = [
    SystemMessage(content="You are a helpful assistant."),
    HumanMessage(content="Hello! How are you?")
]

# Get response
response = llm.invoke(messages)
print(response.content)`
  },

  'code-generation': {
    huggingface: `from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

# Load code model
model_name = "{{model_id}}"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype=torch.float16,
    device_map="auto"
)

# Generate code
prompt = '''# Write a Python function to calculate fibonacci numbers
def fibonacci(n):
'''
inputs = tokenizer(prompt, return_tensors="pt").to(model.device)

outputs = model.generate(
    **inputs,
    max_new_tokens={{max_tokens}},
    temperature={{temperature}},
    top_p={{top_p}}
)

print(tokenizer.decode(outputs[0], skip_special_tokens=True))`
  },

  'fine-tuning': {
    peft: `from transformers import (
    AutoModelForCausalLM,
    AutoTokenizer,
    TrainingArguments,
    Trainer
)
from peft import LoraConfig, get_peft_model, TaskType
from datasets import load_dataset
import torch

# Load model and tokenizer
model_name = "{{model_id}}"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype=torch.float16,
    device_map="auto"
)

# LoRA configuration
lora_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM,
    r={{lora_r}},
    lora_alpha={{lora_alpha}},
    lora_dropout={{lora_dropout}},
    target_modules={{target_modules}}
)

# Apply LoRA
model = get_peft_model(model, lora_config)
model.print_trainable_parameters()

# Load dataset
dataset = load_dataset("your_dataset_name")

# Training arguments
training_args = TrainingArguments(
    output_dir="./results",
    num_train_epochs={{epochs}},
    per_device_train_batch_size={{batch_size}},
    learning_rate={{learning_rate}},
    warmup_steps={{warmup_steps}},
    logging_steps=10,
    save_steps=100
)

# Train
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=dataset["train"],
    tokenizer=tokenizer
)

trainer.train()`,

    qlora: `from transformers import (
    AutoModelForCausalLM,
    AutoTokenizer,
    TrainingArguments,
    BitsAndBytesConfig,
    Trainer
)
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from datasets import load_dataset
import torch

# Quantization config
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_use_double_quant=True
)

# Load model
model_name = "{{model_id}}"
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    quantization_config=bnb_config,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# Prepare for training
model = prepare_model_for_kbit_training(model)

# LoRA config
lora_config = LoraConfig(
    r={{lora_r}},
    lora_alpha={{lora_alpha}},
    lora_dropout={{lora_dropout}},
    target_modules={{target_modules}},
    bias="none",
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, lora_config)
model.print_trainable_parameters()

# Training
training_args = TrainingArguments(
    output_dir="./results",
    num_train_epochs={{epochs}},
    per_device_train_batch_size={{batch_size}},
    gradient_accumulation_steps={{gradient_accumulation_steps}},
    learning_rate={{learning_rate}},
    fp16=True,
    logging_steps=10
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=load_dataset("your_dataset")["train"]
)

trainer.train()`
  },

  'rlhf': {
    trl: `from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import PPOTrainer, PPOConfig, AutoModelForCausalLMWithValueHead
from datasets import load_dataset
import torch

# Load base model
model_name = "{{model_id}}"
model = AutoModelForCausalLMWithValueHead.from_pretrained(
    model_name,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# PPO Configuration
ppo_config = PPOConfig(
    model_name=model_name,
    learning_rate={{learning_rate}},
    batch_size={{batch_size}},
    mini_batch_size=4,
    gradient_accumulation_steps={{gradient_accumulation_steps}}
)

# Initialize PPO Trainer
ppo_trainer = PPOTrainer(
    config=ppo_config,
    model=model,
    ref_model=None,
    tokenizer=tokenizer
)

# Load dataset
dataset = load_dataset("your_preference_dataset")

# Training loop
for epoch in range({{epochs}}):
    for batch in dataset:
        # Your PPO training logic here
        pass`
  },

  'quantization': {
    bitsandbytes: `from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
import torch

# Quantization config
quantization_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True
)

# Load quantized model
model_name = "{{model_id}}"
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    quantization_config=quantization_config,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# The model is now loaded in 4-bit precision
print(f"Model loaded successfully in 4-bit!")
print(f"Memory footprint: {model.get_memory_footprint() / 1e9:.2f} GB")`,

    gptq: `from transformers import AutoModelForCausalLM, AutoTokenizer, GPTQConfig
import torch

# GPTQ Configuration
gptq_config = GPTQConfig(
    bits=4,
    dataset="c4",
    group_size=128
)

# Load and quantize model
model_name = "{{model_id}}"
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    quantization_config=gptq_config,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

print("Model quantized with GPTQ!")`,

    awq: `from transformers import AutoModelForCausalLM, AutoTokenizer, AwqConfig
import torch

# AWQ Configuration
awq_config = AwqConfig(
    bits=4,
    group_size=128,
    zero_point=True
)

# Load AWQ quantized model
model_name = "{{model_id}}"
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    quantization_config=awq_config,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_name)

print("Model loaded with AWQ quantization!")`,

    gguf: `from llama_cpp import Llama

# Load GGUF model
model_path = "{{model_id}}.gguf"

llm = Llama(
    model_path=model_path,
    n_gpu_layers=-1,  # Use all GPU layers
    n_ctx=2048,
    verbose=True
)

# Generate
output = llm(
    "Write a short story about AI:",
    max_tokens={{max_tokens}},
    temperature={{temperature}},
    top_p={{top_p}}
)

print(output['choices'][0]['text'])`
  },

  'embedding': {
    huggingface: `from transformers import AutoModel, AutoTokenizer
import torch

# Load embedding model
model_name = "sentence-transformers/all-mpnet-base-v2"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name)

# Get embeddings
def get_embeddings(texts):
    # Tokenize
    encoded_input = tokenizer(
        texts, 
        padding=True, 
        truncation=True, 
        return_tensors='pt'
    )
    
    # Compute embeddings
    with torch.no_grad():
        model_output = model(**encoded_input)
    
    # Mean pooling
    embeddings = model_output.last_hidden_state.mean(dim=1)
    return embeddings

# Example
texts = ["Hello world", "AI is amazing"]
embeddings = get_embeddings(texts)
print(f"Embedding shape: {embeddings.shape}")`
  },

  'rag': {
    langchain: `from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import TextLoader
from langchain.chains import RetrievalQA

# Load and split documents
loader = TextLoader("your_document.txt")
documents = loader.load()
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
texts = text_splitter.split_documents(documents)

# Create embeddings and vector store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(
    texts, 
    embeddings,
    persist_directory="./chroma_db"
)

# Create RAG chain
llm = ChatOpenAI(model="{{model_id}}", temperature={{temperature}})
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever()
)

# Query
query = "What is the main topic of the document?"
result = qa_chain.run(query)
print(result)`
  }
};

// Helper functions
export function getModelById(id: string): LLMModel | undefined {
  return llmModels.find(m => m.id === id);
}

export function getModelsByCategory(category: LLMModel['category']): LLMModel[] {
  return llmModels.filter(m => m.category === category);
}

export function getModelsByTask(task: string): LLMModel[] {
  return llmModels.filter(m => m.tasks.includes(task));
}

export function getLibraryById(id: string): Library | undefined {
  return libraries.find(l => l.id === id);
}

export function getLibrariesByCategory(category: Library['category']): Library[] {
  return libraries.filter(l => l.category === category);
}

export function getPopularLibraries(): Library[] {
  return libraries.filter(l => l.popular);
}
