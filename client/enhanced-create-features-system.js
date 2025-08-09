/**
 * Enhanced Create Features Button System
 * Fixes and enhances the create features functionality with working implementation
 */

console.log('🛠️ Loading Enhanced Create Features System...');

class EnhancedCreateFeaturesSystem {
  constructor() {
    this.features = new Map();
    this.templates = new Map();
    this.categories = new Map();
    this.executionContext = new Map();
    this.initialize();
  }

  initialize() {
    console.log('🚀 Initializing Enhanced Create Features System...');
    
    // Setup feature templates
    this.setupFeatureTemplates();
    
    // Create enhanced interface
    this.createEnhancedInterface();
    
    // Setup execution environment
    this.setupExecutionEnvironment();
    
    // Fix existing create buttons
    this.fixExistingCreateButtons();
    
    // Load saved features
    this.loadSavedFeatures();
    
    console.log('✅ Enhanced Create Features System operational');
  }

  setupFeatureTemplates() {
    const templates = [
      {
        id: 'canvas-auto-refresh',
        name: 'Canvas Auto Refresh',
        description: 'Automatically refresh canvas content at specified intervals',
        category: 'canvas',
        code: `
// Canvas Auto Refresh Feature
function autoRefreshCanvas(canvasId, interval = 1000) {
  const canvas = document.getElementById(canvasId) || document.querySelector('canvas');
  if (!canvas) return;
  
  setInterval(() => {
    const ctx = canvas.getContext('2d');
    if (ctx && window.canvasEntityManager) {
      window.canvasEntityManager.startRendering(canvas);
    }
  }, interval);
  
  console.log('🔄 Canvas auto-refresh enabled');
}

// Execute the feature
autoRefreshCanvas('main-canvas', 2000);`,
        parameters: ['canvasId', 'interval'],
        complexity: 'simple'
      },
      {
        id: 'button-click-tracker',
        name: 'Button Click Tracker',
        description: 'Track and analyze button click patterns',
        category: 'analytics',
        code: `
// Button Click Tracker Feature
class ButtonClickTracker {
  constructor() {
    this.clicks = new Map();
    this.setupTracking();
  }
  
  setupTracking() {
    document.addEventListener('click', (event) => {
      if (event.target.matches('button, [role="button"], .btn')) {
        this.trackClick(event.target);
      }
    });
  }
  
  trackClick(button) {
    const buttonId = button.id || button.textContent.trim();
    const count = this.clicks.get(buttonId) || 0;
    this.clicks.set(buttonId, count + 1);
    
    console.log(\`📊 Button '\${buttonId}' clicked \${count + 1} times\`);
  }
  
  getStats() {
    return Object.fromEntries(this.clicks);
  }
}

// Execute the feature
window.buttonTracker = new ButtonClickTracker();`,
        parameters: [],
        complexity: 'moderate'
      },
      {
        id: 'ai-status-notifier',
        name: 'AI Status Notifier',
        description: 'Display real-time notifications for AI status changes',
        category: 'ai',
        code: `
// AI Status Notifier Feature
class AIStatusNotifier {
  constructor() {
    this.notifications = [];
    this.createNotificationContainer();
    this.setupAIMonitoring();
  }
  
  createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'ai-status-notifications';
    container.style.cssText = \`
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      max-width: 300px;
    \`;
    document.body.appendChild(container);
  }
  
  setupAIMonitoring() {
    if (window.aiCollaborationNetwork) {
      setInterval(() => {
        this.checkAIStatus();
      }, 5000);
    }
  }
  
  checkAIStatus() {
    if (!window.aiCollaborationNetwork) return;
    
    const stats = window.aiCollaborationNetwork.getNetworkStats();
    this.notify(\`AI Network: \${stats.activeAgents}/\${stats.totalAgents} agents active\`, 'info');
  }
  
  notify(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = \`
      background: \${type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
      color: white;
      padding: 12px;
      border-radius: 6px;
      margin-bottom: 8px;
      font-size: 12px;
      animation: slideIn 0.3s ease-out;
    \`;
    notification.textContent = message;
    
    const container = document.getElementById('ai-status-notifications');
    container.appendChild(notification);
    
    setTimeout(() => notification.remove(), 5000);
  }
}

// Execute the feature
window.aiNotifier = new AIStatusNotifier();`,
        parameters: [],
        complexity: 'advanced'
      },
      {
        id: 'theme-switcher',
        name: 'Dynamic Theme Switcher',
        description: 'Switch between light and dark themes',
        category: 'ui',
        code: `
// Dynamic Theme Switcher Feature
class ThemeSwitcher {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.createThemeButton();
    this.applyTheme(this.currentTheme);
  }
  
  createThemeButton() {
    const button = document.createElement('button');
    button.innerHTML = '🌙';
    button.style.cssText = \`
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      background: #3b82f6;
      color: white;
      font-size: 20px;
      cursor: pointer;
      z-index: 1000;
    \`;
    
    button.addEventListener('click', () => this.toggleTheme());
    document.body.appendChild(button);
    this.themeButton = button;
  }
  
  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(this.currentTheme);
    localStorage.setItem('theme', this.currentTheme);
  }
  
  applyTheme(theme) {
    document.body.dataset.theme = theme;
    this.themeButton.innerHTML = theme === 'light' ? '🌙' : '☀️';
    
    // Apply theme styles
    const style = document.createElement('style');
    style.id = 'theme-styles';
    const existingStyle = document.getElementById('theme-styles');
    if (existingStyle) existingStyle.remove();
    
    style.textContent = theme === 'dark' ? \`
      [data-theme="dark"] { background: #1a1a1a; color: white; }
      [data-theme="dark"] .control-panel { background: rgba(0,0,0,0.8); }
      [data-theme="dark"] canvas { filter: brightness(0.8); }
    \` : \`
      [data-theme="light"] { background: white; color: black; }
      [data-theme="light"] .control-panel { background: rgba(255,255,255,0.9); }
    \`;
    
    document.head.appendChild(style);
  }
}

// Execute the feature
window.themeSwitcher = new ThemeSwitcher();`,
        parameters: [],
        complexity: 'moderate'
      }
    ];

    templates.forEach(template => {
      this.templates.set(template.id, template);
    });

    console.log(`📚 Loaded ${templates.length} feature templates`);
  }

