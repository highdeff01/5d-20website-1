/**
 * Enhanced AI Knowledge Database
 * Stores commands, solutions, custom features, and learning patterns
 * Provides AI with expanding knowledge base for better problem solving
 */

interface KnowledgeEntry {
  id: string;
  type: 'command' | 'solution' | 'pattern' | 'feature' | 'fix-method' | 'user-workflow';
  title: string;
  description: string;
  content: any;
  tags: string[];
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  successRate: number;
  usageCount: number;
  created: Date;
  lastUsed?: Date;
  userRating: number;
  isActive: boolean;
  dependencies: string[];
  relatedEntries: string[];
}

interface CustomFeature {
  id: string;
  name: string;
  description: string;
  category: 'ui' | 'automation' | 'analysis' | 'integration' | 'optimization';
  implementation: {
    code: string;
    language: 'javascript' | 'typescript' | 'css' | 'html';
    framework?: string;
  };
  requirements: string[];
  testCases: TestCase[];
  documentation: string;
  version: string;
  author: string;
  isPublic: boolean;
  likes: number;
  downloads: number;
  created: Date;
  lastUpdated: Date;
}

interface TestCase {
  id: string;
  name: string;
  input: any;
  expectedOutput: any;
  actualOutput?: any;
  passed?: boolean;
  executedAt?: Date;
}

interface LearningPattern {
  id: string;
  pattern: string;
  context: string[];
  frequency: number;
  effectiveness: number;
  lastObserved: Date;
  variations: string[];
}

interface UserWorkflow {
  id: string;
  name: string;
  steps: WorkflowStep[];
  triggers: string[];
  frequency: number;
  successRate: number;
  averageTime: number;
  optimizationSuggestions: string[];
}

interface WorkflowStep {
  id: string;
  action: string;
  parameters: any;
  expectedDuration: number;
  successCriteria: string[];
}

class EnhancedAIKnowledgeDatabase {
  private static instance: EnhancedAIKnowledgeDatabase;
  private knowledge: Map<string, KnowledgeEntry> = new Map();
  private customFeatures: Map<string, CustomFeature> = new Map();
  private learningPatterns: Map<string, LearningPattern> = new Map();
  private userWorkflows: Map<string, UserWorkflow> = new Map();
  private searchIndex: Map<string, Set<string>> = new Map();
  private initialized = false;

  static getInstance(): EnhancedAIKnowledgeDatabase {
    if (!EnhancedAIKnowledgeDatabase.instance) {
      EnhancedAIKnowledgeDatabase.instance = new EnhancedAIKnowledgeDatabase();
    }
    return EnhancedAIKnowledgeDatabase.instance;
  }

  async initialize() {
    if (this.initialized) return;
    
    console.log('🧠 Enhanced AI Knowledge Database: Initializing...');
    
    await this.loadBaseKnowledge();
    await this.loadCustomFeatures();
    await this.loadLearningPatterns();
    await this.loadUserWorkflows();
    this.buildSearchIndex();
    this.setupAutoLearning();
    
    // Register global functions
    (window as any).aiKnowledge = this;
    (window as any).searchKnowledge = this.search.bind(this);
    (window as any).addKnowledge = this.addEntry.bind(this);
    (window as any).createCustomFeature = this.createCustomFeature.bind(this);
    
    this.initialized = true;
    console.log('✅ AI Knowledge Database initialized');
  }

