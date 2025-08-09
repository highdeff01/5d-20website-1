import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Collections from "./pages/Collections";
import EnhancedCollections from "./pages/EnhancedCollections";
import CollectionDetail from "./pages/CollectionDetail";
import NotFound from "./pages/NotFound";
import Jewelry from "./pages/shop/Jewelry";
import HomeKitchen from "./pages/shop/HomeKitchen";
import Clothing from "./pages/shop/Clothing";
import ShoesAccessories from "./pages/shop/ShoesAccessories";
import Beauty from "./pages/shop/Beauty";
import UserShop from "./pages/shop/UserShop";
import ProductUpload from "./pages/admin/ProductUpload";
import UserManagement from "./pages/admin/UserManagement";
import DatabaseSettings from "./pages/admin/DatabaseSettings";
import SystemTest from "./pages/admin/SystemTest";
import SystemTester from "./pages/admin/SystemTester";
import SystemFixer from "./pages/admin/SystemFixer";
import ActualSystemTest from "./pages/admin/ActualSystemTest";
import AutoTestRunner from "./pages/admin/AutoTestRunner";
import SystemFix from "./pages/admin/SystemFix";
import CSVImageMatcher from "./pages/admin/CSVImageMatcher";
import CSVGenerator from "./pages/admin/CSVGenerator";
import SimpleCSVDebugger from "./pages/admin/SimpleCSVDebugger";
import CSVFilenameProcessor from "./pages/admin/CSVFilenameProcessor";
import AIImageRecognition from "./pages/admin/AIImageRecognition";
import NavigationAnalytics from "./pages/admin/NavigationAnalytics";
import AIMessages from "./pages/admin/AIMessages";
import AIContentManagement from "./pages/admin/AIContentManagement";
import AnalyticsDashboard from "./pages/admin/AnalyticsDashboard";
import TestInterface from "./pages/admin/TestInterface";
import UserProfile from "./pages/UserProfile";
import UserDashboard from "./pages/UserDashboard";
import UserSettings from "./pages/UserSettings";
import MonitoringDashboard from "./pages/MonitoringDashboard";
import LiveMonitoringDashboard from "./pages/admin/LiveMonitoringDashboard";
import AppInitializer from "./components/AppInitializer";
import AIMarketplace from "./pages/AIMarketplace";
import UserSearch from "./pages/UserSearch";
import LiveOffers from "./pages/LiveOffers";
import GuestUpload from "./pages/GuestUpload";
import AuthTest from "./pages/AuthTest";
import Auth from "./pages/Auth";
import SocialAccounts from "./pages/SocialAccounts";
import ProductPage from "./pages/products/ProductPage";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import MobileApp from "./pages/MobileApp";
import SellProducts from "./pages/SellProducts";
import Membership from "./pages/Membership";
import Signup from "./pages/Signup";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import MyItems from "./pages/MyItems";
import LearnMore from "./pages/LearnMore";
import Notifications from "./pages/Notifications";
import SendOffers from "./pages/SendOffers";
import Favorites from "./pages/Favorites";
import GuestDashboard from "./pages/GuestDashboard";
import UploadItems from "./pages/UploadItems";
import MemberChat from "./pages/MemberChat";
import Settings from "./pages/Settings";
import LiveCommunity from "./pages/LiveCommunity";
import AIManagementHub from "./pages/AIManagementHub";
import LiveModeToggle from "./components/LiveModeToggle";
import SystemStatusNotification from "./components/SystemStatusNotification";
import AINavigationToggle from "./components/AINavigationToggle";

// Initialize services
import AdminAccountService from "./services/AdminAccountService";
import LiveAIOfferMonitoring from "./services/LiveAIOfferMonitoring";
import "./services/InitializeAdmin"; // Force admin account creation
import "./services/AIUserInputPrompt"; // Initialize AI User Input Prompt system
import "./services/AIFixStatusManager"; // Initialize AI Fix Status Manager
import "./services/AITaskDatabase"; // Initialize AI Task Database
import "./services/AICoordinationEngine"; // Initialize AI Coordination Engine
import "./services/AICentralCommand"; // Initialize AI Central Command with main AI controller
import "./services/InteractiveAIVisualization"; // Initialize Interactive AI Visualization Canvas
import "./services/UserInteractionTracker"; // Initialize User Interaction Tracker
import "./services/AccountFeaturesMapper"; // Initialize Account Features Mapper
import "./services/StrategyExecutionMonitor"; // Initialize Strategy Execution Monitor AI
import "./services/PatternRecognitionAI"; // Initialize Pattern Recognition AI
import "./services/MainAIControllerMonitor"; // Initialize Main AI Controller Monitor
import "./services/PsychologyLogicAI"; // Initialize Psychology Logic AI for predictive analysis
import "./services/EnhancedScreenshotService"; // Initialize Enhanced Screenshot Service for error visualization

// Load simple AI canvas
import "./simple-ai-canvas.js"; // Simple AI Visualization Canvas

