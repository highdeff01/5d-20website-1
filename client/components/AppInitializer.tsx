// App Initializer Component
// Starts real-time synchronization and system monitoring on app startup

import { useEffect } from "react";
import RealTimeSyncService from "../services/RealTimeSync";
import MonitoringService from "../services/MonitoringService";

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

      syncService.stopSync();
      monitoringService.stopMonitoring();

      console.log("🔄 Services stopped");
    };
  }, []);

  return <>{children}</>;
};

export default AppInitializer;