  private async loadBaseKnowledge() {
    const baseEntries: KnowledgeEntry[] = [
      // Canvas Commands
      {
        id: 'canvas-fix-negative-radius',
        type: 'fix-method',
        title: 'Fix Canvas Negative Radius Error',
        description: 'Prevents IndexSizeError by validating radius values',
        content: {
          code: 'radius = Math.max(1, Math.abs(radius))',
          solution: 'Add validation before arc/circle operations',
          prevention: 'Always validate numeric inputs for canvas operations'
        },
        tags: ['canvas', 'error-fix', 'radius', 'validation'],
        category: 'canvas-fixes',
        difficulty: 'beginner',
        successRate: 95,
        usageCount: 0,
        created: new Date(),
        userRating: 5,
        isActive: true,
        dependencies: ['canvas-context'],
        relatedEntries: ['canvas-size-validation', 'canvas-error-handling']
      },
      
      {
        id: 'database-unlimited-storage',
        type: 'solution',
        title: 'Implement Unlimited Database Storage',
        description: 'Use chunking and multiple routes for unlimited storage',
        content: {
          strategy: 'Split large data into chunks across multiple storage types',
          routes: ['localStorage', 'sessionStorage', 'IndexedDB', 'memory'],
          chunkSize: '50KB',
          implementation: 'UnlimitedDatabaseService class'
        },
        tags: ['database', 'storage', 'unlimited', 'chunking'],
        category: 'database-solutions',
        difficulty: 'advanced',
        successRate: 88,
        usageCount: 0,
        created: new Date(),
        userRating: 5,
        isActive: true,
        dependencies: ['browser-storage-apis'],
        relatedEntries: ['storage-quota-management', 'data-persistence']
      },

      {
        id: 'ui-canvas-minimize-system',
        type: 'feature',
        title: 'Canvas Minimize/Maximize System',
        description: 'Add minimize/maximize functionality to all canvases',
        content: {
          components: ['minimize button', 'animation transitions', 'tab dock'],
          interactions: ['click to minimize', 'tab to restore', 'drag to move'],
          persistence: 'remember minimized state'
        },
        tags: ['ui', 'canvas', 'minimize', 'user-experience'],
        category: 'ui-enhancements',
        difficulty: 'intermediate',
        successRate: 90,
        usageCount: 0,
        created: new Date(),
        userRating: 4,
        isActive: true,
        dependencies: ['dom-manipulation', 'css-animations'],
        relatedEntries: ['ui-drag-system', 'canvas-controls']
      },

      {
        id: 'ai-entity-detection-3d',
        type: 'command',
        title: '3D AI Entity Detection',
        description: 'Detect and visualize AI entities in 3D space',
        content: {
          method: 'scan canvas for entity patterns',
          visualization: 'colored circles with type labels',
          states: ['active', 'idle', 'processing'],
          tracking: 'position and movement monitoring'
        },
        tags: ['ai-entities', '3d', 'detection', 'visualization'],
        category: 'ai-systems',
        difficulty: 'expert',
        successRate: 75,
        usageCount: 0,
        created: new Date(),
        userRating: 4,
        isActive: true,
        dependencies: ['3d-canvas', 'entity-system'],
        relatedEntries: ['ai-entity-interaction', 'canvas-3d-rendering']
      },

      {
        id: 'homepage-organization-tabs',
        type: 'solution',
        title: 'Organize Homepage with Tabs',
        description: 'Move canvases to organized tab system',
        content: {
          tabCategories: ['AI Control', 'Field Manipulation', 'Database Monitor', 'System Health'],
          benefits: ['reduced clutter', 'better organization', 'improved performance'],
          implementation: 'createTabbedCanvasSystem function'
        },
        tags: ['homepage', 'tabs', 'organization', 'ui-improvement'],
        category: 'ui-organization',
        difficulty: 'intermediate',
        successRate: 92,
        usageCount: 0,
        created: new Date(),
        userRating: 5,
        isActive: true,
        dependencies: ['dom-manipulation', 'tab-system'],
        relatedEntries: ['ui-canvas-minimize-system', 'homepage-optimization']
      },

      {
        id: 'error-click-details-system',
        type: 'feature',
        title: 'Clickable Error Details System',
        description: 'Make errors and warnings clickable for detailed information',
        content: {
          features: ['error details modal', 'AI task assignment', 'progress tracking'],
          interactions: ['click for details', 'assign to AI', 'track resolution'],
          automation: 'auto-suggest fixes based on error type'
        },
        tags: ['errors', 'debugging', 'user-experience', 'automation'],
        category: 'debugging-tools',
        difficulty: 'advanced',
        successRate: 85,
        usageCount: 0,
        created: new Date(),
        userRating: 4,
        isActive: true,
        dependencies: ['error-monitoring', 'ai-task-system'],
        relatedEntries: ['auto-fix-system', 'error-tracking']
      },

      {
        id: 'negative-pattern-analysis',
        type: 'command',
        title: 'Negative Pattern Analysis',
        description: 'Detect, hypothesize, and generate insights from negative patterns',
        content: {
          steps: ['detect patterns', 'hypothesize sources', 'generate inferences'],
          algorithms: ['pattern recognition', 'correlation analysis', 'trend detection'],
          outputs: ['identified patterns', 'root cause hypotheses', 'actionable insights']
        },
        tags: ['analysis', 'patterns', 'negative-feedback', 'insights'],
        category: 'analysis-tools',
        difficulty: 'expert',
        successRate: 78,
        usageCount: 0,
        created: new Date(),
        userRating: 4,
        isActive: true,
        dependencies: ['data-analysis', 'pattern-recognition'],
        relatedEntries: ['data-mining', 'trend-analysis']
      }
    ];

    baseEntries.forEach(entry => this.knowledge.set(entry.id, entry));
    console.log(`📚 Loaded ${baseEntries.length} base knowledge entries`);
  }

