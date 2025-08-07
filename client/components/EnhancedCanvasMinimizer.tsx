/**
 * Enhanced Canvas Minimizer System
 * Provides minimize/maximize functionality for all canvases with proper positioning
 */

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Minimize2, Maximize2, X, Move, Settings } from 'lucide-react';

interface CanvasState {
  id: string;
  isMinimized: boolean;
  originalPosition: { x: number; y: number; width: number; height: number };
  isMovable: boolean;
}

interface EnhancedCanvasMinimizerProps {
  canvases?: HTMLCanvasElement[];
  onCanvasStateChange?: (canvasId: string, state: CanvasState) => void;
}

export const EnhancedCanvasMinimizer: React.FC<EnhancedCanvasMinimizerProps> = ({
  canvases,
  onCanvasStateChange
}) => {
  const [canvasStates, setCanvasStates] = useState<Map<string, CanvasState>>(new Map());
  const [draggedCanvas, setDraggedCanvas] = useState<string | null>(null);

  useEffect(() => {
    initializeCanvasMinimizerSystem();
    addMinimizeButtonsToAllCanvases();

    // Set up observers for new canvases
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element;
              const canvases = element.querySelectorAll('canvas');
              canvases.forEach(canvas => addMinimizeButtonToCanvas(canvas as HTMLCanvasElement));
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => observer.disconnect();
  }, []);

  const initializeCanvasMinimizerSystem = () => {
    console.log('🎨 Initializing Enhanced Canvas Minimizer System...');

    // Create CSS for minimize buttons and animations
    const style = document.createElement('style');
    style.textContent = `
      .canvas-minimize-button {
        position: absolute;
        top: 5px;
        right: 5px;
        z-index: 1000;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        border: none;
        border-radius: 4px;
        width: 24px;
        height: 24px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        font-size: 12px;
      }

      .canvas-minimize-button:hover {
        background: rgba(0, 0, 0, 0.9);
        transform: scale(1.1);
      }

      .canvas-container {
        position: relative;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        border: 2px solid transparent;
      }

      .canvas-container.minimized {
        transform: scale(0.2);
        transform-origin: top right;
        position: fixed;
        top: 10px;
        right: 10px;
        z-index: 999;
        border: 2px solid #3b82f6;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }

      .canvas-container.dragging {
        z-index: 1001;
        transform: rotate(2deg);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      }

      .canvas-controls {
        position: absolute;
        top: -30px;
        right: 0;
        display: flex;
        gap: 4px;
        background: rgba(0, 0, 0, 0.8);
        padding: 4px;
        border-radius: 4px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .canvas-container:hover .canvas-controls {
        opacity: 1;
      }

      .canvas-tab {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #1f2937;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
        z-index: 1000;
        max-width: 150px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        transition: all 0.3s ease;
      }

      .canvas-tab:hover {
        background: #374151;
        transform: translateY(-2px);
      }

      .minimized-canvases-dock {
        position: fixed;
        bottom: 10px;
        right: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        z-index: 999;
      }
    `;
    document.head.appendChild(style);
  };

  const addMinimizeButtonsToAllCanvases = () => {
    console.log('📐 Adding minimize buttons to all canvases...');

    const canvases = document.querySelectorAll('canvas');
    canvases.forEach(canvas => addMinimizeButtonToCanvas(canvas as HTMLCanvasElement));
  };

  const addMinimizeButtonToCanvas = (canvas: HTMLCanvasElement) => {
    // Skip if already has controls
    if (canvas.closest('.canvas-container')?.querySelector('.canvas-controls')) {
      return;
    }

    // Create container if it doesn't exist
    let container = canvas.closest('.canvas-container') as HTMLElement;
    if (!container) {
      container = document.createElement('div');
      container.className = 'canvas-container';
      canvas.parentNode?.insertBefore(container, canvas);
      container.appendChild(canvas);
    }

    // Add unique ID
    const canvasId = canvas.id || `canvas-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    canvas.id = canvasId;
    container.dataset.canvasId = canvasId;

    // Create controls
    const controls = document.createElement('div');
    controls.className = 'canvas-controls';
    controls.innerHTML = `
      <button class="canvas-control-btn minimize-btn" title="Minimize Canvas">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 14H4v-4h16"/>
        </svg>
      </button>
      <button class="canvas-control-btn move-btn" title="Move Canvas">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 5h1.5L12 2.5 9.5 5H11v14H9.5L12 21.5 14.5 19H13V5M5 9.5L2.5 12 5 14.5V13h14v1.5L21.5 12 19 9.5V11H5V9.5Z"/>
        </svg>
      </button>
      <button class="canvas-control-btn close-btn" title="Close Canvas">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
      </button>
    `;

    // Style the control buttons
    const style = document.createElement('style');
    style.textContent = `
      .canvas-control-btn {
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 3px;
        width: 20px;
        height: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        color: #374151;
      }
      .canvas-control-btn:hover {
        background: white;
        transform: scale(1.1);
      }
    `;
    document.head.appendChild(style);

    container.appendChild(controls);

    // Add event listeners
    const minimizeBtn = controls.querySelector('.minimize-btn') as HTMLButtonElement;
    const moveBtn = controls.querySelector('.move-btn') as HTMLButtonElement;
    const closeBtn = controls.querySelector('.close-btn') as HTMLButtonElement;

    minimizeBtn?.addEventListener('click', () => toggleCanvasMinimize(canvasId));
    moveBtn?.addEventListener('click', () => enableCanvasMovement(canvasId));
    closeBtn?.addEventListener('click', () => closeCanvas(canvasId));

    // Initialize state
    const state: CanvasState = {
      id: canvasId,
      isMinimized: false,
      originalPosition: {
        x: container.offsetLeft,
        y: container.offsetTop,
        width: container.offsetWidth,
        height: container.offsetHeight
      },
      isMovable: false
    };

    setCanvasStates(prev => new Map(prev).set(canvasId, state));
  };

  const toggleCanvasMinimize = (canvasId: string) => {
    const container = document.querySelector(`[data-canvas-id="${canvasId}"]`) as HTMLElement;
    if (!container) return;

    const state = canvasStates.get(canvasId);
    if (!state) return;

    const newState = { ...state, isMinimized: !state.isMinimized };

    if (newState.isMinimized) {
      // Store original position
      newState.originalPosition = {
        x: container.offsetLeft,
        y: container.offsetTop,
        width: container.offsetWidth,
        height: container.offsetHeight
      };

      // Minimize
      container.classList.add('minimized');
      createMinimizedTab(canvasId, container);
    } else {
      // Restore
      container.classList.remove('minimized');
      removeMinimizedTab(canvasId);

      // Restore position if it was moved
      if (state.originalPosition) {
        container.style.position = 'static';
        container.style.transform = 'none';
      }
    }

    setCanvasStates(prev => new Map(prev).set(canvasId, newState));
    onCanvasStateChange?.(canvasId, newState);
  };

  const createMinimizedTab = (canvasId: string, container: HTMLElement) => {
    const existingTab = document.querySelector(`[data-tab-for="${canvasId}"]`);
    if (existingTab) return;

    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    const canvasName = canvas.dataset.name || canvas.id || 'Canvas';

    const tab = document.createElement('div');
    tab.className = 'canvas-tab';
    tab.dataset.tabFor = canvasId;
    tab.textContent = canvasName;
    tab.title = `Click to restore ${canvasName}`;

    tab.addEventListener('click', () => toggleCanvasMinimize(canvasId));

    // Add to dock
    let dock = document.querySelector('.minimized-canvases-dock') as HTMLElement;
    if (!dock) {
      dock = document.createElement('div');
      dock.className = 'minimized-canvases-dock';
      document.body.appendChild(dock);
    }

    dock.appendChild(tab);
  };

  const removeMinimizedTab = (canvasId: string) => {
    const tab = document.querySelector(`[data-tab-for="${canvasId}"]`);
    tab?.remove();

    // Remove dock if empty
    const dock = document.querySelector('.minimized-canvases-dock');
    if (dock && dock.children.length === 0) {
      dock.remove();
    }
  };

  const enableCanvasMovement = (canvasId: string) => {
    const container = document.querySelector(`[data-canvas-id="${canvasId}"]`) as HTMLElement;
    if (!container) return;

    let isDragging = false;
    let startX: number, startY: number;
    let initialX: number, initialY: number;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      container.classList.add('dragging');

      startX = e.clientX;
      startY = e.clientY;
      initialX = container.offsetLeft;
      initialY = container.offsetTop;

      container.style.position = 'fixed';
      container.style.zIndex = '1001';

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      container.style.left = `${initialX + deltaX}px`;
      container.style.top = `${initialY + deltaY}px`;
    };

    const onMouseUp = () => {
      isDragging = false;
      container.classList.remove('dragging');

      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    container.addEventListener('mousedown', onMouseDown);

    // Show that it's movable
    container.style.cursor = 'move';

    // Auto-disable after a few seconds
    setTimeout(() => {
      container.style.cursor = 'default';
      container.removeEventListener('mousedown', onMouseDown);
    }, 10000);
  };

  const closeCanvas = (canvasId: string) => {
    const container = document.querySelector(`[data-canvas-id="${canvasId}"]`) as HTMLElement;
    if (!container) return;

    // Confirm before closing
    if (confirm('Are you sure you want to close this canvas? You can recreate it from the control panel.')) {
      container.style.transition = 'all 0.5s ease';
      container.style.transform = 'scale(0) rotate(180deg)';
      container.style.opacity = '0';

      setTimeout(() => {
        container.remove();
        removeMinimizedTab(canvasId);
        setCanvasStates(prev => {
          const newMap = new Map(prev);
          newMap.delete(canvasId);
          return newMap;
        });
      }, 500);
    }
  };

  return (
    <div className="canvas-minimizer-system">
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        {Array.from(canvasStates.entries()).map(([canvasId, state]) => (
          state.isMinimized && (
            <button
              key={canvasId}
              onClick={() => toggleCanvasMinimize(canvasId)}
              className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors"
            >
              📄 {canvasId.split('-')[0]}
            </button>
          )
        ))}
      </div>
    </div>
  );
};

export default EnhancedCanvasMinimizer;
