import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Activity,
  Eye,
  Settings,
  BarChart3,
  Zap,
  Brain,
  Target,
  Layers,
  Code,
  Sparkles
} from "lucide-react";
import EnhancedCanvasMinimizer from "@/components/EnhancedCanvasMinimizer";
import AIAssistantCommands from "@/components/AIAssistantCommands";
import CustomFeatureCreator from "@/components/CustomFeatureCreator";
import { EnhancedTaskDashboard } from "@/components/EnhancedTaskDashboard";
import { ReverseThinkingControls } from "@/components/ReverseThinkingControls";
import ComprehensiveAIControlCenter from "@/components/ComprehensiveAIControlCenter";

const CanvasControlCenter = () => {
  const [activeCanvas, setActiveCanvas] = useState("main");
  const [isMonitoring, setIsMonitoring] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Palette className="h-10 w-10 text-blue-400" />
            Canvas Control Center
          </h1>
          <p className="text-slate-300">Monitor and control all AI canvas operations</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:grid-cols-10 bg-slate-800 text-xs">
            <TabsTrigger value="overview" className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="canvas-viewer" className="flex items-center gap-1">
              <Palette className="h-3 w-3" />
              <span className="hidden sm:inline">Viewer</span>
            </TabsTrigger>
            <TabsTrigger value="minimizer" className="flex items-center gap-1">
              <Layers className="h-3 w-3" />
              <span className="hidden sm:inline">Minimizer</span>
            </TabsTrigger>
            <TabsTrigger value="anomaly-detection" className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              <span className="hidden sm:inline">Anomaly</span>
            </TabsTrigger>
            <TabsTrigger value="movement-tracking" className="flex items-center gap-1">
              <Activity className="h-3 w-3" />
              <span className="hidden sm:inline">Movement</span>
            </TabsTrigger>
            <TabsTrigger value="commands" className="flex items-center gap-1">
              <Code className="h-3 w-3" />
              <span className="hidden sm:inline">Commands</span>
            </TabsTrigger>
            <TabsTrigger value="creator" className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              <span className="hidden sm:inline">Creator</span>
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center gap-1">
              <Brain className="h-3 w-3" />
              <span className="hidden sm:inline">Tasks</span>
            </TabsTrigger>
            <TabsTrigger value="control-center" className="flex items-center gap-1">
              <Zap className="h-3 w-3" />
              <span className="hidden sm:inline">Control</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-1">
              <Settings className="h-3 w-3" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-400">
                    <Zap className="h-5 w-5" />
                    Canvas Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="bg-green-900 text-green-300 border-green-600">
                      Active
                    </Badge>
                    <p className="text-sm text-slate-300">3 canvas instances running</p>
                    <p className="text-sm text-slate-300">Last update: 2s ago</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-400">
                    <Brain className="h-5 w-5" />
                    AI Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="bg-blue-900 text-blue-300 border-blue-600">
                      Monitoring
                    </Badge>
                    <p className="text-sm text-slate-300">47 anomalies detected</p>
                    <p className="text-sm text-slate-300">Last scan: 1s ago</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-400">
                    <Layers className="h-5 w-5" />
                    Movement Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="outline" className="bg-purple-900 text-purple-300 border-purple-600">
                      Tracking
                    </Badge>
                    <p className="text-sm text-slate-300">15 patterns identified</p>
                    <p className="text-sm text-slate-300">Spiral prevention: ON</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Canvas Interaction Tools</CardTitle>
                <CardDescription>Direct canvas manipulation and testing tools</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="bg-slate-700 border-slate-600 hover:bg-slate-600"
                    onClick={() => setIsMonitoring(!isMonitoring)}
                  >
                    {isMonitoring ? "Stop" : "Start"} Monitoring
                  </Button>
                  <Button variant="outline" className="bg-slate-700 border-slate-600 hover:bg-slate-600">
                    Clear Canvas
                  </Button>
                  <Button variant="outline" className="bg-slate-700 border-slate-600 hover:bg-slate-600">
                    Reset Entities
                  </Button>
                  <Button variant="outline" className="bg-slate-700 border-slate-600 hover:bg-slate-600">
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="canvas-viewer" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Enhanced Canvas Viewer</CardTitle>
                <CardDescription>Real-time canvas visualization with anomaly detection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 border border-slate-600 rounded-lg p-4 min-h-96">
                  <div className="flex items-center justify-center h-80 text-slate-400">
                    Canvas visualization will be rendered here
                    <br />
                    <span className="text-sm">Connect enhanced canvas viewer component</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="anomaly-detection" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Anomaly Detection System</CardTitle>
                <CardDescription>AI-powered detection of unusual patterns and behaviors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Recent Anomalies</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Spiral pattern detected</span>
                          <Badge variant="destructive" className="text-xs">High</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Rapid movement anomaly</span>
                          <Badge variant="outline" className="text-xs bg-yellow-900 text-yellow-300">Medium</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Unusual entity behavior</span>
                          <Badge variant="outline" className="text-xs bg-blue-900 text-blue-300">Low</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Detection Settings</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Sensitivity Level</span>
                          <span className="text-blue-400">High</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Spiral Prevention</span>
                          <span className="text-green-400">Enabled</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Auto-fix Mode</span>
                          <span className="text-green-400">Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="movement-tracking" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Movement Tracking Analysis</CardTitle>
                <CardDescription>Track and analyze movement patterns in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                    <h4 className="font-semibold mb-4">Movement Patterns</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Linear Movement</span>
                        <div className="w-24 bg-slate-700 rounded-full h-2">
                          <div className="bg-green-400 h-2 rounded-full" style={{width: '65%'}}></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Circular Movement</span>
                        <div className="w-24 bg-slate-700 rounded-full h-2">
                          <div className="bg-blue-400 h-2 rounded-full" style={{width: '25%'}}></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Random Movement</span>
                        <div className="w-24 bg-slate-700 rounded-full h-2">
                          <div className="bg-purple-400 h-2 rounded-full" style={{width: '10%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                    <h4 className="font-semibold mb-4">Real-time Data</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Active Entities:</span>
                        <span className="text-blue-400">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Movement Speed:</span>
                        <span className="text-green-400">Normal</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pattern Complexity:</span>
                        <span className="text-yellow-400">Medium</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Anomaly Score:</span>
                        <span className="text-red-400">0.23</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Canvas performance and system health metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-green-400">System Health</h4>
                    <div className="text-2xl font-bold text-green-400 mb-1">98.5%</div>
                    <p className="text-xs text-slate-400">Overall system uptime</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-blue-400">Processing Speed</h4>
                    <div className="text-2xl font-bold text-blue-400 mb-1">45ms</div>
                    <p className="text-xs text-slate-400">Average response time</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-600 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-purple-400">Error Rate</h4>
                    <div className="text-2xl font-bold text-purple-400 mb-1">0.02%</div>
                    <p className="text-xs text-slate-400">Error occurrence rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

            <TabsContent value="minimizer" className="space-y-6">
            <EnhancedCanvasMinimizer />
          </TabsContent>

          <TabsContent value="commands" className="space-y-6">
            <AIAssistantCommands />
          </TabsContent>

          <TabsContent value="creator" className="space-y-6">
            <CustomFeatureCreator />
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-400" />
                  Enhanced Task Dashboard
                </CardTitle>
                <CardDescription>Advanced task management and reverse thinking controls</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <EnhancedTaskDashboard />
                  <div className="border-t border-slate-600 pt-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Reverse Thinking Controls</h3>
                    <ReverseThinkingControls />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="control-center" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  Comprehensive AI Control Center
                </CardTitle>
                <CardDescription>
                  Full system control • Collections fix • 5D consciousness • Map visualization • Concurrency modulation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-[80vh] overflow-y-auto">
                  <ComprehensiveAIControlCenter />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Canvas Settings</CardTitle>
                <CardDescription>Configure canvas behavior and monitoring options</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Monitoring Settings</h4>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Enable Real-time Monitoring
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Configure Anomaly Detection
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Set Movement Thresholds
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Canvas Configuration</h4>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Canvas Resolution Settings
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Entity Behavior Rules
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                          Export/Import Settings
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CanvasControlCenter;