  private async loadCustomFeatures() {
    // Load from localStorage
    const saved = localStorage.getItem('ai-custom-features');
    if (saved) {
      try {
        const features = JSON.parse(saved);
        features.forEach((feature: CustomFeature) => {
          this.customFeatures.set(feature.id, feature);
        });
        console.log(`🛠️ Loaded ${features.length} custom features`);
      } catch (error) {
        console.warn('Error loading custom features:', error);
      }
    }
  }

  private async loadLearningPatterns() {
    // Load from localStorage
    const saved = localStorage.getItem('ai-learning-patterns');
    if (saved) {
      try {
        const patterns = JSON.parse(saved);
        patterns.forEach((pattern: LearningPattern) => {
          this.learningPatterns.set(pattern.id, pattern);
        });
        console.log(`🧩 Loaded ${patterns.length} learning patterns`);
      } catch (error) {
        console.warn('Error loading learning patterns:', error);
      }
    }
  }

  private async loadUserWorkflows() {
    // Load from localStorage
    const saved = localStorage.getItem('ai-user-workflows');
    if (saved) {
      try {
        const workflows = JSON.parse(saved);
        workflows.forEach((workflow: UserWorkflow) => {
          this.userWorkflows.set(workflow.id, workflow);
        });
        console.log(`🔄 Loaded ${workflows.length} user workflows`);
      } catch (error) {
        console.warn('Error loading user workflows:', error);
      }
    }
  }

  private buildSearchIndex() {
    // Build search index for fast lookups
    this.searchIndex.clear();
    
    for (const entry of this.knowledge.values()) {
      const terms = [
        ...entry.title.toLowerCase().split(' '),
        ...entry.description.toLowerCase().split(' '),
        ...entry.tags,
        entry.category
      ];
      
      terms.forEach(term => {
        if (!this.searchIndex.has(term)) {
          this.searchIndex.set(term, new Set());
        }
        this.searchIndex.get(term)!.add(entry.id);
      });
    }
    
    console.log(`🔍 Built search index with ${this.searchIndex.size} terms`);
  }

  private setupAutoLearning() {
    // Monitor user interactions for learning
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          this.observeUserInteractions(mutation);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Monitor errors for pattern learning
    window.addEventListener('error', (event) => {
      this.learnFromError(event.error, event.message);
    });

    console.log('🤖 Auto-learning system activated');
  }

