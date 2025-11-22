// Canvas Gallery - All 11 Canvas Systems in One Place
// Each canvas with its own container, controls, and settings

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Settings,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
} from "lucide-react";

interface CanvasConfig {
  id: string;
  title: string;
  description: string;
  width: number;
  height: number;
  color: string;
  service?: string;
}

const canvasConfigs: CanvasConfig[] = [
  {
    id: "interactive-ai",
    title: "Interactive AI Visualization",
    description: "3D/5D AI entity visualization with real-time interaction",
    width: 1200,
    height: 800,
    color: "cyan",
    service: "InteractiveAIVisualization",
  },
  {
    id: "advanced-canvas",
    title: "Advanced AI Canvas Manager",
    description: "Movement detection, user profiling, and error handling",
    width: 1400,
    height: 900,
    color: "cyan",
    service: "AdvancedAICanvasManager",
  },
  {
    id: "magnetic-field",
    title: "Enhanced Magnetic Field Canvas",
    description: "Magnetic field flux, data flow, and consciousness visualization",
    width: 1600,
    height: 1000,
    color: "purple",
    service: "EnhancedMagneticFieldCanvas",
  },
  {
    id: "fixed-canvas",
    title: "Fixed AI Canvas Manager",
    description: "Stable canvas with fixed positioning and AI entities",
    width: 1200,
    height: 800,
    color: "blue",
    service: "FixedAICanvasManager",
  },
  {
    id: "5d-system",
    title: "5D Dimensional System Canvas",
    description: "Fifth-dimensional consciousness visualization",
    width: 1400,
    height: 900,
    color: "indigo",
    service: "FiveDimensionalSystem",
  },
  {
    id: "enhanced-5d",
    title: "Enhanced 5D System Canvas",
    description: "Advanced 5D consciousness with field manipulation",
    width: 1400,
    height: 900,
    color: "violet",
    service: "Enhanced5DSystem",
  },
  {
    id: "quantum-gui",
    title: "Quantum GUI System Canvas",
    description: "Quantum-based GUI with particle effects",
    width: 1300,
    height: 850,
    color: "teal",
    service: "QuantumGUISystem",
  },
  {
    id: "field-manipulation",
    title: "Field Manipulation Canvas",
    description: "Wave field and energy manipulation visualization",
    width: 1200,
    height: 800,
    color: "emerald",
    service: "FieldManipulationSystem",
  },
  {
    id: "error-fix",
    title: "Canvas Error Fix AI",
    description: "AI-powered canvas error detection and auto-fix",
    width: 1100,
    height: 700,
    color: "red",
    service: "CanvasErrorFixAI",
  },
  {
    id: "screenshot",
    title: "Enhanced Screenshot Canvas",
    description: "Advanced screenshot capture and OCR analysis",
    width: 1000,
    height: 600,
    color: "amber",
    service: "EnhancedScreenshotService",
  },
  {
    id: "mouse-capture",
    title: "Advanced Mouse Screen Capture",
    description: "Mouse tracking with screen capture and analysis",
    width: 1200,
    height: 800,
    color: "pink",
    service: "AdvancedMouseScreenCapture",
  },
];

interface CanvasItemProps {
  config: CanvasConfig;
}

const CanvasItem: React.FC<CanvasItemProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [opacity, setOpacity] = useState([100]);
  const [animationSpeed, setAnimationSpeed] = useState([50]);

  useEffect(() => {
    if (!canvasRef.current || !isActive) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Initialize demo animation
    let animationId: number;
    let frame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw demo content based on canvas type
      ctx.fillStyle = config.color;
      ctx.globalAlpha = opacity[0] / 100;
      
      // Simple animated circle for demo
      const speed = animationSpeed[0] / 50;
      const x = canvas.width / 2 + Math.cos(frame * 0.02 * speed) * 200;
      const y = canvas.height / 2 + Math.sin(frame * 0.02 * speed) * 150;
      
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw title
      ctx.font = "24px Arial";
      ctx.fillStyle = "white";
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
      ctx.fillText(config.title, canvas.width / 2, 40);
      
      frame++;
      animationId = requestAnimationFrame(animate);
    };

    if (isActive) {
      animate();
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isActive, opacity, animationSpeed, config]);

  const handleReset = () => {
    setOpacity([100]);
    setAnimationSpeed([50]);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && canvasRef.current) {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `${config.id}-canvas.png`;
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <Card className={`bg-slate-800 border-slate-700 ${isFullscreen ? "fixed inset-4 z-50" : ""}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-${config.color}-400`}></div>
              {config.title}
              {isActive && (
                <Badge className="bg-green-600 text-xs">Active</Badge>
              )}
            </CardTitle>
            <CardDescription className="mt-1">{config.description}</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              className="h-8 w-8"
              onClick={() => setIsVisible(!isVisible)}
            >
              {isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-8 w-8"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Canvas Container */}
        {isVisible && (
          <div className="relative border border-slate-600 rounded-lg overflow-hidden bg-slate-900">
            <canvas
              ref={canvasRef}
              width={config.width}
              height={config.height}
              className="w-full h-auto"
              style={{ maxHeight: isFullscreen ? "calc(100vh - 300px)" : "400px" }}
            />
          </div>
        )}

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Playback Controls */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Playback Controls</Label>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => setIsActive(!isActive)}
                className={isActive ? "bg-red-600" : "bg-green-600"}
              >
                {isActive ? (
                  <>
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Start
                  </>
                )}
              </Button>
              <Button size="sm" variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              <Button size="sm" variant="outline" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Settings</Label>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs">Auto-fix</Label>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs">Monitoring</Label>
                <Switch />
              </div>
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3">
          <div>
            <Label className="text-sm">Opacity: {opacity[0]}%</Label>
            <Slider
              value={opacity}
              onValueChange={setOpacity}
              max={100}
              step={1}
              className="mt-2"
            />
          </div>
          <div>
            <Label className="text-sm">Animation Speed: {animationSpeed[0]}%</Label>
            <Slider
              value={animationSpeed}
              onValueChange={setAnimationSpeed}
              max={100}
              step={1}
              className="mt-2"
            />
          </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="bg-slate-900 p-2 rounded">
            <div className="text-slate-400">Dimensions</div>
            <div className="font-mono">{config.width}x{config.height}</div>
          </div>
          <div className="bg-slate-900 p-2 rounded">
            <div className="text-slate-400">Status</div>
            <div className={isActive ? "text-green-400" : "text-slate-400"}>
              {isActive ? "Running" : "Stopped"}
            </div>
          </div>
          <div className="bg-slate-900 p-2 rounded">
            <div className="text-slate-400">FPS</div>
            <div className="font-mono">{isActive ? "60" : "0"}</div>
          </div>
          <div className="bg-slate-900 p-2 rounded">
            <div className="text-slate-400">Service</div>
            <div className="font-mono text-xs truncate">{config.service}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const CanvasGallery = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">All Canvas Systems</h2>
          <p className="text-sm text-slate-400 mt-1">
            {canvasConfigs.length} canvas systems with individual controls
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Play className="h-4 w-4 mr-2" />
            Start All
          </Button>
          <Button size="sm" variant="outline">
            <Pause className="h-4 w-4 mr-2" />
            Stop All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {canvasConfigs.map((config) => (
          <CanvasItem key={config.id} config={config} />
        ))}
      </div>
    </div>
  );
};

export default CanvasGallery;