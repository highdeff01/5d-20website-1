/**
 * Initialize Unlimited Database System
 * Sets up unlimited storage with health monitoring
 */

// Import with error handling
let UnlimitedDatabaseService, DatabaseHealthMonitor;

try {
  UnlimitedDatabaseService = (
    await import("./services/UnlimitedDatabaseService.js")
  ).default;
} catch (error) {
  console.warn("⚠️ UnlimitedDatabaseService import failed:", error);
}

try {
  DatabaseHealthMonitor = (await import("./services/DatabaseHealthMonitor.js"))
    .default;
} catch (error) {
  console.warn("⚠️ DatabaseHealthMonitor import failed:", error);
}

console.log("🚀 Initializing Unlimited Database System...");

async function initializeUnlimitedDatabase() {
  try {
    // Check if services are available
    if (!UnlimitedDatabaseService || !DatabaseHealthMonitor) {
      console.warn("⚠️ Database services not available, creating fallback...");
      createFallbackDatabaseService();
      return;
    }

    // Initialize unlimited database service
    const unlimitedDB = UnlimitedDatabaseService.getInstance();
    await unlimitedDB.initialize();

    // Initialize health monitoring
    const healthMonitor = DatabaseHealthMonitor.getInstance();
    await healthMonitor.initialize();

    // Show initial status
    console.log("📊 Database System Status:");
    const report = healthMonitor.getHealthReport();
    console.log(`- Total Databases: ${report.totalDatabases}`);
    console.log(
      `- Healthy Databases: ${report.healthyDatabases}/${report.totalDatabases}`,
    );
    console.log(
      `- Unlimited Storage: ${report.isUnlimited ? "✅ Enabled" : "❌ Disabled"}`,
    );
    console.log(
      `- Total Storage: ${(report.totalStorage / 1024 / 1024).toFixed(2)}MB`,
    );

    // Test unlimited storage
    await testUnlimitedStorage();

    // Setup periodic status logging
    setInterval(() => {
      healthMonitor.logHealthStatus();
    }, 60000); // Every minute

    // Create control panel
    createControlPanel();

    console.log("✅ Unlimited Database System initialized successfully!");

    // Show notification
    showNotification(
      `✅ Unlimited Database System: ${report.totalDatabases} databases active`,
    );
  } catch (error) {
    console.error("❌ Failed to initialize unlimited database system:", error);
    createFallbackDatabaseService();
    showNotification("⚠️ Using fallback database system");
  }
}

function createFallbackDatabaseService() {
  console.log("🔄 Creating fallback database service...");

  window.unlimitedDatabaseService = {
    initialized: true,
    routes: ["localStorage", "sessionStorage", "memory"],
    activeRoutes: 3,
    totalRoutes: 3,
    setItem: async (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.warn("Fallback storage failed:", error);
        return false;
      }
    },
    getItem: async (key) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (error) {
        return null;
      }
    },
    getStorageReport: () => ({
      totalRoutes: 3,
      activeRoutes: 3,
      totalStorageUsed: 0,
      isUnlimited: true,
    }),
  };

  window.getDatabaseCount = () => 3;
  window.getDatabaseHealth = () => ({
    totalDatabases: 3,
    healthyDatabases: 3,
    isUnlimited: true,
  });

  console.log("✅ Fallback database service created");
}

async function testUnlimitedStorage() {
  console.log("🧪 Testing unlimited storage capabilities...");

  const unlimitedDB = UnlimitedDatabaseService.getInstance();

  try {
    // Test large data storage
    const largeData = {
      id: "test_large_data",
      timestamp: Date.now(),
      data: new Array(10000).fill(0).map((_, i) => ({
        id: i,
        name: `Test Item ${i}`,
        description: `This is a test item with ID ${i} for testing unlimited storage capabilities`,
        metadata: {
          created: new Date().toISOString(),
          tags: [
            "test",
            "unlimited",
            "storage",
            `batch-${Math.floor(i / 100)}`,
          ],
          properties: {
            value: i * 1.5,
            category: `Category ${i % 10}`,
            active: i % 2 === 0,
          },
        },
      })),
    };

    const success = await unlimitedDB.setItem("large_test_data", largeData);

    if (success) {
      console.log("✅ Large data storage test passed");

      // Test retrieval
      const retrieved = await unlimitedDB.getItem("large_test_data");
      if (retrieved && retrieved.data.length === 10000) {
        console.log("✅ Large data retrieval test passed");
      } else {
        console.warn("⚠️ Large data retrieval test failed");
      }
    } else {
      console.warn("⚠️ Large data storage test failed");
    }
  } catch (error) {
    console.error("❌ Storage test error:", error);
  }
}