  private observeUserInteractions(mutation: MutationRecord) {
    // Learn from user interaction patterns
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element;
        
        // Detect if user created new features
        if (element.classList.contains('user-created') || element.dataset.userCreated) {
          this.learnFromUserCreation(element);
        }
        
        // Learn from repeated actions
        if (element.classList.contains('ai-generated') || element.dataset.aiGenerated) {
          this.learnFromAIAction(element);
        }
      }
    });
  }

  private learnFromError(error: Error, message: string) {
    const patternId = `error-${error.name.toLowerCase()}`;
    const pattern = this.learningPatterns.get(patternId) || {
      id: patternId,
      pattern: error.name,
      context: [message],
      frequency: 0,
      effectiveness: 0,
      lastObserved: new Date(),
      variations: []
    };

    pattern.frequency++;
    pattern.lastObserved = new Date();
    if (!pattern.variations.includes(message)) {
      pattern.variations.push(message);
    }

    this.learningPatterns.set(patternId, pattern);
    this.savePatterns();
  }

  private learnFromUserCreation(element: Element) {
    // Learn from user-created elements
    const feature: Partial<CustomFeature> = {
      name: element.tagName.toLowerCase() + '-user-creation',
      description: 'User created feature observed',
      category: 'ui',
      implementation: {
        code: element.outerHTML,
        language: 'html'
      },
      created: new Date()
    };

    // Could be enhanced to create actual custom features
    console.log('📝 Learning from user creation:', feature.name);
  }

  private learnFromAIAction(element: Element) {
    // Learn from AI-generated actions
    const actionType = element.dataset.aiAction || 'unknown';
    const patternId = `ai-action-${actionType}`;
    
    const pattern = this.learningPatterns.get(patternId) || {
      id: patternId,
      pattern: actionType,
      context: [],
      frequency: 0,
      effectiveness: 0,
      lastObserved: new Date(),
      variations: []
    };

    pattern.frequency++;
    pattern.lastObserved = new Date();
    
    this.learningPatterns.set(patternId, pattern);
    this.savePatterns();
  }

  public search(query: string, category?: string, type?: string): KnowledgeEntry[] {
    const terms = query.toLowerCase().split(' ');
    const results = new Map<string, number>();

    // Search in index
    terms.forEach(term => {
      const entries = this.searchIndex.get(term);
      if (entries) {
        entries.forEach(entryId => {
          results.set(entryId, (results.get(entryId) || 0) + 1);
        });
      }
    });

    // Filter and sort results
    const filteredResults = Array.from(this.knowledge.values())
      .filter(entry => {
        if (!results.has(entry.id)) return false;
        if (category && entry.category !== category) return false;
        if (type && entry.type !== type) return false;
        return entry.isActive;
      })
      .sort((a, b) => {
        const scoreA = results.get(a.id) || 0;
        const scoreB = results.get(b.id) || 0;
        if (scoreA !== scoreB) return scoreB - scoreA;
        return b.successRate - a.successRate;
      });

    return filteredResults;
  }

  public addEntry(entry: Partial<KnowledgeEntry>): string {
    const id = entry.id || `entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const knowledgeEntry: KnowledgeEntry = {
      id,
      type: entry.type || 'command',
      title: entry.title || 'Untitled',
      description: entry.description || '',
      content: entry.content || {},
      tags: entry.tags || [],
      category: entry.category || 'general',
      difficulty: entry.difficulty || 'beginner',
      successRate: entry.successRate || 0,
      usageCount: entry.usageCount || 0,
      created: entry.created || new Date(),
      lastUsed: entry.lastUsed,
      userRating: entry.userRating || 3,
      isActive: entry.isActive !== false,
      dependencies: entry.dependencies || [],
      relatedEntries: entry.relatedEntries || []
    };

    this.knowledge.set(id, knowledgeEntry);
    this.updateSearchIndex(knowledgeEntry);
    this.saveKnowledge();
    
    console.log(`📚 Added knowledge entry: ${knowledgeEntry.title}`);
    return id;
  }

  public createCustomFeature(feature: Partial<CustomFeature>): string {
    const id = feature.id || `feature-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const customFeature: CustomFeature = {
      id,
      name: feature.name || 'Unnamed Feature',
      description: feature.description || '',
      category: feature.category || 'ui',
      implementation: feature.implementation || {
        code: '',
        language: 'javascript'
      },
      requirements: feature.requirements || [],
      testCases: feature.testCases || [],
      documentation: feature.documentation || '',
      version: feature.version || '1.0.0',
      author: feature.author || 'User',
      isPublic: feature.isPublic !== false,
      likes: feature.likes || 0,
      downloads: feature.downloads || 0,
      created: feature.created || new Date(),
      lastUpdated: feature.lastUpdated || new Date()
    };

    this.customFeatures.set(id, customFeature);
    this.saveCustomFeatures();
    
    // Also add to knowledge base
    this.addEntry({
      type: 'feature',
      title: customFeature.name,
      description: customFeature.description,
      content: {
        implementation: customFeature.implementation,
        requirements: customFeature.requirements,
        testCases: customFeature.testCases
      },
      tags: ['custom-feature', customFeature.category],
      category: 'custom-features',
      difficulty: 'intermediate'
    });
    
    console.log(`🛠️ Created custom feature: ${customFeature.name}`);
    return id;
  }

  public executeCustomFeature(featureId: string, parameters?: any): Promise<any> {
    const feature = this.customFeatures.get(featureId);
    if (!feature) {
      throw new Error(`Custom feature ${featureId} not found`);
    }

    return new Promise((resolve, reject) => {
      try {
        // Create a safe execution environment
        const context = {
          parameters,
          console: {
            log: (...args: any[]) => console.log(`[${feature.name}]`, ...args),
            warn: (...args: any[]) => console.warn(`[${feature.name}]`, ...args),
            error: (...args: any[]) => console.error(`[${feature.name}]`, ...args)
          },
          document,
          window: {
            // Provide limited window access
            localStorage,
            sessionStorage,
            setTimeout,
            clearTimeout,
            setInterval,
            clearInterval
          }
        };

        // Execute the feature code
        const func = new Function('context', `
          const { parameters, console, document, window } = context;
          ${feature.implementation.code}
        `);

        const result = func(context);
        
        // Update usage statistics
        feature.downloads++;
        this.saveCustomFeatures();
        
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  public testCustomFeature(featureId: string): Promise<{ passed: number; failed: number; results: any[] }> {
    const feature = this.customFeatures.get(featureId);
    if (!feature) {
      throw new Error(`Custom feature ${featureId} not found`);
    }

    return new Promise(async (resolve) => {
      const results = [];
      let passed = 0;
      let failed = 0;

      for (const testCase of feature.testCases) {
        try {
          const result = await this.executeCustomFeature(featureId, testCase.input);
          const testPassed = JSON.stringify(result) === JSON.stringify(testCase.expectedOutput);
          
          if (testPassed) {
            passed++;
          } else {
            failed++;
          }

          results.push({
            testCase: testCase.name,
            passed: testPassed,
            expected: testCase.expectedOutput,
            actual: result
          });
        } catch (error) {
          failed++;
          results.push({
            testCase: testCase.name,
            passed: false,
            error: (error as Error).message
          });
        }
      }

      resolve({ passed, failed, results });
    });
  }

  public suggestImprovements(query: string): string[] {
    const suggestions: string[] = [];
    const relatedEntries = this.search(query);
    
    // Analyze patterns and suggest improvements
    relatedEntries.forEach(entry => {
      if (entry.successRate < 80) {
        suggestions.push(`Improve success rate for "${entry.title}" (currently ${entry.successRate}%)`);
      }
      
      if (entry.usageCount === 0) {
        suggestions.push(`"${entry.title}" has never been used - consider promotion or removal`);
      }
      
      if (entry.dependencies.length > 3) {
        suggestions.push(`"${entry.title}" has many dependencies - consider simplification`);
      }
    });
    
    // Suggest new features based on gaps
    const categories = new Set(relatedEntries.map(e => e.category));
    const missingCategories = ['automation', 'testing', 'deployment'].filter(cat => !categories.has(cat));
    
    missingCategories.forEach(category => {
      suggestions.push(`Consider adding ${category} solutions for "${query}"`);
    });
    
    return suggestions;
  }

  public getRecommendations(context: 'error' | 'feature-request' | 'optimization', details: any): KnowledgeEntry[] {
    let searchTerms: string[] = [];
    
    switch (context) {
      case 'error':
        searchTerms = [details.type, 'fix', 'error', 'solution'];
        break;
      case 'feature-request':
        searchTerms = [details.feature, 'implementation', 'example'];
        break;
      case 'optimization':
        searchTerms = [details.area, 'optimization', 'performance'];
        break;
    }
    
    const recommendations = this.search(searchTerms.join(' '))
      .filter(entry => entry.successRate > 70)
      .slice(0, 5);
    
    return recommendations;
  }

  public exportKnowledge(): string {
    const exportData = {
      knowledge: Array.from(this.knowledge.values()),
      customFeatures: Array.from(this.customFeatures.values()),
      learningPatterns: Array.from(this.learningPatterns.values()),
      userWorkflows: Array.from(this.userWorkflows.values()),
      exportedAt: new Date().toISOString(),
      version: '1.0.0'
    };
    
    return JSON.stringify(exportData, null, 2);
  }

  public importKnowledge(data: string): void {
    try {
      const importData = JSON.parse(data);
      
      if (importData.knowledge) {
        importData.knowledge.forEach((entry: KnowledgeEntry) => {
          this.knowledge.set(entry.id, entry);
        });
      }
      
      if (importData.customFeatures) {
        importData.customFeatures.forEach((feature: CustomFeature) => {
          this.customFeatures.set(feature.id, feature);
        });
      }
      
      if (importData.learningPatterns) {
        importData.learningPatterns.forEach((pattern: LearningPattern) => {
          this.learningPatterns.set(pattern.id, pattern);
        });
      }
      
      if (importData.userWorkflows) {
        importData.userWorkflows.forEach((workflow: UserWorkflow) => {
          this.userWorkflows.set(workflow.id, workflow);
        });
      }
      
      this.buildSearchIndex();
      this.saveAll();
      
      console.log('📥 Knowledge imported successfully');
    } catch (error) {
      console.error('Error importing knowledge:', error);
      throw error;
    }
  }

  public getStats(): any {
    return {
      totalEntries: this.knowledge.size,
      customFeatures: this.customFeatures.size,
      learningPatterns: this.learningPatterns.size,
      userWorkflows: this.userWorkflows.size,
      categories: Array.from(new Set(Array.from(this.knowledge.values()).map(e => e.category))),
      mostUsed: Array.from(this.knowledge.values())
        .sort((a, b) => b.usageCount - a.usageCount)
        .slice(0, 5)
        .map(e => ({ title: e.title, usageCount: e.usageCount })),
      averageSuccessRate: Array.from(this.knowledge.values())
        .reduce((sum, entry) => sum + entry.successRate, 0) / this.knowledge.size
    };
  }

  private updateSearchIndex(entry: KnowledgeEntry) {
    const terms = [
      ...entry.title.toLowerCase().split(' '),
      ...entry.description.toLowerCase().split(' '),
      ...entry.tags,
      entry.category
    ];
    
    terms.forEach(term => {
      if (!this.searchIndex.has(term)) {
        this.searchIndex.set(term, new Set());
      }
      this.searchIndex.get(term)!.add(entry.id);
    });
  }

  private saveKnowledge() {
    try {
      localStorage.setItem('ai-knowledge-base', JSON.stringify(Array.from(this.knowledge.values())));
    } catch (error) {
      console.warn('Error saving knowledge base:', error);
    }
  }

  private saveCustomFeatures() {
    try {
      localStorage.setItem('ai-custom-features', JSON.stringify(Array.from(this.customFeatures.values())));
    } catch (error) {
      console.warn('Error saving custom features:', error);
    }
  }

  private savePatterns() {
    try {
      localStorage.setItem('ai-learning-patterns', JSON.stringify(Array.from(this.learningPatterns.values())));
    } catch (error) {
      console.warn('Error saving learning patterns:', error);
    }
  }

  private saveWorkflows() {
    try {
      localStorage.setItem('ai-user-workflows', JSON.stringify(Array.from(this.userWorkflows.values())));
    } catch (error) {
      console.warn('Error saving user workflows:', error);
    }
  }

  private saveAll() {
    this.saveKnowledge();
    this.saveCustomFeatures();
    this.savePatterns();
    this.saveWorkflows();
  }

  public getAllEntries(): KnowledgeEntry[] {
    return Array.from(this.knowledge.values());
  }

  public getAllCustomFeatures(): CustomFeature[] {
    return Array.from(this.customFeatures.values());
  }

  public getAllPatterns(): LearningPattern[] {
    return Array.from(this.learningPatterns.values());
  }

  public getAllWorkflows(): UserWorkflow[] {
    return Array.from(this.userWorkflows.values());
  }
}

export default EnhancedAIKnowledgeDatabase;