// Initialize Console Log Monitoring
import ConsoleLogMonitoringService from "./services/ConsoleLogMonitoringService";
import "./console-monitor-globals.js";

// Initialize Comprehensive AI Systems Integration
import "./ai-systems-init.js";

// Force Working Canvas (Emergency)
import "./force-canvas-movement.js";

// Enhanced AI Systems with Magnetic Field Visualization
import "./enhanced-ai-init.js";

// AI System Status Checker
import "./check-ai-status.js";

// Comprehensive AI System Fixes
import "./fixed-ai-systems-init.js";

// Verify UserIntent fixes
import "./verify-userintent-fix.js";

// Initialize Comprehensive AI Fix System
import "./services/ComprehensiveAIFixSystem";
import "./init-comprehensive-fix-system.js";

// Initialize Movable Resizable System
import "./init-movable-resizable.js";

// Initialize Unlimited Database System
import "./init-unlimited-database.js";

// Emergency Info and Fix System
import "./emergency-info-system.js";

// Comprehensive AI Fixes
import "./comprehensive-ai-fixes.js";

// Negative Feedback Analysis Canvas
import "./negative-feedback-canvas.js";

// Active AI Collaboration Network
import "./active-ai-collaboration-network.js";

// AI Task Monitoring System
import "./ai-task-monitoring-system.js";

// Canvas Tabbed System
import "./canvas-tabbed-system.js";

// Canvas Metrics System
import "./canvas-metrics-system.js";

// Visual AI Training System
import "./visual-ai-training-system.js";

// Enhanced Create Features System
import "./enhanced-create-features-system.js";

// AI Status and Activity Tracker
import "./ai-status-activity-tracker.js";

// AI Assistant Messenger
import "./ai-assistant-messenger.js";

// Quick Actions System
import "./quick-actions-system.js";

// Master AI Controller System
import "./ai-master-controller/ScreenshotOCRService.js";
import "./ai-master-controller/CanvasInteractionTools.js";
import "./ai-master-controller/AgentManager.js";
import "./ai-master-controller/ComponentMonitor.js";
import "./ai-master-controller/CodeUploadManager.js";
import "./ai-master-controller/EnhancedCanvasViewer.js";
import "./ai-master-controller/AgentBehaviorMonitor.js";
import "./ai-master-controller/MasterAIController.js";
import "./ai-master-controller/MasterAITab.js";
import "./ai-master-controller/SystemValidatorFix.js";

// Notification System and AI Entity Fixes
import "./notification-and-ai-fixes.js";

// Enhanced AI Canvas Integration
import "./enhanced-ai-canvas-integration.js";

// Canvas and AI Control Center Fixes
import "./canvas-and-control-center-fixes.js";

// Homepage and Database Fixes
import "./homepage-and-database-fixes.js";

// Interactive AI Control System
import "./interactive-ai-control-system.js";

// Enhanced Control Panel Fixes
import "./enhanced-control-panel-fixes.js";

// Enhanced Systems Integration
import "./enhanced-systems-integration.js";

// Critical System Fixes
import "./critical-system-fixes.js";

// Comprehensive System Validator
import "./comprehensive-system-validator.js";

// Advanced AI Reactivation System
import "./advanced-ai-reactivation-system.js";

// Emergency Storage Cleanup
import "./emergency-storage-cleanup.js";

// Advanced AI Collaboration System
import "./advanced-ai-collaboration-system.js";

// AI Systems Fix
import "./ai-systems-fix.js";

// Auto-initialize services
AdminAccountService; // This will create the head admin account
LiveAIOfferMonitoring; // This will start the live monitoring