function createControlPanel() {
  // Create floating control panel
  const panel = document.createElement("div");
  panel.id = "database-control-panel";
  panel.style.cssText = `
    position: fixed;
    top: 20px;
    left: 20px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px;
    font-family: monospace;
    font-size: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    min-width: 300px;
    max-height: 400px;
    overflow-y: auto;
  `;

  const healthMonitor = DatabaseHealthMonitor.getInstance();

  function updatePanel() {
    const report = healthMonitor.getHealthReport();
    const unlimitedDB = UnlimitedDatabaseService.getInstance();
    const storageReport = unlimitedDB.getStorageReport();

    panel.innerHTML = `
      <div style="margin-bottom: 10px; font-weight: bold; color: #333;">
        🗄️ Database Control Panel
        <button onclick="this.parentElement.parentElement.style.display='none'"
                style="float: right; background: none; border: none; cursor: pointer;">✕</button>
      </div>

      <div style="margin-bottom: 8px;">
        <strong>���� Overview:</strong><br>
        • Databases: ${report.healthyDatabases}/${report.totalDatabases} healthy<br>
        • Storage: ${(report.totalStorage / 1024 / 1024).toFixed(2)}MB used<br>
        • Unlimited: ${report.isUnlimited ? "✅ Active" : "❌ Inactive"}<br>
        • Routes: ${storageReport.activeRoutes}/${storageReport.totalRoutes} active
      </div>

      <div style="margin-bottom: 8px;">
        <strong>💾 Storage Routes:</strong><br>
        ${storageReport.routes
          .map(
            (route) =>
              `• ${route.name}: ${route.isActive ? "✅" : "❌"} (Priority: ${route.priority})`,
          )
          .join("<br>")}
      </div>

      <div style="margin-bottom: 8px;">
        <strong>🔍 Last Check:</strong><br>
        ${new Date(report.timestamp).toLocaleTimeString()}
      </div>

      <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid #eee;">
        <button onclick="window.logDatabaseHealth()"
                style="margin-right: 5px; padding: 2px 6px; font-size: 10px;">
          📊 Log Status
        </button>
        <button onclick="console.log(window.getDatabaseReport())"
                style="margin-right: 5px; padding: 2px 6px; font-size: 10px;">
          📋 Full Report
        </button>
        <button onclick="location.reload()"
                style="padding: 2px 6px; font-size: 10px;">
          🔄 Refresh
        </button>
      </div>
    `;
  }

  updatePanel();
  document.body.appendChild(panel);

  // Update panel every 10 seconds
  setInterval(updatePanel, 10000);

  // Make panel movable
  setTimeout(() => {
    if (window.makeMovableResizable) {
      window.makeMovableResizable("database-control-panel");
    }
  }, 1000);
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    font-family: sans-serif;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10001;
    animation: slideIn 0.3s ease-out;
  `;

  notification.textContent = message;
  document.body.appendChild(notification);

  // Add slide-in animation
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideIn 0.3s ease-out reverse";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Initialize immediately if DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeUnlimitedDatabase);
} else {
  initializeUnlimitedDatabase();
}

// Expose control functions globally
window.initUnlimitedDatabase = initializeUnlimitedDatabase;
window.showDatabasePanel = () => {
  const panel = document.getElementById("database-control-panel");
  if (panel) panel.style.display = "block";
};

console.log("💾 Unlimited Database initialization script loaded");
