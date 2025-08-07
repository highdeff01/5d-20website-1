/**
 * Custom Feature Creator Component
 * Allows users to create custom features and fixing methods
 */

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Save, 
  Play, 
  Code, 
  Wand2, 
  TestTube, 
  Download,
  Upload,
  Star,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  Lightbulb,
  Cog,
  Zap,
  Search
} from 'lucide-react';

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

interface CustomFeatureCreatorProps {
  onFeatureCreated?: (feature: CustomFeature) => void;
  onFeatureExecuted?: (featureId: string, result: any) => void;
}

export const CustomFeatureCreator: React.FC<CustomFeatureCreatorProps> = ({
  onFeatureCreated,
  onFeatureExecuted
}) => {
  const [features, setFeatures] = useState<CustomFeature[]>([]);
  const [activeTab, setActiveTab] = useState<'create' | 'browse' | 'test' | 'templates'>('create');
  const [editingFeature, setEditingFeature] = useState<CustomFeature | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const [newFeature, setNewFeature] = useState<Partial<CustomFeature>>({
    name: '',
    description: '',
    category: 'ui',
    implementation: {
      code: '',
      language: 'javascript'
    },
    requirements: [],
    testCases: [],
    documentation: '',
    version: '1.0.0',
    author: 'User',
    isPublic: true
  });

  const [testResults, setTestResults] = useState<any>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    loadFeatures();
    initializeFeatureCreator();
  }, []);

  const initializeFeatureCreator = () => {
    console.log('🛠️ Initializing Custom Feature Creator...');
    
    // Register global functions
    (window as any).createCustomFeature = this.createFeature.bind(this);
    (window as any).executeCustomFeature = this.executeFeature.bind(this);
    (window as any).testCustomFeature = this.testFeature.bind(this);
    
    // Load feature templates
    this.loadFeatureTemplates();
  };

  const loadFeatures = () => {
    try {
      const saved = localStorage.getItem('custom-features');
      if (saved) {
        const parsed = JSON.parse(saved).map((f: any) => ({
          ...f,
          created: new Date(f.created),
          lastUpdated: new Date(f.lastUpdated)
        }));
        setFeatures(parsed);
      }
    } catch (error) {
      console.error('Error loading features:', error);
    }
  };

  const saveFeatures = (featuresToSave: CustomFeature[]) => {
    try {
      localStorage.setItem('custom-features', JSON.stringify(featuresToSave));
    } catch (error) {
      console.error('Error saving features:', error);
    }
  };

  const loadFeatureTemplates = () => {
    const templates: Partial<CustomFeature>[] = [
      {
        name: 'Canvas Auto-Resize',
        description: 'Automatically resize canvases based on container size',
        category: 'ui',
        implementation: {
          code: `
function autoResizeCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return false;
  
  const container = canvas.parentElement;
  if (!container) return false;
  
  const resizeCanvas = () => {
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    // Trigger redraw if method exists
    if (canvas.redraw) canvas.redraw();
  };
  
  // Initial resize
  resizeCanvas();
  
  // Watch for container changes
  const observer = new ResizeObserver(resizeCanvas);
  observer.observe(container);
  
  return true;
}

// Execute for current canvas
return autoResizeCanvas(parameters.canvasId);
          `,
          language: 'javascript' as const
        },
        requirements: ['canvas-element', 'container-element'],
        testCases: [
          {
            id: 'test-1',
            name: 'Valid canvas resize',
            input: { canvasId: 'test-canvas' },
            expectedOutput: true
          }
        ]
      },
      
      {
        name: 'Error Logger',
        description: 'Capture and log errors with detailed context',
        category: 'analysis',
        implementation: {
          code: `
class ErrorLogger {
  constructor() {
    this.errors = [];
    this.setupErrorHandling();
  }
  
  setupErrorHandling() {
    window.addEventListener('error', (event) => {
      this.logError({
        type: 'javascript',
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack,
        timestamp: new Date()
      });
    });
    
    window.addEventListener('unhandledrejection', (event) => {
      this.logError({
        type: 'promise',
        message: event.reason?.message || 'Unhandled promise rejection',
        stack: event.reason?.stack,
        timestamp: new Date()
      });
    });
  }
  
  logError(error) {
    this.errors.push(error);
    console.error('Error logged:', error);
    
    // Store in localStorage
    try {
      localStorage.setItem('error-log', JSON.stringify(this.errors));
    } catch (e) {
      console.warn('Could not save error log:', e);
    }
  }
  
  getErrors() {
    return this.errors;
  }
  
  clearErrors() {
    this.errors = [];
    localStorage.removeItem('error-log');
  }
}

const logger = new ErrorLogger();
return logger;
          `,
          language: 'javascript' as const
        },
        requirements: ['error-handling'],
        testCases: [
          {
            id: 'test-1',
            name: 'Logger creation',
            input: {},
            expectedOutput: { errors: [] }
          }
        ]
      },

      {
        name: 'Performance Monitor',
        description: 'Monitor page performance and provide optimization suggestions',
        category: 'optimization',
        implementation: {
          code: `
class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.startMonitoring();
  }
  
  startMonitoring() {
    // Monitor memory usage
    if ('memory' in performance) {
      this.metrics.memory = performance.memory;
    }
    
    // Monitor frame rate
    this.monitorFrameRate();
    
    // Monitor DOM size
    this.metrics.domElements = document.querySelectorAll('*').length;
    
    // Monitor load times
    if (performance.timing) {
      const timing = performance.timing;
      this.metrics.loadTime = timing.loadEventEnd - timing.navigationStart;
      this.metrics.domContentLoaded = timing.domContentLoadedEventEnd - timing.navigationStart;
    }
  }
  
  monitorFrameRate() {
    let frames = 0;
    let lastTime = performance.now();
    
    const countFrames = (currentTime) => {
      frames++;
      if (currentTime - lastTime >= 1000) {
        this.metrics.fps = frames;
        frames = 0;
        lastTime = currentTime;
      }
      requestAnimationFrame(countFrames);
    };
    
    requestAnimationFrame(countFrames);
  }
  
  getSuggestions() {
    const suggestions = [];
    
    if (this.metrics.domElements > 1000) {
      suggestions.push('Consider reducing DOM complexity');
    }
    
    if (this.metrics.fps < 30) {
      suggestions.push('Frame rate is low, optimize animations');
    }
    
    if (this.metrics.memory?.usedJSHeapSize > 50000000) {
      suggestions.push('High memory usage detected, check for memory leaks');
    }
    
    return suggestions;
  }
  
  getReport() {
    return {
      metrics: this.metrics,
      suggestions: this.getSuggestions(),
      timestamp: new Date()
    };
  }
}

const monitor = new PerformanceMonitor();
return monitor.getReport();
          `,
          language: 'javascript' as const
        },
        requirements: ['performance-api'],
        testCases: [
          {
            id: 'test-1',
            name: 'Performance report generation',
            input: {},
            expectedOutput: { metrics: {}, suggestions: [], timestamp: new Date() }
          }
        ]
      },

      {
        name: 'AI Entity Simulator',
        description: 'Simulate AI entities for testing and visualization',
        category: 'automation',
        implementation: {
          code: `
class AIEntitySimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas?.getContext('2d');
    this.entities = [];
    this.isRunning = false;
  }
  
  createEntity(type, position) {
    const entity = {
      id: 'entity-' + Date.now(),
      type: type,
      position: position,
      velocity: { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 },
      status: 'active',
      energy: 100,
      lastUpdate: Date.now()
    };
    
    this.entities.push(entity);
    return entity;
  }
  
  updateEntities() {
    const now = Date.now();
    
    this.entities.forEach(entity => {
      if (entity.status === 'active') {
        // Update position
        entity.position.x += entity.velocity.x;
        entity.position.y += entity.velocity.y;
        
        // Bounce off walls
        if (entity.position.x <= 0 || entity.position.x >= this.canvas.width) {
          entity.velocity.x *= -1;
        }
        if (entity.position.y <= 0 || entity.position.y >= this.canvas.height) {
          entity.velocity.y *= -1;
        }
        
        // Update energy
        entity.energy = Math.max(0, entity.energy - 0.1);
        if (entity.energy === 0) {
          entity.status = 'idle';
        }
        
        entity.lastUpdate = now;
      }
    });
  }
  
  render() {
    if (!this.ctx) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.entities.forEach(entity => {
      this.ctx.beginPath();
      this.ctx.arc(entity.position.x, entity.position.y, 10, 0, 2 * Math.PI);
      this.ctx.fillStyle = entity.status === 'active' ? '#10b981' : '#ef4444';
      this.ctx.fill();
      this.ctx.strokeStyle = '#ffffff';
      this.ctx.stroke();
      
      // Draw entity type
      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = '10px Arial';
      this.ctx.fillText(entity.type, entity.position.x - 15, entity.position.y + 20);
    });
  }
  
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    
    const animate = () => {
      if (!this.isRunning) return;
      
      this.updateEntities();
      this.render();
      requestAnimationFrame(animate);
    };
    
    animate();
  }
  
  stop() {
    this.isRunning = false;
  }
  
  addRandomEntities(count = 5) {
    const types = ['neural-network', 'decision-tree', 'learning-agent', 'classifier', 'optimizer'];
    
    for (let i = 0; i < count; i++) {
      this.createEntity(
        types[Math.floor(Math.random() * types.length)],
        {
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height
        }
      );
    }
  }
}

const simulator = new AIEntitySimulator(parameters.canvasId);
simulator.addRandomEntities(parameters.entityCount || 5);
simulator.start();

return {
  entityCount: simulator.entities.length,
  isRunning: simulator.isRunning
};
          `,
          language: 'javascript' as const
        },
        requirements: ['canvas-element', '2d-context'],
        testCases: [
          {
            id: 'test-1',
            name: 'Simulator creation',
            input: { canvasId: 'test-canvas', entityCount: 3 },
            expectedOutput: { entityCount: 3, isRunning: true }
          }
        ]
      }
    ];

    // Add templates to features if they don't exist
    const existingNames = features.map(f => f.name);
    const newTemplates = templates
      .filter(template => !existingNames.includes(template.name!))
      .map(template => this.createFeatureFromTemplate(template));
    
    if (newTemplates.length > 0) {
      setFeatures(prev => [...prev, ...newTemplates]);
      saveFeatures([...features, ...newTemplates]);
    }
  };

  const createFeatureFromTemplate = (template: Partial<CustomFeature>): CustomFeature => {
    return {
      id: `template-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: template.name!,
      description: template.description!,
      category: template.category!,
      implementation: template.implementation!,
      requirements: template.requirements || [],
      testCases: template.testCases || [],
      documentation: template.documentation || '',
      version: template.version || '1.0.0',
      author: 'System',
      isPublic: true,
      likes: 0,
      downloads: 0,
      created: new Date(),
      lastUpdated: new Date()
    };
  };

  const createFeature = () => {
    if (!newFeature.name || !newFeature.implementation?.code) {
      alert('Please provide at least a name and implementation code');
      return;
    }

    const feature: CustomFeature = {
      id: `feature-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: newFeature.name!,
      description: newFeature.description || '',
      category: newFeature.category || 'ui',
      implementation: newFeature.implementation!,
      requirements: newFeature.requirements || [],
      testCases: newFeature.testCases || [],
      documentation: newFeature.documentation || '',
      version: newFeature.version || '1.0.0',
      author: newFeature.author || 'User',
      isPublic: newFeature.isPublic !== false,
      likes: 0,
      downloads: 0,
      created: new Date(),
      lastUpdated: new Date()
    };

    setFeatures(prev => [...prev, feature]);
    saveFeatures([...features, feature]);
    
    // Reset form
    setNewFeature({
      name: '',
      description: '',
      category: 'ui',
      implementation: {
        code: '',
        language: 'javascript'
      },
      requirements: [],
      testCases: [],
      documentation: '',
      version: '1.0.0',
      author: 'User',
      isPublic: true
    });

    // Add to knowledge database
    if ((window as any).aiKnowledge) {
      (window as any).aiKnowledge.createCustomFeature(feature);
    }

    onFeatureCreated?.(feature);
    setActiveTab('browse');
  };

  const executeFeature = async (featureId: string, parameters?: any) => {
    const feature = features.find(f => f.id === featureId);
    if (!feature) return;

    setIsExecuting(true);
    
    try {
      // Create execution context
      const context = {
        parameters: parameters || {},
        console: {
          log: (...args: any[]) => console.log(`[${feature.name}]`, ...args),
          warn: (...args: any[]) => console.warn(`[${feature.name}]`, ...args),
          error: (...args: any[]) => console.error(`[${feature.name}]`, ...args)
        },
        document,
        window: {
          localStorage,
          sessionStorage,
          setTimeout,
          clearTimeout,
          setInterval,
          clearInterval,
          requestAnimationFrame,
          performance
        }
      };

      // Execute the feature
      const func = new Function('context', `
        const { parameters, console, document, window } = context;
        ${feature.implementation.code}
      `);

      const result = func(context);
      
      // Update download count
      feature.downloads++;
      setFeatures(prev => prev.map(f => f.id === featureId ? feature : f));
      saveFeatures(features.map(f => f.id === featureId ? feature : f));
      
      onFeatureExecuted?.(featureId, result);
      
      return result;
    } catch (error) {
      console.error(`Error executing feature ${feature.name}:`, error);
      throw error;
    } finally {
      setIsExecuting(false);
    }
  };

  const testFeature = async (featureId: string) => {
    const feature = features.find(f => f.id === featureId);
    if (!feature) return;

    const results = [];
    let passed = 0;
    let failed = 0;

    for (const testCase of feature.testCases) {
      try {
        const result = await executeFeature(featureId, testCase.input);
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

    setTestResults({ featureId, passed, failed, results });
  };

  const addTestCase = () => {
    const testCase: TestCase = {
      id: `test-${Date.now()}`,
      name: 'New Test Case',
      input: {},
      expectedOutput: null
    };

    setNewFeature(prev => ({
      ...prev,
      testCases: [...(prev.testCases || []), testCase]
    }));
  };

  const addRequirement = (requirement: string) => {
    if (!requirement.trim()) return;
    
    setNewFeature(prev => ({
      ...prev,
      requirements: [...(prev.requirements || []), requirement.trim()]
    }));
  };

  const filteredFeatures = features.filter(feature => {
    const matchesSearch = feature.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         feature.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || feature.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ui': return <Eye className="w-4 h-4" />;
      case 'automation': return <Cog className="w-4 h-4" />;
      case 'analysis': return <Search className="w-4 h-4" />;
      case 'integration': return <Zap className="w-4 h-4" />;
      case 'optimization': return <Lightbulb className="w-4 h-4" />;
      default: return <Code className="w-4 h-4" />;
    }
  };

  const exportFeatures = () => {
    const exportData = {
      features: features.filter(f => f.isPublic),
      exportedAt: new Date().toISOString(),
      version: '1.0.0'
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom-features-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importFeatures = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importData = JSON.parse(e.target?.result as string);
        if (importData.features) {
          const importedFeatures = importData.features.map((f: any) => ({
            ...f,
            id: `imported-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            created: new Date(f.created),
            lastUpdated: new Date(f.lastUpdated),
            author: f.author + ' (imported)'
          }));
          
          setFeatures(prev => [...prev, ...importedFeatures]);
          saveFeatures([...features, ...importedFeatures]);
          
          alert(`Imported ${importedFeatures.length} features successfully!`);
        }
      } catch (error) {
        alert('Error importing features: Invalid file format');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-6 h-6" />
          Custom Feature Creator
          <Badge variant="outline" className="ml-auto">
            {features.length} Features
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b">
          {[
            { id: 'create', label: 'Create', icon: Plus },
            { id: 'browse', label: 'Browse', icon: Eye },
            { id: 'test', label: 'Test', icon: TestTube },
            { id: 'templates', label: 'Templates', icon: Code }
          ].map(tab => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(tab.id as any)}
              className="flex items-center gap-2"
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Create Tab */}
        {activeTab === 'create' && (
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Feature Name</label>
                  <Input
                    value={newFeature.name}
                    onChange={(e) => setNewFeature(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Auto Canvas Resizer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={newFeature.category}
                    onChange={(e) => setNewFeature(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="ui">UI Enhancement</option>
                    <option value="automation">Automation</option>
                    <option value="analysis">Analysis</option>
                    <option value="integration">Integration</option>
                    <option value="optimization">Optimization</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <Textarea
                  value={newFeature.description}
                  onChange={(e) => setNewFeature(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this feature does and how it helps..."
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Implementation Code</label>
                <Textarea
                  value={newFeature.implementation?.code}
                  onChange={(e) => setNewFeature(prev => ({
                    ...prev,
                    implementation: { ...prev.implementation, code: e.target.value } as any
                  }))}
                  placeholder="Enter your JavaScript code here..."
                  rows={12}
                  className="font-mono text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Language</label>
                  <select
                    value={newFeature.implementation?.language}
                    onChange={(e) => setNewFeature(prev => ({
                      ...prev,
                      implementation: { ...prev.implementation, language: e.target.value } as any
                    }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="css">CSS</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Version</label>
                  <Input
                    value={newFeature.version}
                    onChange={(e) => setNewFeature(prev => ({ ...prev, version: e.target.value }))}
                    placeholder="1.0.0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Requirements</label>
                <div className="flex gap-2 mb-2">
                  <Input
                    placeholder="Add requirement (e.g., canvas-element)"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addRequirement((e.target as HTMLInputElement).value);
                        (e.target as HTMLInputElement).value = '';
                      }
                    }}
                  />
                  <Button
                    size="sm"
                    onClick={(e) => {
                      const input = (e.currentTarget.previousElementSibling as HTMLInputElement);
                      addRequirement(input.value);
                      input.value = '';
                    }}
                  >
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newFeature.requirements?.map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {req}
                      <button
                        onClick={() => setNewFeature(prev => ({
                          ...prev,
                          requirements: prev.requirements?.filter((_, i) => i !== index)
                        }))}
                        className="ml-1 text-red-500"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Test Cases</label>
                <Button size="sm" onClick={addTestCase} className="mb-2">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Test Case
                </Button>
                {newFeature.testCases?.map((testCase, index) => (
                  <div key={testCase.id} className="border rounded p-3 mb-2">
                    <Input
                      value={testCase.name}
                      onChange={(e) => setNewFeature(prev => ({
                        ...prev,
                        testCases: prev.testCases?.map((tc, i) => 
                          i === index ? { ...tc, name: e.target.value } : tc
                        )
                      }))}
                      placeholder="Test case name"
                      className="mb-2"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Textarea
                        value={JSON.stringify(testCase.input, null, 2)}
                        onChange={(e) => {
                          try {
                            const input = JSON.parse(e.target.value);
                            setNewFeature(prev => ({
                              ...prev,
                              testCases: prev.testCases?.map((tc, i) => 
                                i === index ? { ...tc, input } : tc
                              )
                            }));
                          } catch {}
                        }}
                        placeholder="Input (JSON)"
                        rows={3}
                      />
                      <Textarea
                        value={JSON.stringify(testCase.expectedOutput, null, 2)}
                        onChange={(e) => {
                          try {
                            const expectedOutput = JSON.parse(e.target.value);
                            setNewFeature(prev => ({
                              ...prev,
                              testCases: prev.testCases?.map((tc, i) => 
                                i === index ? { ...tc, expectedOutput } : tc
                              )
                            }));
                          } catch {}
                        }}
                        placeholder="Expected Output (JSON)"
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button onClick={createFeature} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Create Feature
              </Button>
            </div>
          </div>
        )}

        {/* Browse Tab */}
        {activeTab === 'browse' && (
          <div className="space-y-4">
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search features..."
                  className="w-full"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="p-2 border rounded"
              >
                <option value="all">All Categories</option>
                <option value="ui">UI Enhancement</option>
                <option value="automation">Automation</option>
                <option value="analysis">Analysis</option>
                <option value="integration">Integration</option>
                <option value="optimization">Optimization</option>
              </select>
              <Button onClick={exportFeatures} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <label className="cursor-pointer">
                <Button variant="outline" asChild>
                  <span>
                    <Upload className="w-4 h-4 mr-2" />
                    Import
                  </span>
                </Button>
                <input
                  type="file"
                  accept=".json"
                  onChange={importFeatures}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid gap-4">
              {filteredFeatures.map(feature => (
                <Card key={feature.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getCategoryIcon(feature.category)}
                          <h3 className="font-semibold">{feature.name}</h3>
                          <Badge variant="outline">{feature.category}</Badge>
                          <Badge variant="outline">{feature.version}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                        <div className="flex gap-2 text-xs text-gray-500">
                          <span>👤 {feature.author}</span>
                          <span>📥 {feature.downloads} downloads</span>
                          <span>⭐ {feature.likes} likes</span>
                          <span>📅 {feature.created.toLocaleDateString()}</span>
                        </div>
                        {feature.requirements.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {feature.requirements.slice(0, 3).map((req, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {req}
                              </Badge>
                            ))}
                            {feature.requirements.length > 3 && (
                              <Badge variant="secondary" className="text-xs">
                                +{feature.requirements.length - 3} more
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => executeFeature(feature.id)}
                          disabled={isExecuting}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => testFeature(feature.id)}
                        >
                          <TestTube className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingFeature(feature)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Test Tab */}
        {activeTab === 'test' && (
          <div className="space-y-4">
            {testResults ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TestTube className="w-5 h-5" />
                    Test Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 mb-4">
                    <Badge className="bg-green-500">
                      ✓ {testResults.passed} Passed
                    </Badge>
                    <Badge className="bg-red-500">
                      ✗ {testResults.failed} Failed
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    {testResults.results.map((result: any, index: number) => (
                      <div
                        key={index}
                        className={`p-3 rounded border ${
                          result.passed ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {result.passed ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500" />
                          )}
                          <span className="font-medium">{result.testCase}</span>
                        </div>
                        {!result.passed && (
                          <div className="text-sm">
                            {result.error ? (
                              <p className="text-red-600">Error: {result.error}</p>
                            ) : (
                              <>
                                <p className="text-gray-600">Expected: {JSON.stringify(result.expected)}</p>
                                <p className="text-gray-600">Actual: {JSON.stringify(result.actual)}</p>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <Button
                    onClick={() => setTestResults(null)}
                    variant="outline"
                    className="mt-4"
                  >
                    Clear Results
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <TestTube className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No test results yet. Run tests from the Browse tab to see results here.</p>
              </div>
            )}
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Pre-built feature templates to help you get started. Click "Use Template" to customize and create your own version.
            </p>
            
            <div className="grid gap-4">
              {features.filter(f => f.author === 'System').map(template => (
                <Card key={template.id} className="border-l-4 border-l-purple-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getCategoryIcon(template.category)}
                          <h3 className="font-semibold">{template.name}</h3>
                          <Badge variant="outline" className="bg-purple-100">Template</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                        <div className="flex gap-2 text-xs text-gray-500">
                          <span>📦 {template.category}</span>
                          <span>🔧 {template.requirements.length} requirements</span>
                          <span>🧪 {template.testCases.length} tests</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            setNewFeature({
                              ...template,
                              name: template.name + ' (Copy)',
                              author: 'User'
                            });
                            setActiveTab('create');
                          }}
                        >
                          Use Template
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => executeFeature(template.id)}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CustomFeatureCreator;
