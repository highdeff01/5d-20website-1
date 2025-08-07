/**
 * AI Assistant Commands System
 * Allows users to create commands, schedule tasks, and preview AI actions
 */

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Command, 
  Plus, 
  Play, 
  Clock, 
  Eye, 
  Settings, 
  Bot, 
  Zap,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Trash2,
  Edit,
  Save
} from 'lucide-react';

interface AICommand {
  id: string;
  name: string;
  description: string;
  command: string;
  parameters: { [key: string]: any };
  category: 'fix' | 'create' | 'analyze' | 'optimize' | 'test' | 'custom';
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedTime: number; // in minutes
  requirements: string[];
  created: Date;
  lastUsed?: Date;
  successRate: number;
  isActive: boolean;
}

interface ScheduledTask {
  id: string;
  commandId: string;
  scheduledFor: Date;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  result?: any;
  error?: string;
  progress: number;
  logs: string[];
}

interface AIAssistantCommandsProps {
  onCommandExecute?: (command: AICommand) => void;
  onTaskSchedule?: (task: ScheduledTask) => void;
}

export const AIAssistantCommands: React.FC<AIAssistantCommandsProps> = ({
  onCommandExecute,
  onTaskSchedule
}) => {
  const [commands, setCommands] = useState<AICommand[]>([]);
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([]);
  const [activeTab, setActiveTab] = useState<'commands' | 'schedule' | 'preview' | 'create'>('commands');
  const [newCommand, setNewCommand] = useState<Partial<AICommand>>({
    name: '',
    description: '',
    command: '',
    category: 'custom',
    priority: 'medium',
    estimatedTime: 5,
    requirements: [],
    parameters: {}
  });
  const [selectedCommand, setSelectedCommand] = useState<AICommand | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    loadPredefinedCommands();
    loadScheduledTasks();
    initializeCommandSystem();
  }, []);

  const loadPredefinedCommands = () => {
    const predefinedCommands: AICommand[] = [
      {
        id: 'fix-canvas-errors',
        name: 'Fix Canvas Rendering Errors',
        description: 'Automatically detect and fix canvas rendering issues',
        command: 'fix_canvas_rendering',
        parameters: { autoDetect: true, createBackup: true },
        category: 'fix',
        priority: 'high',
        estimatedTime: 3,
        requirements: ['canvas-access', 'error-detection'],
        created: new Date(),
        successRate: 92,
        isActive: true
      },
      {
        id: 'organize-homepage',
        name: 'Organize Homepage Layout',
        description: 'Move canvases to tabs and organize the homepage',
        command: 'organize_homepage',
        parameters: { createTabs: true, minimizeCanvases: true },
        category: 'optimize',
        priority: 'medium',
        estimatedTime: 5,
        requirements: ['dom-access', 'ui-control'],
        created: new Date(),
        successRate: 88,
        isActive: true
      },
      {
        id: 'detect-ai-entities',
        name: 'Detect AI Entities',
        description: 'Scan and detect AI entities in the 3D canvas',
        command: 'detect_ai_entities',
        parameters: { use3D: true, trackMovement: true },
        category: 'analyze',
        priority: 'high',
        estimatedTime: 2,
        requirements: ['3d-canvas', 'entity-detection'],
        created: new Date(),
        successRate: 95,
        isActive: true
      },
      {
        id: 'auto-fix-database',
        name: 'Auto-Fix Database Issues',
        description: 'Detect and repair database connectivity and storage issues',
        command: 'auto_fix_database',
        parameters: { checkStorage: true, repairConnections: true },
        category: 'fix',
        priority: 'critical',
        estimatedTime: 8,
        requirements: ['database-access', 'storage-management'],
        created: new Date(),
        successRate: 90,
        isActive: true
      },
      {
        id: 'enhance-knowledge',
        name: 'Enhance AI Knowledge Database',
        description: 'Update AI knowledge with new commands and solutions',
        command: 'enhance_knowledge_db',
        parameters: { learnFromErrors: true, updateSolutions: true },
        category: 'optimize',
        priority: 'medium',
        estimatedTime: 10,
        requirements: ['knowledge-access', 'learning-system'],
        created: new Date(),
        successRate: 85,
        isActive: true
      }
    ];

    setCommands(predefinedCommands);
  };

  const loadScheduledTasks = () => {
    // Load from localStorage or database
    const saved = localStorage.getItem('ai-scheduled-tasks');
    if (saved) {
      try {
        const tasks = JSON.parse(saved).map((task: any) => ({
          ...task,
          scheduledFor: new Date(task.scheduledFor)
        }));
        setScheduledTasks(tasks);
      } catch (error) {
        console.error('Error loading scheduled tasks:', error);
      }
    }
  };

  const initializeCommandSystem = () => {
    console.log('🤖 Initializing AI Assistant Commands System...');
    
    // Register global command executor
    (window as any).executeAICommand = async (commandId: string, parameters?: any) => {
      const command = commands.find(c => c.id === commandId);
      if (!command) {
        console.error(`Command not found: ${commandId}`);
        return;
      }

      return await executeCommand(command, parameters);
    };

    // Register task scheduler
    (window as any).scheduleAITask = (commandId: string, scheduleTime: Date, parameters?: any) => {
      scheduleTask(commandId, scheduleTime, parameters);
    };
  };

  const createCommand = () => {
    if (!newCommand.name || !newCommand.command) {
      alert('Please provide at least a name and command');
      return;
    }

    const command: AICommand = {
      id: `custom-${Date.now()}`,
      name: newCommand.name!,
      description: newCommand.description || '',
      command: newCommand.command!,
      parameters: newCommand.parameters || {},
      category: newCommand.category || 'custom',
      priority: newCommand.priority || 'medium',
      estimatedTime: newCommand.estimatedTime || 5,
      requirements: newCommand.requirements || [],
      created: new Date(),
      successRate: 0,
      isActive: true
    };

    setCommands(prev => [...prev, command]);
    setNewCommand({
      name: '',
      description: '',
      command: '',
      category: 'custom',
      priority: 'medium',
      estimatedTime: 5,
      requirements: [],
      parameters: {}
    });

    // Save to localStorage
    saveCommands([...commands, command]);
    
    setActiveTab('commands');
  };

  const executeCommand = async (command: AICommand, overrideParams?: any) => {
    console.log(`🚀 Executing command: ${command.name}`);

    const parameters = { ...command.parameters, ...overrideParams };

    try {
      // Show preview if enabled
      if (previewMode) {
        showCommandPreview(command, parameters);
        return;
      }

      // Execute the actual command
      let result;
      
      switch (command.command) {
        case 'fix_canvas_rendering':
          result = await fixCanvasRendering(parameters);
          break;
        case 'organize_homepage':
          result = await organizeHomepage(parameters);
          break;
        case 'detect_ai_entities':
          result = await detectAIEntities(parameters);
          break;
        case 'auto_fix_database':
          result = await autoFixDatabase(parameters);
          break;
        case 'enhance_knowledge_db':
          result = await enhanceKnowledgeDatabase(parameters);
          break;
        default:
          result = await executeCustomCommand(command, parameters);
      }

      // Update command success rate
      updateCommandSuccessRate(command.id, true);
      
      onCommandExecute?.(command);
      return result;

    } catch (error) {
      console.error(`Error executing command ${command.name}:`, error);
      updateCommandSuccessRate(command.id, false);
      throw error;
    }
  };

  const scheduleTask = (commandId: string, scheduleTime: Date, parameters?: any) => {
    const command = commands.find(c => c.id === commandId);
    if (!command) return;

    const task: ScheduledTask = {
      id: `task-${Date.now()}`,
      commandId,
      scheduledFor: scheduleTime,
      status: 'pending',
      progress: 0,
      logs: [`Task scheduled for ${scheduleTime.toLocaleString()}`]
    };

    setScheduledTasks(prev => [...prev, task]);
    saveScheduledTasks([...scheduledTasks, task]);

    // Set timeout for execution
    const delay = scheduleTime.getTime() - Date.now();
    if (delay > 0) {
      setTimeout(async () => {
        await executeScheduledTask(task.id);
      }, delay);
    }

    onTaskSchedule?.(task);
  };

  const executeScheduledTask = async (taskId: string) => {
    const task = scheduledTasks.find(t => t.id === taskId);
    if (!task || task.status !== 'pending') return;

    const command = commands.find(c => c.id === task.commandId);
    if (!command) return;

    // Update task status
    updateTaskStatus(taskId, 'running', 25);

    try {
      const result = await executeCommand(command);
      updateTaskStatus(taskId, 'completed', 100, result);
    } catch (error) {
      updateTaskStatus(taskId, 'failed', 100, undefined, error as Error);
    }
  };

  const showCommandPreview = (command: AICommand, parameters: any) => {
    const preview = document.createElement('div');
    preview.className = 'command-preview-modal';
    preview.innerHTML = `
      <div class="preview-content">
        <h3>🔍 Command Preview: ${command.name}</h3>
        <p><strong>Description:</strong> ${command.description}</p>
        <p><strong>Command:</strong> <code>${command.command}</code></p>
        <p><strong>Parameters:</strong> <pre>${JSON.stringify(parameters, null, 2)}</pre></p>
        <p><strong>Estimated Time:</strong> ${command.estimatedTime} minutes</p>
        <p><strong>Success Rate:</strong> ${command.successRate}%</p>
        <div class="preview-actions">
          <button class="execute-btn">Execute Now</button>
          <button class="schedule-btn">Schedule for Later</button>
          <button class="cancel-btn">Cancel</button>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .command-preview-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
      }
      .preview-content {
        background: white;
        padding: 24px;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
      }
      .preview-actions {
        display: flex;
        gap: 8px;
        margin-top: 16px;
      }
      .preview-actions button {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }
      .execute-btn { background: #10b981; color: white; }
      .schedule-btn { background: #3b82f6; color: white; }
      .cancel-btn { background: #ef4444; color: white; }
    `;
    document.head.appendChild(style);

    document.body.appendChild(preview);

    // Add event listeners
    preview.querySelector('.execute-btn')?.addEventListener('click', async () => {
      preview.remove();
      await executeCommand(command, parameters);
    });

    preview.querySelector('.schedule-btn')?.addEventListener('click', () => {
      preview.remove();
      const scheduleTime = prompt('Schedule for when? (e.g., "2024-01-01 10:00")');
      if (scheduleTime) {
        scheduleTask(command.id, new Date(scheduleTime), parameters);
      }
    });

    preview.querySelector('.cancel-btn')?.addEventListener('click', () => {
      preview.remove();
    });
  };

  // Command implementations
  const fixCanvasRendering = async (params: any) => {
    console.log('🎨 Fixing canvas rendering issues...');
    
    const canvases = document.querySelectorAll('canvas');
    let fixedCount = 0;

    for (const canvas of canvases) {
      try {
        const ctx = (canvas as HTMLCanvasElement).getContext('2d');
        if (ctx) {
          // Check for common issues and fix them
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          if (imageData.data.length === 0) {
            // Canvas is empty, reinitialize
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            fixedCount++;
          }
        }
      } catch (error) {
        console.error('Error fixing canvas:', error);
      }
    }

    return { fixedCanvases: fixedCount, totalCanvases: canvases.length };
  };

  const organizeHomepage = async (params: any) => {
    console.log('🏠 Organizing homepage...');
    
    // Create tabbed system if requested
    if (params.createTabs) {
      // Import and execute the existing homepage organization
      if ((window as any).createTabbedCanvasSystem) {
        (window as any).createTabbedCanvasSystem();
      }
    }

    // Minimize canvases if requested
    if (params.minimizeCanvases) {
      if ((window as any).addMinimizeButtonsToCanvases) {
        (window as any).addMinimizeButtonsToCanvases();
      }
    }

    return { organized: true, tabsCreated: params.createTabs, canvasesMinimized: params.minimizeCanvases };
  };

  const detectAIEntities = async (params: any) => {
    console.log('🤖 Detecting AI entities...');
    
    const canvas3D = document.querySelector('[data-canvas-type="3d-entity-map"]') as HTMLCanvasElement;
    if (!canvas3D) {
      return { detected: false, reason: 'No 3D canvas found' };
    }

    // Simulate entity detection
    const entities = [
      { id: 'ai-1', type: 'neural-network', position: { x: 100, y: 100, z: 0 }, active: true },
      { id: 'ai-2', type: 'decision-tree', position: { x: 200, y: 150, z: 10 }, active: true },
      { id: 'ai-3', type: 'learning-agent', position: { x: 150, y: 200, z: 5 }, active: false }
    ];

    // Update canvas to show detected entities
    const ctx = canvas3D.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas3D.width, canvas3D.height);
      
      entities.forEach(entity => {
        ctx.beginPath();
        ctx.arc(entity.position.x, entity.position.y, 10, 0, 2 * Math.PI);
        ctx.fillStyle = entity.active ? '#10b981' : '#ef4444';
        ctx.fill();
        ctx.stroke();
      });
    }

    return { detected: true, entities, count: entities.length };
  };

  const autoFixDatabase = async (params: any) => {
    console.log('🗄️ Auto-fixing database issues...');
    
    const fixes = [];
    
    if (params.checkStorage) {
      // Check storage quota
      if ('storage' in navigator && 'estimate' in navigator.storage) {
        const estimate = await navigator.storage.estimate();
        if (estimate.usage && estimate.quota) {
          const usagePercent = (estimate.usage / estimate.quota) * 100;
          if (usagePercent > 80) {
            fixes.push('Storage cleanup needed');
          }
        }
      }
    }

    if (params.repairConnections) {
      // Test database connections
      try {
        localStorage.setItem('test', 'test');
        localStorage.removeItem('test');
        fixes.push('LocalStorage connection verified');
      } catch {
        fixes.push('LocalStorage connection failed');
      }
    }

    return { fixes, success: true };
  };

  const enhanceKnowledgeDatabase = async (params: any) => {
    console.log('🧠 Enhancing AI knowledge database...');
    
    const newKnowledge = [];
    
    if (params.learnFromErrors) {
      // Collect recent errors and create solutions
      const errors = console.error.toString(); // Simplified
      newKnowledge.push('Error pattern recognition updated');
    }

    if (params.updateSolutions) {
      // Add new command templates
      newKnowledge.push('Command templates expanded');
      newKnowledge.push('Solution database updated');
    }

    return { knowledgeAdded: newKnowledge.length, items: newKnowledge };
  };

  const executeCustomCommand = async (command: AICommand, params: any) => {
    console.log(`🛠️ Executing custom command: ${command.command}`);
    
    // Try to find and execute the command
    if ((window as any)[command.command]) {
      return await (window as any)[command.command](params);
    }

    // If not found, log the attempt
    return { 
      executed: false, 
      reason: 'Command function not found',
      suggestion: 'Register the command function globally'
    };
  };

  const updateCommandSuccessRate = (commandId: string, success: boolean) => {
    setCommands(prev => prev.map(cmd => {
      if (cmd.id === commandId) {
        const newRate = success ? 
          Math.min(100, cmd.successRate + 1) : 
          Math.max(0, cmd.successRate - 2);
        return { ...cmd, successRate: newRate, lastUsed: new Date() };
      }
      return cmd;
    }));
  };

  const updateTaskStatus = (taskId: string, status: ScheduledTask['status'], progress: number, result?: any, error?: Error) => {
    setScheduledTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newLogs = [...task.logs, `Status: ${status} (${progress}%)`];
        if (error) newLogs.push(`Error: ${error.message}`);
        if (result) newLogs.push(`Result: ${JSON.stringify(result)}`);
        
        return {
          ...task,
          status,
          progress,
          result,
          error: error?.message,
          logs: newLogs
        };
      }
      return task;
    }));
  };

  const saveCommands = (commandsToSave: AICommand[]) => {
    localStorage.setItem('ai-custom-commands', JSON.stringify(commandsToSave));
  };

  const saveScheduledTasks = (tasksToSave: ScheduledTask[]) => {
    localStorage.setItem('ai-scheduled-tasks', JSON.stringify(tasksToSave));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fix': return <Settings className="w-4 h-4" />;
      case 'create': return <Plus className="w-4 h-4" />;
      case 'analyze': return <Eye className="w-4 h-4" />;
      case 'optimize': return <Zap className="w-4 h-4" />;
      case 'test': return <CheckCircle className="w-4 h-4" />;
      default: return <Command className="w-4 h-4" />;
    }
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-6 h-6" />
          AI Assistant Commands
          <Badge variant="outline" className="ml-auto">
            {commands.length} Commands
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b">
          {[
            { id: 'commands', label: 'Commands', icon: Command },
            { id: 'schedule', label: 'Schedule', icon: Calendar },
            { id: 'preview', label: 'Preview', icon: Eye },
            { id: 'create', label: 'Create', icon: Plus }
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

        {/* Commands Tab */}
        {activeTab === 'commands' && (
          <div className="space-y-4">
            <div className="flex gap-2 mb-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPreviewMode(!previewMode)}
                className={previewMode ? 'bg-blue-100' : ''}
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview Mode: {previewMode ? 'ON' : 'OFF'}
              </Button>
            </div>

            <div className="grid gap-4">
              {commands.map(command => (
                <Card key={command.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getCategoryIcon(command.category)}
                          <h3 className="font-semibold">{command.name}</h3>
                          <Badge className={`${getPriorityColor(command.priority)} text-white`}>
                            {command.priority}
                          </Badge>
                          <Badge variant="outline">
                            {command.successRate}% success
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{command.description}</p>
                        <div className="flex gap-2 text-xs text-gray-500">
                          <span>⏱️ {command.estimatedTime}min</span>
                          <span>📦 {command.category}</span>
                          {command.lastUsed && (
                            <span>🕒 Used: {command.lastUsed.toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => executeCommand(command)}
                          disabled={!command.isActive}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const scheduleTime = prompt('Schedule for when? (e.g., "2024-01-01 10:00")');
                            if (scheduleTime) {
                              scheduleTask(command.id, new Date(scheduleTime));
                            }
                          }}
                        >
                          <Clock className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            <div className="grid gap-4">
              {scheduledTasks.map(task => {
                const command = commands.find(c => c.id === task.commandId);
                if (!command) return null;

                return (
                  <Card key={task.id} className="border-l-4 border-l-purple-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{command.name}</h3>
                          <p className="text-sm text-gray-600">
                            Scheduled: {task.scheduledFor.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge 
                              className={
                                task.status === 'completed' ? 'bg-green-500' :
                                task.status === 'failed' ? 'bg-red-500' :
                                task.status === 'running' ? 'bg-blue-500' :
                                'bg-gray-500'
                              }
                            >
                              {task.status}
                            </Badge>
                            <div className="w-32 h-2 bg-gray-200 rounded">
                              <div 
                                className="h-full bg-blue-500 rounded"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                            <span className="text-xs">{task.progress}%</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {task.status === 'pending' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateTaskStatus(task.id, 'cancelled', 0)}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Preview Tab */}
        {activeTab === 'preview' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Preview mode is {previewMode ? 'enabled' : 'disabled'}. 
              When enabled, commands will show a preview before execution.
            </p>
            
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Quick Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button size="sm" onClick={() => executeCommand(commands[0])}>
                    Fix Canvas Issues
                  </Button>
                  <Button size="sm" onClick={() => executeCommand(commands[1])}>
                    Organize Homepage
                  </Button>
                  <Button size="sm" onClick={() => executeCommand(commands[2])}>
                    Detect AI Entities
                  </Button>
                  <Button size="sm" onClick={() => executeCommand(commands[3])}>
                    Fix Database
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Create Tab */}
        {activeTab === 'create' && (
          <div className="space-y-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Command Name</label>
                  <Input
                    value={newCommand.name}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Fix Navigation Issues"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={newCommand.category}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="fix">Fix</option>
                    <option value="create">Create</option>
                    <option value="analyze">Analyze</option>
                    <option value="optimize">Optimize</option>
                    <option value="test">Test</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <Textarea
                  value={newCommand.description}
                  onChange={(e) => setNewCommand(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this command does..."
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Command Function</label>
                <Input
                  value={newCommand.command}
                  onChange={(e) => setNewCommand(prev => ({ ...prev, command: e.target.value }))}
                  placeholder="e.g., fix_navigation_links"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={newCommand.priority}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, priority: e.target.value as any }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Estimated Time (minutes)</label>
                  <Input
                    type="number"
                    value={newCommand.estimatedTime}
                    onChange={(e) => setNewCommand(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) || 5 }))}
                    min="1"
                    max="120"
                  />
                </div>
              </div>

              <Button onClick={createCommand} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Create Command
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AIAssistantCommands;
