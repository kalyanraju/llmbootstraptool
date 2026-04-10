import { create } from 'zustand';
import { 
  LLMModel, 
  Library, 
  TaskType, 
  ModelConfig, 
  llmModels, 
  libraries, 
  taskTypes,
  modelConfigs,
  codeTemplates
} from './llm-data';
import type { QuickStartTemplate } from './templates';

interface ConfigValues {
  [key: string]: string | number | boolean | string[];
}

interface LLMState {
  // Selections
  selectedModel: LLMModel | null;
  selectedLibrary: Library | null;
  selectedTask: TaskType | null;
  
  // Configuration
  inferenceConfig: ConfigValues;
  trainingConfig: ConfigValues;
  peftConfig: ConfigValues;
  quantizationConfig: ConfigValues;
  deploymentConfig: ConfigValues;
  
  // UI State
  codeOutput: string;
  activeTab: string;
  searchQuery: string;
  filterCategory: string;
  
  // Actions
  setSelectedModel: (model: LLMModel | null) => void;
  setSelectedLibrary: (library: Library | null) => void;
  setSelectedTask: (task: TaskType | null) => void;
  updateConfig: (configType: string, key: string, value: string | number | boolean | string[]) => void;
  setCodeOutput: (code: string) => void;
  setActiveTab: (tab: string) => void;
  setSearchQuery: (query: string) => void;
  setFilterCategory: (category: string) => void;
  applyTemplate: (template: QuickStartTemplate) => void;
  
  // Computed
  generateCode: () => string;
  getFilteredModels: () => LLMModel[];
  getFilteredLibraries: () => Library[];
}

// Default config values
const defaultInferenceConfig: ConfigValues = {
  temperature: 0.7,
  top_p: 0.9,
  top_k: 50,
  max_tokens: 512,
  repetition_penalty: 1.0,
  do_sample: true
};

const defaultTrainingConfig: ConfigValues = {
  learning_rate: 2e-5,
  batch_size: 8,
  epochs: 3,
  warmup_steps: 100,
  weight_decay: 0.01,
  gradient_accumulation_steps: 1
};

const defaultPeftConfig: ConfigValues = {
  peft_method: 'lora',
  lora_r: 8,
  lora_alpha: 16,
  lora_dropout: 0.05,
  target_modules: ['q_proj', 'v_proj']
};

const defaultQuantizationConfig: ConfigValues = {
  quantization_method: 'bitsandbytes',
  load_in_4bit: false,
  load_in_8bit: false,
  compute_dtype: 'float16'
};

const defaultDeploymentConfig: ConfigValues = {
  device: 'auto',
  torch_dtype: 'auto',
  device_map: 'auto',
  max_memory: 0
};