// Initialize Console Log Monitoring
if (typeof window !== "undefined") {
  window.ConsoleLogMonitoringService = ConsoleLogMonitoringService;

  // Start console monitoring
  const consoleMonitor = ConsoleLogMonitoringService.getInstance();
  consoleMonitor
    .startMonitoring()
    .then(() => {
      console.log("🔍 Console Log Monitoring initialized");
    })
    .catch((error) => {
      console.error("❌ Failed to initialize console monitoring:", error);
    });

  // Initialize Advanced AI Canvas System
  import("./services/AdvancedAICanvasManager").then(
    ({ advancedAICanvasManager }) => {
      advancedAICanvasManager
        .initialize()
        .then(() => {
          console.log("🚀 Advanced AI Canvas Manager initialized");
        })
        .catch((error) => {
          console.error("❌ Failed to initialize AI Canvas Manager:", error);
        });
    },
  );

  // Initialize Canvas Error Fix AI
  import("./services/CanvasErrorFixAI").then(({ canvasErrorFixAI }) => {
    canvasErrorFixAI
      .startMonitoring()
      .then(() => {
        console.log("🔧 Canvas Error Fix AI started");
      })
      .catch((error) => {
        console.error("❌ Failed to start Canvas Error Fix AI:", error);
      });
  });

  // Initialize User Intent Analysis AI
  import("./services/UserIntentAnalysisAI").then(({ userIntentAnalysisAI }) => {
    userIntentAnalysisAI
      .startAnalysis()
      .then(() => {
        console.log("🧠 User Intent Analysis AI started");
      })
      .catch((error) => {
        console.error("❌ Failed to start User Intent Analysis AI:", error);
      });
  });

  // Initialize Self-Learning AI System
  import("./services/SelfLearningAISystem").then(({ selfLearningAISystem }) => {
    selfLearningAISystem
      .startLearning()
      .then(() => {
        console.log("🧠 Self-Learning AI System started");
      })
      .catch((error) => {
        console.error("❌ Failed to start Self-Learning AI:", error);
      });
  });

  // Initialize AI Knowledge Database
  import("./services/AIKnowledgeDatabase").then(({ aiKnowledgeDatabase }) => {
    aiKnowledgeDatabase
      .startSession("current_user")
      .then(() => {
        console.log("📚 AI Knowledge Database started");
      })
      .catch((error) => {
        console.error("❌ Failed to start AI Knowledge Database:", error);
      });
  });
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppInitializer>
        <Toaster />
        <Sonner />
        <LiveModeToggle />
        <SystemStatusNotification />
        <AINavigationToggle />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/collections" element={<Collections />} />
            <Route
              path="/enhanced-collections"
              element={<EnhancedCollections />}
            />
            <Route
              path="/collections/:collectionId"
              element={<CollectionDetail />}
            />
            <Route path="/shop/jewelry" element={<Jewelry />} />
            <Route path="/shop/home-kitchen" element={<HomeKitchen />} />
            <Route path="/shop/clothing" element={<Clothing />} />
            <Route
              path="/shop/shoes-accessories"
              element={<ShoesAccessories />}
            />
            <Route path="/shop/beauty" element={<Beauty />} />
            <Route path="/shop/:username" element={<UserShop />} />
            <Route path="/admin/products" element={<ProductUpload />} />
            <Route path="/admin/product-upload" element={<ProductUpload />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/database" element={<DatabaseSettings />} />
            <Route path="/admin/messages" element={<AIMessages />} />
            <Route path="/admin/ai-content" element={<AIContentManagement />} />
            <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/admin/test-interface" element={<TestInterface />} />
            <Route path="/admin/test" element={<SystemTest />} />
            <Route path="/admin/system-tester" element={<SystemTester />} />
            <Route path="/admin/system-fixer" element={<SystemFixer />} />
            <Route path="/admin/live-test" element={<ActualSystemTest />} />
            <Route path="/admin/auto-test" element={<AutoTestRunner />} />
            <Route path="/admin/fix-all" element={<SystemFix />} />
            <Route path="/admin/csv-matcher" element={<CSVImageMatcher />} />
            <Route path="/admin/csv-generator" element={<CSVGenerator />} />
            <Route path="/admin/csv-debug" element={<SimpleCSVDebugger />} />
            <Route
              path="/admin/csv-filename"
              element={<CSVFilenameProcessor />}
            />
            <Route
              path="/admin/ai-image-recognition"
              element={<AIImageRecognition />}
            />
            <Route
              path="/admin/navigation-analytics"
              element={<NavigationAnalytics />}
            />
            <Route path="/admin/monitoring" element={<MonitoringDashboard />} />
            <Route
              path="/admin/live-monitoring"
              element={<LiveMonitoringDashboard />}
            />
            <Route path="/ai-marketplace" element={<AIMarketplace />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/user-settings" element={<UserSettings />} />
            <Route path="/live-community" element={<LiveCommunity />} />
            <Route path="/ai-management" element={<AIManagementHub />} />
            <Route path="/social-accounts" element={<SocialAccounts />} />
            <Route path="/product/:productId" element={<ProductPage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mobile-app" element={<MobileApp />} />
            <Route path="/sell-products" element={<SellProducts />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/signin" element={<Auth />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/my-items" element={<MyItems />} />
            <Route path="/learn-more" element={<LearnMore />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/send-offers" element={<SendOffers />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/guest-dashboard" element={<GuestDashboard />} />
            <Route path="/upload-items" element={<UploadItems />} />
            <Route path="/member-chat" element={<MemberChat />} />
            <Route path="/users" element={<UserSearch />} />
            <Route path="/upload" element={<ProductUpload />} />
            <Route path="/guest-upload" element={<GuestUpload />} />
            <Route path="/auth-test" element={<AuthTest />} />
            <Route path="/offers" element={<LiveOffers />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppInitializer>
    </TooltipProvider>
  </QueryClientProvider>
);

// Prevent duplicate createRoot calls in development mode
const container = document.getElementById("root")!;
const rootElement = container as any;

if (!rootElement._reactRoot) {
  rootElement._reactRoot = createRoot(container);
}

rootElement._reactRoot.render(<App />);