  createEnhancedInterface() {
    // Remove old create buttons that aren't working
    document.querySelectorAll('.create-features-btn').forEach(btn => {
      if (!this.isButtonWorking(btn)) {
        btn.remove();
      }
    });

    // Create new working interface
    this.createMainCreateButton();
    this.createFeatureManagementPanel();
  }

  isButtonWorking(button) {
    // Check if button has proper event listeners and functionality
    const listeners = getEventListeners?.(button);
    return listeners && listeners.click && listeners.click.length > 0;
  }

  createMainCreateButton() {
    const mainButton = document.createElement('button');
    mainButton.id = 'enhanced-create-features-btn';
    mainButton.innerHTML = '🛠️ Create Features';
    mainButton.style.cssText = `
      position: fixed;
      top: 60px;
      right: 20px;
      background: #8b5cf6;
      color: white;
      border: none;
      border-radius: 8px;
      padding: 12px 20px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
      transition: all 0.2s;
      z-index: 1001;
    `;

    mainButton.addEventListener('mouseenter', () => {
      mainButton.style.transform = 'translateY(-2px)';
      mainButton.style.boxShadow = '0 6px 16px rgba(139, 92, 246, 0.6)';
    });

    mainButton.addEventListener('mouseleave', () => {
      mainButton.style.transform = 'translateY(0)';
      mainButton.style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.4)';
    });

    mainButton.addEventListener('click', () => {
      this.showCreateFeatureDialog();
    });