export const useLLMStore = create<LLMState>((set, get) => ({
  // Initial state
  selectedModel: null,
  selectedLibrary: null,
  selectedTask: taskTypes[0],
  inferenceConfig: defaultInferenceConfig,
  trainingConfig: defaultTrainingConfig,
  peftConfig: defaultPeftConfig,
  quantizationConfig: defaultQuantizationConfig,
  deploymentConfig: defaultDeploymentConfig,
  codeOutput: '',
  activeTab: 'models',
  searchQuery: '',
  filterCategory: 'all',
  
  // Actions
  setSelectedModel: (model) => set({ selectedModel: model }),
  setSelectedLibrary: (library) => set({ selectedLibrary: library }),
  setSelectedTask: (task) => set({ selectedTask: task }),
  
  updateConfig: (configType, key, value) => 
    set((state) => ({
      ...state,
      [`${configType}Config`]: {
        ...state[`${configType}Config` as keyof LLMState] as ConfigValues,
        [key]: value
      }
    })),
  
  setCodeOutput: (code) => set({ codeOutput: code }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterCategory: (category) => set({ filterCategory: category }),
  
  // Apply a quick start template
  applyTemplate: (template) => {
    // Find model
    const model = llmModels.find(m => m.id === template.selections.model);
    // Find library
    const library = libraries.find(l => l.id === template.selections.library);
    // Find task
    const task = taskTypes.find(t => t.id === template.selections.task);
    
    if (!model || !library || !task) return;
    
    // Apply selections and configs
    set({
      selectedModel: model,
      selectedLibrary: library,
      selectedTask: task,
      inferenceConfig: { ...defaultInferenceConfig, ...template.config.inference },
      trainingConfig: { ...defaultTrainingConfig, ...template.config.training },
      peftConfig: { ...defaultPeftConfig, ...template.config.peft },
      quantizationConfig: { ...defaultQuantizationConfig, ...template.config.quantization }
    });
  },
  
  // Get filtered models
  getFilteredModels: () => {
    const { searchQuery, filterCategory } = get();
    let filtered = llmModels;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(query) ||
        m.provider.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query)
      );
    }
    
    if (filterCategory !== 'all') {
      filtered = filtered.filter(m => m.category === filterCategory);
    }
    
    return filtered;
  },
  
  // Get filtered libraries
  getFilteredLibraries: () => {
    const { searchQuery, filterCategory } = get();
    let filtered = libraries;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(l => 
        l.name.toLowerCase().includes(query) ||
        l.description.toLowerCase().includes(query) ||
        l.features.some(f => f.toLowerCase().includes(query))
      );
    }
    
    if (filterCategory !== 'all') {
      filtered = filtered.filter(l => l.category === filterCategory);
    }
    
    return filtered;
  },
  
  // Generate code based on selections
  generateCode: () => {
    const state = get();
    const { selectedModel, selectedLibrary, selectedTask, inferenceConfig, trainingConfig, peftConfig, quantizationConfig } = state;
    
    if (!selectedModel || !selectedLibrary || !selectedTask) {
      return '# Please select a model, library, and task to generate code';
    }
    
    const templates = {
      'text-generation': {
        'transformers': 'huggingface',
        'openai-api': 'openai',
        'anthropic-api': 'anthropic',
        'vllm': 'vllm',
        'ollama': 'ollama',
        'litellm': 'litellm'
      },
      'chat': {
        'transformers': 'huggingface',
        'langchain': 'langchain'
      },
      'code-generation': {
        'transformers': 'huggingface'
      },
      'fine-tuning': {
        'peft': 'peft',
        'transformers': 'qlora'
      },
      'rlhf': {
        'trl': 'trl'
      },
      'quantization': {
        'bitsandbytes': 'bitsandbytes',
        'transformers': 'gptq'
      },
      'embedding': {
        'transformers': 'huggingface'
      },
      'rag': {
        'langchain': 'langchain'
      }
    };
    
    const taskTemplates = templates[selectedTask.id as keyof typeof templates];
    if (!taskTemplates) {
      return '# No template available for this task and library combination';
    }
    
    const templateKey = taskTemplates[selectedLibrary.id as keyof typeof taskTemplates];
    if (!templateKey) {
      return '# No template available for this combination';
    }
    
    const taskTemplate = codeTemplates[selectedTask.id as keyof typeof codeTemplates];
    if (!taskTemplate) {
      return '# No template found';
    }
    
    let code = taskTemplate[templateKey as keyof typeof taskTemplate] || taskTemplate[Object.keys(taskTemplate)[0] as keyof typeof taskTemplate];
    
    if (!code) {
      return '# No code template available for this combination';
    }
    
    // Replace placeholders
    const modelId = selectedModel.huggingFaceId || selectedModel.id;
    
    code = code.replace(/\{\{model_id\}\}/g, modelId);
    code = code.replace(/\{\{max_tokens\}\}/g, String(inferenceConfig.max_tokens));
    code = code.replace(/\{\{temperature\}\}/g, String(inferenceConfig.temperature));
    code = code.replace(/\{\{top_p\}\}/g, String(inferenceConfig.top_p));
    code = code.replace(/\{\{do_sample\}\}/g, String(inferenceConfig.do_sample));
    code = code.replace(/\{\{learning_rate\}\}/g, String(trainingConfig.learning_rate));
    code = code.replace(/\{\{batch_size\}\}/g, String(trainingConfig.batch_size));
    code = code.replace(/\{\{epochs\}\}/g, String(trainingConfig.epochs));
    code = code.replace(/\{\{warmup_steps\}\}/g, String(trainingConfig.warmup_steps));
    code = code.replace(/\{\{gradient_accumulation_steps\}\}/g, String(trainingConfig.gradient_accumulation_steps));
    code = code.replace(/\{\{lora_r\}\}/g, String(peftConfig.lora_r));
    code = code.replace(/\{\{lora_alpha\}\}/g, String(peftConfig.lora_alpha));
    code = code.replace(/\{\{lora_dropout\}\}/g, String(peftConfig.lora_dropout));
    code = code.replace(/\{\{target_modules\}\}/g, JSON.stringify(peftConfig.target_modules));
    
    return code;
  }
}));
