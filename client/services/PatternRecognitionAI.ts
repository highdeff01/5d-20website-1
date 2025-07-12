// Pattern Recognition AI - Analyzes screenshots for patterns, colors, and visual elements
import AICentralCommand from "./AICentralCommand";

export interface ColorPattern {
  id: string;
  name: string;
  hexColors: string[];
  rgbColors: number[][];
  frequency: number;
  context: string[];
  elementTypes: string[];
  positions: { x: number; y: number; width: number; height: number }[];
  confidence: number;
  lastSeen: string;
  associations: string[];
}

export interface VisualElement {
  id: string;
  type: "button" | "text" | "image" | "background" | "border" | "icon";
  selector: string;
  colors: string[];
  dimensions: { width: number; height: number };
  position: { x: number; y: number };
  text?: string;
  isDefault: boolean;
  stability: number; // How long it's been there (0-1)
  frequency: number; // How often it appears
  lastModified: string;
}

export interface ElementProfile {
  id: string;
  name: string;
  description: string;
  type: string;
  expectedColors: string[];
  expectedSize: { min: number; max: number };
  expectedPosition: "top" | "bottom" | "left" | "right" | "center";
  isCore: boolean; // Core site functionality
  variants: VisualElement[];
  dependencies: string[];
  stability: number;
  profile: {
    createdAt: string;
    lastUpdated: string;
    appearances: number;
    modifications: number;
    confidence: number;
  };
}

export interface ScreenshotAnalysis {
  id: string;
  timestamp: string;
  imageData: string;
  colorData: ImageData | null;
  dominantColors: string[];
  elements: VisualElement[];
  patterns: ColorPattern[];
  changes: ScreenshotChange[];
  quality: {
    resolution: { width: number; height: number };
    colorDepth: number;
    completeness: number;
    clarity: number;
  };
  comparison?: {
    previousId: string;
    changedElements: string[];
    newElements: string[];
    removedElements: string[];
    colorChanges: string[];
  };
}

export interface ScreenshotChange {
  type: "color" | "position" | "size" | "appearance" | "removal";
  element: string;
  oldValue: string;
  newValue: string;
  significance: "minor" | "moderate" | "major";
  impact: string[];
}

class PatternRecognitionAI {
  private static instance: PatternRecognitionAI;
  private centralCommand = AICentralCommand;
  private colorPatterns: Map<string, ColorPattern> = new Map();
  private elementProfiles: Map<string, ElementProfile> = new Map();
  private screenshotHistory: ScreenshotAnalysis[] = [];
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private isAnalyzing = false;

  static getInstance(): PatternRecognitionAI {
    if (!PatternRecognitionAI.instance) {
      PatternRecognitionAI.instance = new PatternRecognitionAI();
    }
    return PatternRecognitionAI.instance;
  }

  constructor() {
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d")!;
    this.initializeDefaultProfiles();
    this.registerAsAgent();
    console.log("🎨 Pattern Recognition AI: Initialized with color analysis");
  }

  private async registerAsAgent(): Promise<void> {
    try {
      await this.centralCommand.registerAgent({
        id: "pattern-recognition-ai",
        name: "Pattern Recognition AI",
        type: "analyzer",
        specialties: [
          "color-analysis",
          "pattern-detection",
          "visual-profiling",
          "screenshot-processing",
        ],
        capabilities: [
          "color-extraction",
          "pattern-matching",
          "element-profiling",
          "visual-comparison",
          "quality-assessment",
        ],
        configuration: {
          colorTolerance: 15,
          patternThreshold: 0.7,
          profileConfidence: 0.8,
        },
      });
    } catch (error) {
      console.error("Failed to register Pattern Recognition AI:", error);
    }
  }