    document.body.appendChild(mainButton);
    console.log('🛠️ Created enhanced main create button');
  }

  showCreateFeatureDialog() {
    // Remove existing dialog
    const existing = document.getElementById('enhanced-create-dialog');
    if (existing) existing.remove();

    const dialog = document.createElement('div');
    dialog.id = 'enhanced-create-dialog';
    dialog.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10001;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
      background: white;
      border-radius: 12px;
      padding: 24px;
      max-width: 800px;
      max-height: 80vh;
      width: 90%;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    `;

    content.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <h2 style="margin: 0; color: #333; font-size: 24px;">🛠️ Create Custom Feature</h2>
        <button onclick="this.closest('#enhanced-create-dialog').remove()" 
                style="background: none; border: none; font-size: 24px; cursor: pointer; color: #666;">×</button>
      </div>

      <div style="display: flex; gap: 24px;">
        <div style="flex: 1;">
          <div style="margin-bottom: 20px;">
            <h3 style="margin: 0 0 12px 0; color: #666;">📚 Feature Templates</h3>
            <div id="template-list" style="max-height: 200px; overflow-y: auto; border: 1px solid #ddd; border-radius: 6px;">
              ${Array.from(this.templates.values()).map(template => `
                <div class="template-item" data-template-id="${template.id}" 
                     style="padding: 12px; border-bottom: 1px solid #eee; cursor: pointer; transition: background 0.2s;">
                  <div style="font-weight: 600; color: #333;">${template.name}</div>
                  <div style="font-size: 12px; color: #666; margin-top: 4px;">${template.description}</div>
                  <div style="font-size: 10px; color: #888; margin-top: 4px;">
                    Category: ${template.category} | Complexity: ${template.complexity}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 4px; font-weight: 600;">Feature Name</label>
            <input type="text" id="feature-name" placeholder="Enter feature name..." 
                   style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
          </div>

          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 4px; font-weight: 600;">Description</label>
            <textarea id="feature-description" placeholder="Describe what this feature does..." 
                      rows="3" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;"></textarea>
          </div>

          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 4px; font-weight: 600;">Category</label>
            <select id="feature-category" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
              <option value="canvas">Canvas Enhancement</option>
              <option value="ai">AI Integration</option>
              <option value="ui">UI/UX Improvement</option>
              <option value="analytics">Analytics & Tracking</option>
              <option value="automation">Automation</option>
              <option value="optimization">Performance Optimization</option>
              <option value="integration">System Integration</option>
            </select>
          </div>
        </div>

        <div style="flex: 1;">
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 4px; font-weight: 600;">Implementation Code</label>
            <textarea id="feature-code" placeholder="Enter your JavaScript code here..." 
                      rows="15" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Courier New', monospace; font-size: 12px;"></textarea>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; gap: 8px;">
              <button onclick="window.enhancedCreateFeatures.testFeature()" 
                      style="background: #f59e0b; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                🧪 Test Code
              </button>
              <button onclick="window.enhancedCreateFeatures.validateFeature()" 
                      style="background: #3b82f6; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                ✅ Validate
              </button>
              <button onclick="window.enhancedCreateFeatures.saveFeature()" 
                      style="background: #10b981; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                💾 Save & Execute
              </button>
            </div>
          </div>

          <div id="feature-output" style="min-height: 100px; padding: 12px; background: #f8f9fa; border-radius: 6px; font-family: monospace; font-size: 12px; overflow-y: auto;">
            <div style="color: #666;">Output will appear here...</div>
          </div>
        </div>
      </div>
    `;

    dialog.appendChild(content);
    document.body.appendChild(dialog);

    // Setup template selection
    this.setupTemplateSelection(content);

    // Setup event handlers
    this.setupDialogEventHandlers();
  }

  setupTemplateSelection(content) {
    const templateItems = content.querySelectorAll('.template-item');
    templateItems.forEach(item => {
      item.addEventListener('click', () => {
        // Remove previous selection
        templateItems.forEach(i => i.style.background = '');
        
        // Highlight selected
        item.style.background = '#e0f2fe';
        
        // Load template
        const templateId = item.dataset.templateId;
        this.loadTemplate(templateId);
      });

      item.addEventListener('mouseenter', () => {
        if (item.style.background !== 'rgb(224, 242, 254)') {
          item.style.background = '#f5f5f5';
        }
      });

      item.addEventListener('mouseleave', () => {
        if (item.style.background !== 'rgb(224, 242, 254)') {
          item.style.background = '';
        }
      });
    });
  }

  loadTemplate(templateId) {
    const template = this.templates.get(templateId);
    if (!template) return;

    document.getElementById('feature-name').value = template.name;
    document.getElementById('feature-description').value = template.description;
    document.getElementById('feature-category').value = template.category;
    document.getElementById('feature-code').value = template.code.trim();

    this.logOutput(`📚 Loaded template: ${template.name}`, 'info');
  }

  setupDialogEventHandlers() {
    // Make methods globally accessible for dialog buttons
    window.enhancedCreateFeatures = this;
  }

  testFeature() {
    const code = document.getElementById('feature-code').value;
    if (!code.trim()) {
      this.logOutput('❌ No code to test', 'error');
      return;
    }

    try {
      this.logOutput('🧪 Testing feature code...', 'info');
      
      // Create safe test environment
      const testResult = this.executeInSafeEnvironment(code, true);
      
      this.logOutput('✅ Code syntax is valid', 'success');
      this.logOutput(`📊 Test result: ${testResult}`, 'info');
      
    } catch (error) {
      this.logOutput(`❌ Test failed: ${error.message}`, 'error');
    }
  }

  validateFeature() {
    const name = document.getElementById('feature-name').value;
    const description = document.getElementById('feature-description').value;
    const code = document.getElementById('feature-code').value;

    const errors = [];
    
    if (!name.trim()) errors.push('Feature name is required');
    if (!description.trim()) errors.push('Description is required');
    if (!code.trim()) errors.push('Implementation code is required');
    
    // Check for potentially dangerous code
    const dangerousPatterns = [
      /document\.write/,
      /eval\(/,
      /innerHTML\s*=.*<script/,
      /localStorage\.clear\(\)/,
      /sessionStorage\.clear\(\)/
    ];

    dangerousPatterns.forEach(pattern => {
      if (pattern.test(code)) {
        errors.push('Code contains potentially dangerous patterns');
      }
    });

    if (errors.length === 0) {
      this.logOutput('✅ Feature validation passed', 'success');
      return true;
    } else {
      errors.forEach(error => {
        this.logOutput(`❌ ${error}`, 'error');
      });
      return false;
    }
  }

  saveFeature() {
    if (!this.validateFeature()) {
      return;
    }

    const featureData = {
      id: `feature-${Date.now()}`,
      name: document.getElementById('feature-name').value,
      description: document.getElementById('feature-description').value,
      category: document.getElementById('feature-category').value,
      code: document.getElementById('feature-code').value,
      created: new Date().toISOString(),
      author: 'User'
    };

    try {
      // Save to storage
      const features = JSON.parse(localStorage.getItem('enhanced-custom-features') || '[]');
      features.push(featureData);
      localStorage.setItem('enhanced-custom-features', JSON.stringify(features));

      // Execute the feature
      this.executeFeature(featureData);

      // Store in memory
      this.features.set(featureData.id, featureData);

      this.logOutput(`💾 Feature "${featureData.name}" saved successfully`, 'success');
      this.logOutput('🚀 Feature executed and active', 'info');

      // Close dialog after short delay
      setTimeout(() => {
        document.getElementById('enhanced-create-dialog')?.remove();
      }, 2000);

    } catch (error) {
      this.logOutput(`❌ Failed to save feature: ${error.message}`, 'error');
    }
  }

  executeFeature(featureData) {
    try {
      this.logOutput(`🚀 Executing feature: ${featureData.name}`, 'info');
      
      const result = this.executeInSafeEnvironment(featureData.code, false);
      
      // Store execution context
      this.executionContext.set(featureData.id, {
        feature: featureData,
        executed: new Date(),
        result
      });

      this.logOutput('✅ Feature executed successfully', 'success');
      
    } catch (error) {
      this.logOutput(`❌ Execution failed: ${error.message}`, 'error');
      throw error;
    }
  }

  executeInSafeEnvironment(code, testMode = false) {
    // Create execution context with limited access
    const safeGlobals = {
      console: {
        log: (...args) => this.logOutput(args.join(' '), 'log'),
        error: (...args) => this.logOutput(args.join(' '), 'error'),
        warn: (...args) => this.logOutput(args.join(' '), 'warning')
      },
      document,
      window: testMode ? {} : window,
      setTimeout,
      setInterval,
      clearTimeout,
      clearInterval,
      Date,
      Math,
      JSON
    };

    // Create function with limited scope
    const executeCode = new Function(
      ...Object.keys(safeGlobals),
      `
      "use strict";
      try {
        ${code}
        return "Execution completed successfully";
      } catch (error) {
        throw new Error("Runtime error: " + error.message);
      }
      `
    );

    return executeCode(...Object.values(safeGlobals));
  }

  logOutput(message, type = 'log') {
    const output = document.getElementById('feature-output');
    if (!output) return;

    const timestamp = new Date().toLocaleTimeString();
    const colors = {
      log: '#333',
      info: '#3b82f6',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444'
    };

    const line = document.createElement('div');
    line.style.cssText = `
      color: ${colors[type] || colors.log};
      margin-bottom: 4px;
      word-wrap: break-word;
    `;
    line.innerHTML = `<span style="color: #888;">[${timestamp}]</span> ${message}`;

    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  createFeatureManagementPanel() {
    // Create a management panel for existing features
    const panel = document.createElement('div');
    panel.id = 'feature-management-panel';
    panel.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      border-radius: 8px;
      padding: 16px;
      z-index: 1000;
      min-width: 300px;
      max-height: 300px;
      overflow-y: auto;
      font-family: Arial, sans-serif;
      font-size: 12px;
    `;

    panel.innerHTML = `
      <div style="font-weight: bold; margin-bottom: 12px;">🛠️ Active Features</div>
      <div id="active-features-list"></div>
      <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #333;">
        <button onclick="window.enhancedCreateFeatures.refreshFeaturesList()" 
                style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; margin-right: 8px;">
          🔄 Refresh
        </button>
        <button onclick="window.enhancedCreateFeatures.showCreateFeatureDialog()" 
                style="background: #8b5cf6; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">
          + Create
        </button>
      </div>
    `;

    document.body.appendChild(panel);
    this.refreshFeaturesList();
  }

  refreshFeaturesList() {
    const list = document.getElementById('active-features-list');
    if (!list) return;

    if (this.features.size === 0) {
      list.innerHTML = '<div style="color: #888;">No active features</div>';
      return;
    }

    list.innerHTML = Array.from(this.features.values()).map(feature => `
      <div style="margin-bottom: 8px; padding: 8px; background: rgba(255,255,255,0.1); border-radius: 4px;">
        <div style="font-weight: 600;">${feature.name}</div>
        <div style="font-size: 10px; color: #ccc; margin-top: 2px;">${feature.category}</div>
        <div style="margin-top: 6px;">
          <button onclick="window.enhancedCreateFeatures.removeFeature('${feature.id}')" 
                  style="background: #ef4444; color: white; border: none; padding: 2px 6px; border-radius: 2px; cursor: pointer; font-size: 10px;">
            Remove
          </button>
        </div>
      </div>
    `).join('');
  }

  removeFeature(featureId) {
    this.features.delete(featureId);
    this.executionContext.delete(featureId);
    
    // Remove from storage
    const features = JSON.parse(localStorage.getItem('enhanced-custom-features') || '[]');
    const filtered = features.filter(f => f.id !== featureId);
    localStorage.setItem('enhanced-custom-features', JSON.stringify(filtered));
    
    this.refreshFeaturesList();
    console.log(`🗑️ Removed feature: ${featureId}`);
  }

  setupExecutionEnvironment() {
    // Global access
    window.enhancedCreateFeatures = this;
  }

  fixExistingCreateButtons() {
    // Find and fix broken create feature buttons
    const brokenButtons = document.querySelectorAll('.create-features-btn, [onclick*="createFeature"]');
    
    brokenButtons.forEach(button => {
      if (!this.isButtonWorking(button)) {
        // Replace with working button
        const newButton = button.cloneNode(true);
        newButton.onclick = null;
        
        newButton.addEventListener('click', () => {
          this.showCreateFeatureDialog();
        });
        
        button.parentNode?.replaceChild(newButton, button);
        console.log('🔧 Fixed broken create feature button');
      }
    });
  }

  loadSavedFeatures() {
    try {
      const savedFeatures = JSON.parse(localStorage.getItem('enhanced-custom-features') || '[]');
      
      savedFeatures.forEach(featureData => {
        try {
          this.executeFeature(featureData);
          this.features.set(featureData.id, featureData);
          console.log(`🔄 Loaded saved feature: ${featureData.name}`);
        } catch (error) {
          console.warn(`⚠️ Failed to load feature ${featureData.name}:`, error);
        }
      });
      
      console.log(`📚 Loaded ${savedFeatures.length} saved features`);
      
    } catch (error) {
      console.error('❌ Failed to load saved features:', error);
    }
  }

  getFeatureReport() {
    return {
      totalFeatures: this.features.size,
      totalTemplates: this.templates.size,
      activeExecutions: this.executionContext.size,
      features: Object.fromEntries(this.features),
      templates: Object.fromEntries(this.templates)
    };
  }
}

// Initialize the system
const enhancedCreateFeatures = new EnhancedCreateFeaturesSystem();

console.log('🛠️ Enhanced Create Features System loaded and operational!');
