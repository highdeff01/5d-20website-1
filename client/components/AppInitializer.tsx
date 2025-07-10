// App Initializer Component
// Starts real-time synchronization and system monitoring on app startup

import { useEffect } from "react";
import RealTimeSyncService from "../services/RealTimeSync";
import MonitoringService from "../services/MonitoringService";
import OffersService from "../services/OffersService";
import TagAlongService from "../services/TagAlongService";
import AIContentAnalyzer from "../services/AIContentAnalyzer";
import UserNotificationService from "../services/UserNotificationService";

const AppInitializer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    const initializeServices = async () => {
      try {
        console.log("🚀 Initializing Lilly's Thrift services...");

        // Start real-time synchronization
        const syncService = RealTimeSyncService.getInstance();
        syncService.startSync();

        // Start monitoring service
        const monitoringService = MonitoringService.getInstance();
        monitoringService.startMonitoring();

        // Initialize offers service
        const offersService = OffersService.getInstance();
        console.log("📊 Offers service initialized");

        // Initialize tag along service
        const tagAlongService = TagAlongService.getInstance();
        console.log("🔗 Tag along service initialized");

        console.log("✅ All services initialized successfully");
      } catch (error) {
        console.error("❌ Error initializing services:", error);
      }
    };

    initializeServices();

    // Cleanup on unmount
    return () => {
      const syncService = RealTimeSyncService.getInstance();
      const monitoringService = MonitoringService.getInstance();
      const offersService = OffersService.getInstance();
      const tagAlongService = TagAlongService.getInstance();

      syncService.stopSync();
      monitoringService.stopMonitoring();
      offersService.destroy();
      tagAlongService.destroy();

      console.log("🔄 Services stopped");
    };
  }, []);

  return <>{children}</>;
};

export default AppInitializer;
