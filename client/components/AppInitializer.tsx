// Simplified App Initializer Component
// Provides basic initialization without blocking app startup
// DISABLED AUTO-SERVICES: No canvas, no auto-reload, clean homepage

import { useEffect } from "react";
import { disableAllCanvases } from "../utils/disableCanvas";

const AppInitializer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    const initializeBasicServices = async () => {
      try {
        console.log("🚀 App initializer started (services disabled for clean homepage)");

        // Activate canvas disabler immediately
        disableAllCanvases();

        // DISABLED: All auto-initializing services that create canvas or reload page
        // Users can enable specific AI features from the AI Management Hub if needed

        console.log("✅ App initialized without intrusive services");
        console.log("🚫 Canvas disabler active - all canvases blocked");

      } catch (error) {
        console.warn("⚠️ Initialization error:", error);
      }
    };

    // Initialize services immediately
    initializeBasicServices();
  }, []);

  return <>{children}</>;
};

export default AppInitializer;