  private initializeDefaultProfiles(): void {
    // Create default profiles for common site elements
    const defaultProfiles: Omit<ElementProfile, "id" | "profile">[] = [
      {
        name: "Primary Header",
        description: "Main site navigation header",
        type: "header",
        expectedColors: ["#ffffff", "#f8f9fa", "#000000"],
        expectedSize: { min: 60, max: 120 },
        expectedPosition: "top",
        isCore: true,
        variants: [],
        dependencies: ["navigation", "logo"],
        stability: 0.95,
      },
      {
        name: "Shopping Cart Button",
        description: "Add to cart or cart access button",
        type: "button",
        expectedColors: ["#3b82f6", "#10b981", "#ef4444"],
        expectedSize: { min: 80, max: 200 },
        expectedPosition: "right",
        isCore: true,
        variants: [],
        dependencies: ["cart-service"],
        stability: 0.9,
      },
      {
        name: "Settings Button",
        description: "User settings access button",
        type: "button",
        expectedColors: ["#6b7280", "#374151", "#3b82f6"],
        expectedSize: { min: 40, max: 120 },
        expectedPosition: "right",
        isCore: true,
        variants: [],
        dependencies: ["user-authentication"],
        stability: 0.85,
      },
      {
        name: "Favorites Heart",
        description: "Add/remove favorites heart icon",
        type: "icon",
        expectedColors: ["#ef4444", "#6b7280", "#f87171"],
        expectedSize: { min: 16, max: 32 },
        expectedPosition: "center",
        isCore: false,
        variants: [],
        dependencies: ["favorites-service"],
        stability: 0.8,
      },
    ];

    defaultProfiles.forEach((profile) => {
      const elementProfile: ElementProfile = {
        id: `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...profile,
        profile: {
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          appearances: 0,
          modifications: 0,
          confidence: 0.8,
        },
      };
      this.elementProfiles.set(elementProfile.id, elementProfile);
    });

    console.log(
      `🎯 Initialized ${this.elementProfiles.size} default element profiles`,
    );
  }

  async analyzeScreenshot(imageData: string): Promise<ScreenshotAnalysis> {
    if (this.isAnalyzing) {
      console.log("⏳ Pattern analysis already in progress, skipping");
      return this.screenshotHistory[this.screenshotHistory.length - 1];
    }

    this.isAnalyzing = true;

    try {
      const analysis: ScreenshotAnalysis = {
        id: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        imageData,
        colorData: null,
        dominantColors: [],
        elements: [],
        patterns: [],
        changes: [],
        quality: {
          resolution: { width: 0, height: 0 },
          colorDepth: 24,
          completeness: 100,
          clarity: 85,
        },
      };

      // Load image and extract color data
      const imageElement = await this.loadImage(imageData);
      analysis.colorData = await this.extractColorData(imageElement);
      analysis.quality.resolution = {
        width: imageElement.width,
        height: imageElement.height,
      };

      // Extract dominant colors
      analysis.dominantColors = await this.extractDominantColors(
        analysis.colorData,
      );

      // Analyze visible elements
      analysis.elements = await this.analyzeVisibleElements();

      // Detect patterns
      analysis.patterns = await this.detectColorPatterns(
        analysis.colorData,
        analysis.elements,
      );

      // Compare with previous screenshot
      if (this.screenshotHistory.length > 0) {
        analysis.comparison = await this.compareWithPrevious(analysis);
        analysis.changes = this.detectChanges(analysis);
      }

      // Update element profiles
      await this.updateElementProfiles(analysis.elements);

      // Store analysis
      this.screenshotHistory.push(analysis);
      if (this.screenshotHistory.length > 20) {
        this.screenshotHistory = this.screenshotHistory.slice(-20);
      }

      // Report significant findings
      await this.reportFindings(analysis);

      return analysis;
    } catch (error) {
      console.error("Screenshot analysis failed:", error);
      throw error;
    } finally {
      this.isAnalyzing = false;
    }
  }

  private async loadImage(imageData: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = imageData;
    });
  }

  private async extractColorData(image: HTMLImageElement): Promise<ImageData> {
    this.canvas.width = image.width;
    this.canvas.height = image.height;
    this.ctx.drawImage(image, 0, 0);
    return this.ctx.getImageData(0, 0, image.width, image.height);
  }

  private async extractDominantColors(imageData: ImageData): Promise<string[]> {
    const colorCounts: Map<string, number> = new Map();
    const data = imageData.data;

    // Sample every 10th pixel for performance
    for (let i = 0; i < data.length; i += 40) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      if (a > 128) {
        // Only count non-transparent pixels
        const hex = this.rgbToHex(r, g, b);
        colorCounts.set(hex, (colorCounts.get(hex) || 0) + 1);
      }
    }

    // Get top 10 colors
    return Array.from(colorCounts.entries())
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([color]) => color);
  }

  private rgbToHex(r: number, g: number, b: number): string {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  private async analyzeVisibleElements(): Promise<VisualElement[]> {
    const elements: VisualElement[] = [];

    // Analyze key element types
    const selectors = [
      "header",
      "nav",
      "button",
      ".btn",
      "a",
      ".cart",
      ".settings",
      ".favorites",
      ".heart",
      "h1",
      "h2",
      "h3",
      ".collection-card",
      ".product-card",
      "[data-testid]",
    ];

    for (const selector of selectors) {
      try {
        const elementsList = document.querySelectorAll(selector);
        for (const element of elementsList) {
          const visualElement = await this.analyzeElement(
            element as HTMLElement,
            selector,
          );
          if (visualElement) {
            elements.push(visualElement);
          }
        }
      } catch (error) {
        console.warn(`Error analyzing ${selector}:`, error);
      }
    }

    return elements;
  }

  private async analyzeElement(
    element: HTMLElement,
    selector: string,
  ): Promise<VisualElement | null> {
    try {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);

      // Skip invisible elements
      if (
        rect.width === 0 ||
        rect.height === 0 ||
        style.display === "none" ||
        style.visibility === "hidden"
      ) {
        return null;
      }

      const colors = [
        style.color,
        style.backgroundColor,
        style.borderColor,
      ].filter((color) => color && color !== "rgba(0, 0, 0, 0)");

      const visualElement: VisualElement = {
        id: `element_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type: this.determineElementType(element, selector),
        selector,
        colors: colors.map((color) => this.normalizeColor(color)),
        dimensions: { width: rect.width, height: rect.height },
        position: { x: rect.x, y: rect.y },
        text: element.textContent?.substring(0, 50) || undefined,
        isDefault: this.isDefaultElement(element),
        stability: this.calculateStability(element),
        frequency: 1,
        lastModified: new Date().toISOString(),
      };

      return visualElement;
    } catch (error) {
      console.warn("Error analyzing element:", error);
      return null;
    }
  }

  private determineElementType(
    element: HTMLElement,
    selector: string,
  ): VisualElement["type"] {
    if (element.tagName === "BUTTON" || element.classList.contains("btn"))
      return "button";
    if (element.tagName === "IMG") return "image";
    if (selector.includes("background")) return "background";
    if (selector.includes("border")) return "border";
    if (selector.includes("icon") || selector.includes("heart")) return "icon";
    if (element.textContent?.trim()) return "text";
    return "button"; // Default
  }

  private normalizeColor(color: string): string {
    // Convert various color formats to hex
    if (color.startsWith("rgb")) {
      const matches = color.match(/\d+/g);
      if (matches && matches.length >= 3) {
        const r = parseInt(matches[0]);
        const g = parseInt(matches[1]);
        const b = parseInt(matches[2]);
        return this.rgbToHex(r, g, b);
      }
    }
    return color;
  }

  private isDefaultElement(element: HTMLElement): boolean {
    // Check if element appears to be part of default site structure
    const defaultIndicators = [
      "header",
      "nav",
      "footer",
      "main",
      "aside",
      "cart",
      "settings",
      "logo",
    ];

    const elementClasses = element.className.toLowerCase();
    const elementId = element.id.toLowerCase();

    return defaultIndicators.some(
      (indicator) =>
        elementClasses.includes(indicator) || elementId.includes(indicator),
    );
  }

  private calculateStability(element: HTMLElement): number {
    // Simple stability calculation based on element characteristics
    let stability = 0.5;

    // Elements with IDs are more stable
    if (element.id) stability += 0.2;

    // Elements with specific classes are more stable
    if (element.className) stability += 0.1;

    // Elements in header/nav are more stable
    if (
      element.closest("header") ||
      element.closest("nav") ||
      element.closest("footer")
    ) {
      stability += 0.2;
    }

    return Math.min(stability, 1);
  }

  private async detectColorPatterns(
    imageData: ImageData,
    elements: VisualElement[],
  ): Promise<ColorPattern[]> {
    const patterns: ColorPattern[] = [];

    // Group elements by similar colors
    const colorGroups: Map<string, VisualElement[]> = new Map();

    elements.forEach((element) => {
      element.colors.forEach((color) => {
        if (!colorGroups.has(color)) {
          colorGroups.set(color, []);
        }
        colorGroups.get(color)!.push(element);
      });
    });

    // Create patterns for frequently used colors
    colorGroups.forEach((elements, color) => {
      if (elements.length >= 2) {
        // Color used in multiple elements
        const pattern: ColorPattern = {
          id: `pattern_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          name: `${color} Pattern`,
          hexColors: [color],
          rgbColors: [this.hexToRgb(color)],
          frequency: elements.length,
          context: elements.map((e) => e.type),
          elementTypes: [...new Set(elements.map((e) => e.type))],
          positions: elements.map((e) => ({
            x: e.position.x,
            y: e.position.y,
            width: e.dimensions.width,
            height: e.dimensions.height,
          })),
          confidence: Math.min(elements.length / 5, 1),
          lastSeen: new Date().toISOString(),
          associations: elements.map((e) => e.selector),
        };

        patterns.push(pattern);
      }
    });

    return patterns;
  }

  private hexToRgb(hex: string): number[] {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
          parseInt(result[1], 16),
          parseInt(result[2], 16),
          parseInt(result[3], 16),
        ]
      : [0, 0, 0];
  }

  private async compareWithPrevious(
    current: ScreenshotAnalysis,
  ): Promise<ScreenshotAnalysis["comparison"]> {
    const previous = this.screenshotHistory[this.screenshotHistory.length - 1];
    if (!previous) return undefined;

    const comparison: ScreenshotAnalysis["comparison"] = {
      previousId: previous.id,
      changedElements: [],
      newElements: [],
      removedElements: [],
      colorChanges: [],
    };

    // Compare elements
    const prevElementMap = new Map(
      previous.elements.map((e) => [e.selector, e]),
    );
    const currElementMap = new Map(
      current.elements.map((e) => [e.selector, e]),
    );

    // Find new elements
    current.elements.forEach((element) => {
      if (!prevElementMap.has(element.selector)) {
        comparison.newElements.push(element.selector);
      }
    });

    // Find removed elements
    previous.elements.forEach((element) => {
      if (!currElementMap.has(element.selector)) {
        comparison.removedElements.push(element.selector);
      }
    });

    // Find changed elements
    current.elements.forEach((element) => {
      const prevElement = prevElementMap.get(element.selector);
      if (prevElement) {
        const hasColorChange = !this.arraysEqual(
          element.colors,
          prevElement.colors,
        );
        const hasPositionChange =
          element.position.x !== prevElement.position.x ||
          element.position.y !== prevElement.position.y;
        const hasSizeChange =
          element.dimensions.width !== prevElement.dimensions.width ||
          element.dimensions.height !== prevElement.dimensions.height;

        if (hasColorChange || hasPositionChange || hasSizeChange) {
          comparison.changedElements.push(element.selector);
          if (hasColorChange) {
            comparison.colorChanges.push(element.selector);
          }
        }
      }
    });

    return comparison;
  }

  private arraysEqual(a: any[], b: any[]): boolean {
    return a.length === b.length && a.every((val, index) => val === b[index]);
  }

  private detectChanges(analysis: ScreenshotAnalysis): ScreenshotChange[] {
    const changes: ScreenshotChange[] = [];

    if (analysis.comparison) {
      // Convert comparison data to change objects
      analysis.comparison.newElements.forEach((selector) => {
        changes.push({
          type: "appearance",
          element: selector,
          oldValue: "not present",
          newValue: "appeared",
          significance: "moderate",
          impact: ["layout-change", "functionality-addition"],
        });
      });

      analysis.comparison.removedElements.forEach((selector) => {
        changes.push({
          type: "removal",
          element: selector,
          oldValue: "present",
          newValue: "removed",
          significance: "major",
          impact: ["layout-change", "functionality-loss"],
        });
      });

      analysis.comparison.colorChanges.forEach((selector) => {
        changes.push({
          type: "color",
          element: selector,
          oldValue: "previous colors",
          newValue: "new colors",
          significance: "minor",
          impact: ["visual-change"],
        });
      });
    }

    return changes;
  }

  private async updateElementProfiles(
    elements: VisualElement[],
  ): Promise<void> {
    for (const element of elements) {
      await this.updateProfile(element);
    }
  }

  private async updateProfile(element: VisualElement): Promise<void> {
    // Find matching profile or create new one
    let matchingProfile: ElementProfile | null = null;

    for (const profile of this.elementProfiles.values()) {
      if (this.elementMatchesProfile(element, profile)) {
        matchingProfile = profile;
        break;
      }
    }

    if (matchingProfile) {
      // Update existing profile
      matchingProfile.variants.push(element);
      matchingProfile.profile.appearances++;
      matchingProfile.profile.lastUpdated = new Date().toISOString();

      // Update stability based on consistency
      const consistentColors = element.colors.some((color) =>
        matchingProfile!.expectedColors.includes(color),
      );
      if (consistentColors) {
        matchingProfile.stability = Math.min(
          matchingProfile.stability + 0.01,
          1,
        );
      }
    } else if (element.isDefault) {
      // Create new profile for default elements
      const newProfile: ElementProfile = {
        id: `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: `${element.type} Profile`,
        description: `Auto-generated profile for ${element.selector}`,
        type: element.type,
        expectedColors: element.colors,
        expectedSize: {
          min: element.dimensions.width * 0.8,
          max: element.dimensions.width * 1.2,
        },
        expectedPosition: this.determinePosition(element.position),
        isCore: element.isDefault,
        variants: [element],
        dependencies: [],
        stability: element.stability,
        profile: {
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          appearances: 1,
          modifications: 0,
          confidence: 0.6,
        },
      };

      this.elementProfiles.set(newProfile.id, newProfile);
    }
  }

  private elementMatchesProfile(
    element: VisualElement,
    profile: ElementProfile,
  ): boolean {
    // Check type match
    if (element.type !== profile.type) return false;

    // Check color similarity
    const colorMatch = element.colors.some((color) =>
      profile.expectedColors.includes(color),
    );

    // Check size range
    const sizeMatch =
      element.dimensions.width >= profile.expectedSize.min &&
      element.dimensions.width <= profile.expectedSize.max;

    return colorMatch && sizeMatch;
  }

  private determinePosition(position: {
    x: number;
    y: number;
  }): "top" | "bottom" | "left" | "right" | "center" {
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    if (position.y < viewportHeight * 0.3) return "top";
    if (position.y > viewportHeight * 0.7) return "bottom";
    if (position.x < viewportWidth * 0.3) return "left";
    if (position.x > viewportWidth * 0.7) return "right";
    return "center";
  }

  private async reportFindings(analysis: ScreenshotAnalysis): Promise<void> {
    // Report significant changes
    const significantChanges = analysis.changes.filter(
      (change) => change.significance === "major",
    );

    if (significantChanges.length > 0) {
      await this.centralCommand.createTask({
        title: `Visual Changes Detected`,
        description: `Significant visual changes detected: ${significantChanges.map((c) => c.element).join(", ")}`,
        severity: "medium",
        data: {
          issue: {
            type: "visual_change",
            severity: "medium",
            description: `Pattern analysis detected significant visual changes`,
            proposedFix: `Review visual changes and ensure consistency`,
            successProbability: 80,
          },
        },
      });
    }

    // Report new color patterns
    const newPatterns = analysis.patterns.filter(
      (pattern) => pattern.confidence > 0.8,
    );

    if (newPatterns.length > 0) {
      console.log(
        `🎨 Discovered ${newPatterns.length} strong color patterns`,
        newPatterns.map((p) => p.name),
      );
    }

    // Update central command with findings
    await this.centralCommand.sendMainAIUpdate({
      type: "system-status",
      message: `Pattern analysis complete: ${analysis.elements.length} elements, ${analysis.patterns.length} patterns, ${analysis.changes.length} changes`,
      priority: "low",
      data: {
        analysis: {
          elementsAnalyzed: analysis.elements.length,
          patternsFound: analysis.patterns.length,
          changesDetected: analysis.changes.length,
          dominantColors: analysis.dominantColors.slice(0, 5),
        },
      },
      source: "pattern-recognition-ai",
    });
  }

  // Public interface
  getColorPatterns(): ColorPattern[] {
    return Array.from(this.colorPatterns.values());
  }

  getElementProfiles(): ElementProfile[] {
    return Array.from(this.elementProfiles.values());
  }

  getAnalysisHistory(): ScreenshotAnalysis[] {
    return this.screenshotHistory;
  }

  async forceAnalysis(): Promise<ScreenshotAnalysis> {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create screenshot data
    const imageData = canvas.toDataURL();
    return await this.analyzeScreenshot(imageData);
  }

  findElementsByColor(color: string, tolerance: number = 15): VisualElement[] {
    const latestAnalysis =
      this.screenshotHistory[this.screenshotHistory.length - 1];
    if (!latestAnalysis) return [];

    return latestAnalysis.elements.filter((element) =>
      element.colors.some((elementColor) =>
        this.colorsAreSimilar(color, elementColor, tolerance),
      ),
    );
  }

  private colorsAreSimilar(
    color1: string,
    color2: string,
    tolerance: number,
  ): boolean {
    const rgb1 = this.hexToRgb(color1);
    const rgb2 = this.hexToRgb(color2);

    const distance = Math.sqrt(
      Math.pow(rgb1[0] - rgb2[0], 2) +
        Math.pow(rgb1[1] - rgb2[1], 2) +
        Math.pow(rgb1[2] - rgb2[2], 2),
    );

    return distance <= tolerance;
  }
}

export default PatternRecognitionAI.getInstance();
