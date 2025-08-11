import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Bell,
  Brain,
  Activity,
  BarChart3,
  Settings,
  ChevronRight,
  Zap,
  Shield,
  Eye,
  Layers,
  Bot
} from "lucide-react";
import { Link } from "react-router-dom";

const AIControlPanel = () => {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
      isMinimized ? 'w-16' : 'w-80'
    }`}>
      <Card className="bg-slate-900/95 border-slate-700 backdrop-blur-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-400" />
              {!isMinimized && "AI Control"}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-slate-400 hover:text-white"
            >
              {isMinimized ? <ChevronRight className="h-4 w-4" /> : '−'}
            </Button>
          </div>
          {!isMinimized && (
            <CardDescription className="text-slate-300">
              Quick access to AI systems
            </CardDescription>
          )}
        </CardHeader>

        {!isMinimized && (
          <CardContent className="space-y-3">
            {/* Canvas Control */}
            <Link to="/canvas-control">
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-slate-800">
                <Palette className="h-4 w-4 mr-2 text-blue-400" />
                Canvas Control
                <Badge variant="outline" className="ml-auto bg-green-900 text-green-300 border-green-600">
                  Active
                </Badge>
              </Button>
            </Link>

            {/* AI Notifications */}
            <Link to="/ai-notifications">
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-slate-800">
                <Bell className="h-4 w-4 mr-2 text-purple-400" />
                AI Notifications
                <Badge variant="outline" className="ml-auto bg-red-900 text-red-300 border-red-600">
                  3
                </Badge>
              </Button>
            </Link>

            {/* Popups & Modals */}
            <Link to="/popups-modals">
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-slate-800">
                <Layers className="h-4 w-4 mr-2 text-indigo-400" />
                Popups & Modals
                <Badge variant="outline" className="ml-auto bg-blue-900 text-blue-300 border-blue-600">
                  6
                </Badge>
              </Button>
            </Link>

            {/* QuantumPass Model */}
            <Link to="/quantumpass-model">
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-slate-800">
                <Bot className="h-4 w-4 mr-2 text-yellow-400" />
                QuantumPass AI
                <Badge variant="outline" className="ml-auto bg-yellow-900 text-yellow-300 border-yellow-600">
                  New
                </Badge>
              </Button>
            </Link>

            {/* System Status */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-3 py-2 bg-slate-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-green-400" />
                  <span className="text-sm text-white">System Health</span>
                </div>
                <Badge variant="outline" className="bg-green-900 text-green-300 border-green-600">
                  98%
                </Badge>
              </div>

              <div className="flex items-center justify-between px-3 py-2 bg-slate-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-blue-400" />
                  <span className="text-sm text-white">Monitoring</span>
                </div>
                <Badge variant="outline" className="bg-blue-900 text-blue-300 border-blue-600">
                  ON
                </Badge>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-3 border-t border-slate-700">
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="bg-slate-800 border-slate-600 text-white hover:bg-slate-700">
                  <Zap className="h-3 w-3 mr-1" />
                  Quick Fix
                </Button>
                <Button variant="outline" size="sm" className="bg-slate-800 border-slate-600 text-white hover:bg-slate-700">
                  <Shield className="h-3 w-3 mr-1" />
                  Security
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default AIControlPanel;
