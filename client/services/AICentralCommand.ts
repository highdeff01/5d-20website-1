/**
 * AI Central Command - Orchestrates all AI services and inter-AI communication
 * This is the brain that coordinates multiple AI systems working together
 */

interface AIAgent {
  id: string;
  name: string;
  type:
    | "auto-fix"
    | "monitoring"
    | "validation"
    | "analysis"
    | "database"
    | "prediction";
  status: "active" | "idle" | "busy" | "error";
  lastActivity: Date;
  capabilities: string[];
  currentTasks: AITask[];
  performance: {
    successRate: number;
    avgResponseTime: number;
    totalTasks: number;
    completedTasks: number;
  };
}

interface AITask {
  id: string;
  type: string;
  priority: "low" | "medium" | "high" | "critical";
  assignedTo: string[];
  status: "pending" | "in-progress" | "completed" | "failed" | "escalated";
  data: any;
  createdAt: Date;
  updatedAt: Date;
  results?: any;
  collaborators?: string[];
}

interface AIMessage {
  id: string;
  from: string;
  to: string | "broadcast";
  type: "request" | "response" | "notification" | "alert" | "suggestion";
  content: any;
  timestamp: Date;
  priority: number;
  requiresResponse: boolean;
}

interface DatabaseEntry {
  id: string;
  type:
    | "error"
    | "fix-attempt"
    | "suggestion"
    | "detection"
    | "result"
    | "communication";
  agentId: string;
  data: any;
  timestamp: Date;
  metadata: {
    page: string;
    user?: string;
    severity?: string;
    category?: string;
  };
}

class AICentralCommand {
  private static instance: AICentralCommand;
  private agents: Map<string, AIAgent> = new Map();
  private messageQueue: AIMessage[] = [];
  private taskQueue: AITask[] = [];
  private database: DatabaseEntry[] = [];
  private isInitialized = false;
  private eventBus: EventTarget = new EventTarget();

  static getInstance(): AICentralCommand {
    if (!AICentralCommand.instance) {
      AICentralCommand.instance = new AICentralCommand();
    }
    return AICentralCommand.instance;
  }

  async initialize() {
    if (this.isInitialized) return;

    console.log("🧠 AI Central Command: Initializing...");

    // Load database from localStorage/IndexedDB
    await this.loadDatabase();

    // Register core AI agents
    await this.registerCoreAgents();

    // Start communication processor
    this.startCommunicationProcessor();

    // Start task scheduler
    this.startTaskScheduler();

    // Start health monitoring
    this.startHealthMonitoring();

    this.isInitialized = true;
    console.log(
      "✅ AI Central Command: Online with",
      this.agents.size,
      "agents",
    );

    // Announce system startup
    await this.broadcast("system-startup", {
      message: "AI Central Command is now online",
      agentCount: this.agents.size,
      timestamp: new Date(),
    });
  }

  // ===== AGENT MANAGEMENT =====

  async registerAgent(
    agent: Omit<AIAgent, "lastActivity" | "currentTasks" | "performance">,
  ): Promise<void> {
    const fullAgent: AIAgent = {
      ...agent,
      lastActivity: new Date(),
      currentTasks: [],
      performance: {
        successRate: 100,
        avgResponseTime: 0,
        totalTasks: 0,
        completedTasks: 0,
      },
    };

    this.agents.set(agent.id, fullAgent);

    await this.logToDatabase({
      type: "communication",
      agentId: "central",
      data: {
        action: "agent-registered",
        agent: fullAgent,
      },
      metadata: {
        page: window.location.pathname,
      },
    });

    console.log(`🤖 AI Central: Registered agent ${agent.name} (${agent.id})`);
  }

  private async registerCoreAgents() {
    const coreAgents = [
      {
        id: "auto-fix-001",
        name: "Auto Fix Agent",
        type: "auto-fix" as const,
        status: "active" as const,
        capabilities: [
          "dom-manipulation",
          "error-fixing",
          "ui-enhancement",
          "code-injection",
        ],
      },
      {
        id: "monitor-001",
        name: "System Monitor",
        type: "monitoring" as const,
        status: "active" as const,
        capabilities: [
          "error-detection",
          "performance-monitoring",
          "user-behavior-tracking",
        ],
      },
      {
        id: "validator-001",
        name: "Validation Agent",
        type: "validation" as const,
        status: "active" as const,
        capabilities: [
          "code-validation",
          "security-check",
          "performance-analysis",
        ],
      },
      {
        id: "predictor-001",
        name: "Prediction Engine",
        type: "prediction" as const,
        status: "active" as const,
        capabilities: [
          "error-prediction",
          "user-intent-analysis",
          "optimization-suggestions",
        ],
      },
      {
        id: "database-001",
        name: "Database Manager",
        type: "database" as const,
        status: "active" as const,
        capabilities: [
          "data-persistence",
          "pattern-analysis",
          "historical-tracking",
        ],
      },
    ];

    for (const agent of coreAgents) {
      await this.registerAgent(agent);
    }
  }

  // ===== TASK MANAGEMENT =====

  async createTask(
    taskData: Omit<AITask, "id" | "createdAt" | "updatedAt" | "status">,
  ): Promise<string> {
    const task: AITask = {
      ...taskData,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.taskQueue.push(task);

    // Assign to capable agents
    await this.assignTaskToAgents(task);

    await this.logToDatabase({
      type: "communication",
      agentId: "central",
      data: {
        action: "task-created",
        task,
      },
      metadata: {
        page: window.location.pathname,
      },
    });

    return task.id;
  }

  private async assignTaskToAgents(task: AITask) {
    const capableAgents = Array.from(this.agents.values()).filter(
      (agent) =>
        agent.status === "active" && this.agentCanHandleTask(agent, task),
    );

    if (capableAgents.length === 0) {
      console.warn(`⚠️ No capable agents found for task ${task.id}`);
      return;
    }

    // Assign to best agent based on performance and workload
    const bestAgent = capableAgents.reduce((best, current) => {
      const bestScore =
        best.performance.successRate - best.currentTasks.length * 10;
      const currentScore =
        current.performance.successRate - current.currentTasks.length * 10;
      return currentScore > bestScore ? current : best;
    });

    bestAgent.currentTasks.push(task);
    task.assignedTo = [bestAgent.id];

    // Notify agent of new task
    await this.sendMessage({
      from: "central",
      to: bestAgent.id,
      type: "request",
      content: {
        action: "execute-task",
        task,
      },
      priority: this.getTaskPriority(task.priority),
      requiresResponse: true,
    });

    console.log(`📋 Task ${task.id} assigned to ${bestAgent.name}`);
  }

  private agentCanHandleTask(agent: AIAgent, task: AITask): boolean {
    const taskCapabilities = this.getRequiredCapabilities(task.type);
    return taskCapabilities.some((cap) => agent.capabilities.includes(cap));
  }

  private getRequiredCapabilities(taskType: string): string[] {
    const capabilityMap: Record<string, string[]> = {
      "fix-ui-issue": ["dom-manipulation", "ui-enhancement"],
      "fix-error": ["error-fixing", "code-injection"],
      "validate-fix": ["code-validation", "security-check"],
      "monitor-system": ["error-detection", "performance-monitoring"],
      "predict-issues": ["error-prediction", "pattern-analysis"],
    };

    return capabilityMap[taskType] || [];
  }

  // ===== INTER-AI COMMUNICATION =====

  async sendMessage(
    messageData: Omit<AIMessage, "id" | "timestamp">,
  ): Promise<void> {
    const message: AIMessage = {
      ...messageData,
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    };

    this.messageQueue.push(message);

    // Log communication
    await this.logToDatabase({
      type: "communication",
      agentId: message.from,
      data: {
        action: "message-sent",
        message,
      },
      metadata: {
        page: window.location.pathname,
      },
    });

    // Emit event for real-time processing
    this.eventBus.dispatchEvent(
      new CustomEvent("ai-message", { detail: message }),
    );
  }

  async broadcast(
    type: string,
    content: any,
    priority: number = 1,
  ): Promise<void> {
    await this.sendMessage({
      from: "central",
      to: "broadcast",
      type: "notification",
      content: { type, ...content },
      priority,
      requiresResponse: false,
    });
  }

  async requestCollaboration(
    taskId: string,
    requestingAgent: string,
    requiredCapabilities: string[],
  ): Promise<string[]> {
    const availableAgents = Array.from(this.agents.values()).filter(
      (agent) =>
        agent.id !== requestingAgent &&
        agent.status === "active" &&
        requiredCapabilities.some((cap) => agent.capabilities.includes(cap)),
    );

    const collaborators = availableAgents.slice(0, 3); // Max 3 collaborators

    for (const collaborator of collaborators) {
      await this.sendMessage({
        from: requestingAgent,
        to: collaborator.id,
        type: "request",
        content: {
          action: "collaborate",
          taskId,
          requiredCapabilities,
        },
        priority: 5,
        requiresResponse: true,
      });
    }

    return collaborators.map((c) => c.id);
  }

  // ===== DATABASE OPERATIONS =====

  async logToDatabase(
    entry: Omit<DatabaseEntry, "id" | "timestamp">,
  ): Promise<void> {
    const dbEntry: DatabaseEntry = {
      ...entry,
      id: `db-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    };

    this.database.push(dbEntry);

    // Keep only last 1000 entries to prevent memory issues
    if (this.database.length > 1000) {
      this.database = this.database.slice(-1000);
    }

    // Persist to localStorage
    try {
      localStorage.setItem(
        "ai-central-database",
        JSON.stringify(this.database.slice(-500)),
      );
    } catch (error) {
      console.warn("Failed to persist AI database to localStorage:", error);
    }

    // Analyze patterns for new insights
    this.analyzePatterns();
  }

  private async loadDatabase(): Promise<void> {
    try {
      const stored = localStorage.getItem("ai-central-database");
      if (stored) {
        this.database = JSON.parse(stored);
        console.log(`📚 Loaded ${this.database.length} database entries`);
      }
    } catch (error) {
      console.warn("Failed to load AI database:", error);
      this.database = [];
    }
  }

  async queryDatabase(
    filters: Partial<DatabaseEntry>,
  ): Promise<DatabaseEntry[]> {
    return this.database.filter((entry) => {
      return Object.entries(filters).every(([key, value]) => {
        if (key === "metadata" && typeof value === "object") {
          return Object.entries(value).every(
            ([metaKey, metaValue]) =>
              (entry.metadata as any)[metaKey] === metaValue,
          );
        }
        return (entry as any)[key] === value;
      });
    });
  }

  // ===== PATTERN ANALYSIS =====

  private analyzePatterns(): void {
    // Analyze recent errors for patterns
    const recentErrors = this.database
      .filter(
        (entry) =>
          entry.type === "error" &&
          Date.now() - entry.timestamp.getTime() < 24 * 60 * 60 * 1000,
      )
      .slice(-50);

    if (recentErrors.length > 3) {
      // Look for recurring error patterns
      const errorPatterns = this.findErrorPatterns(recentErrors);

      if (errorPatterns.length > 0) {
        this.createPredictiveTask(errorPatterns);
      }
    }
  }

  private findErrorPatterns(errors: DatabaseEntry[]): any[] {
    const patterns: Record<string, number> = {};

    errors.forEach((error) => {
      const key = `${error.metadata.page}-${error.data.type || "unknown"}`;
      patterns[key] = (patterns[key] || 0) + 1;
    });

    return Object.entries(patterns)
      .filter(([, count]) => count >= 2)
      .map(([pattern, count]) => ({ pattern, count }));
  }

  private async createPredictiveTask(patterns: any[]): Promise<void> {
    await this.createTask({
      type: "predict-issues",
      priority: "medium",
      assignedTo: [],
      data: {
        patterns,
        action: "analyze-and-prevent",
        recommendations: [],
      },
    });
  }

  // ===== SYSTEM PROCESSORS =====

  private startCommunicationProcessor(): void {
    setInterval(() => {
      this.processPendingMessages();
    }, 1000);
  }

  private async processPendingMessages(): Promise<void> {
    const pendingMessages = this.messageQueue.splice(0, 10); // Process 10 at a time

    for (const message of pendingMessages) {
      if (message.to === "broadcast") {
        // Broadcast to all agents
        for (const agent of this.agents.values()) {
          this.deliverMessageToAgent(agent.id, message);
        }
      } else {
        // Direct message
        this.deliverMessageToAgent(message.to, message);
      }
    }
  }

  private async deliverMessageToAgent(
    agentId: string,
    message: AIMessage,
  ): Promise<void> {
    const agent = this.agents.get(agentId);
    if (!agent) return;

    // Update agent activity
    agent.lastActivity = new Date();

    // Emit event for agent to process
    this.eventBus.dispatchEvent(
      new CustomEvent(`agent-${agentId}-message`, {
        detail: message,
      }),
    );
  }

  private startTaskScheduler(): void {
    setInterval(() => {
      this.processTaskQueue();
    }, 2000);
  }

  private async processTaskQueue(): Promise<void> {
    const pendingTasks = this.taskQueue.filter(
      (task) => task.status === "pending" && task.assignedTo.length === 0,
    );

    for (const task of pendingTasks.slice(0, 5)) {
      await this.assignTaskToAgents(task);
    }
  }

  private startHealthMonitoring(): void {
    setInterval(() => {
      this.monitorAgentHealth();
    }, 30000); // Every 30 seconds
  }

  private async monitorAgentHealth(): Promise<void> {
    const now = Date.now();

    for (const agent of this.agents.values()) {
      const timeSinceActivity = now - agent.lastActivity.getTime();

      if (timeSinceActivity > 5 * 60 * 1000) {
        // 5 minutes
        agent.status = "idle";
      }

      if (timeSinceActivity > 15 * 60 * 1000) {
        // 15 minutes
        agent.status = "error";
        console.warn(`⚠️ Agent ${agent.name} appears to be unresponsive`);
      }
    }
  }

  // ===== UTILITY METHODS =====

  private getTaskPriority(priority: string): number {
    const priorityMap = { low: 1, medium: 3, high: 7, critical: 10 };
    return priorityMap[priority as keyof typeof priorityMap] || 1;
  }

  // ===== COMPATIBILITY METHODS (for existing services) =====

  static async processCommand(command: any): Promise<any> {
    const instance = AICentralCommand.getInstance();
    await instance.initialize();

    // Log the command to database
    await instance.logToDatabase({
      type: "communication",
      agentId: "legacy-command",
      data: {
        action: "process-command",
        command,
      },
      metadata: {
        page: window.location.pathname,
      },
    });

    // Return a basic response for compatibility
    return {
      success: true,
      message: "Command processed by Central Command",
      timestamp: new Date().toISOString(),
    };
  }

  static async reportError(type: string, data: any): Promise<void> {
    const instance = AICentralCommand.getInstance();
    await instance.initialize();

    await instance.logToDatabase({
      type: "error",
      agentId: "legacy-reporter",
      data: {
        errorType: type,
        ...data,
      },
      metadata: {
        page: window.location.pathname,
        severity: "medium",
      },
    });
  }

  static async reportHealthStatus(
    agentId: string,
    healthData: any,
  ): Promise<void> {
    const instance = AICentralCommand.getInstance();
    await instance.initialize();

    await instance.logToDatabase({
      type: "communication",
      agentId,
      data: {
        action: "health-report",
        health: healthData,
      },
      metadata: {
        page: window.location.pathname,
      },
    });
  }

  static getSystemHealth(): any {
    // Return basic health data for compatibility
    return {
      status: "healthy",
      uptime: Date.now(),
      activeServices: 5,
    };
  }

  // ===== PUBLIC API =====

  getAgents(): AIAgent[] {
    return Array.from(this.agents.values());
  }

  getActiveTasks(): AITask[] {
    return this.taskQueue.filter(
      (task) => task.status === "pending" || task.status === "in-progress",
    );
  }

  async getSystemStatus() {
    const activeAgents = Array.from(this.agents.values()).filter(
      (a) => a.status === "active",
    );
    const recentErrors = await this.queryDatabase({
      type: "error",
      metadata: { page: window.location.pathname },
    });

    return {
      totalAgents: this.agents.size,
      activeAgents: activeAgents.length,
      pendingTasks: this.taskQueue.filter((t) => t.status === "pending").length,
      recentErrors: recentErrors.slice(-10),
      systemHealth: (activeAgents.length / this.agents.size) * 100,
      lastActivity: Math.max(
        ...Array.from(this.agents.values()).map((a) =>
          a.lastActivity.getTime(),
        ),
      ),
    };
  }

  addEventListener(event: string, handler: (event: CustomEvent) => void): void {
    this.eventBus.addEventListener(event, handler as EventListener);
  }

  removeEventListener(
    event: string,
    handler: (event: CustomEvent) => void,
  ): void {
    this.eventBus.removeEventListener(event, handler as EventListener);
  }
}

export { AICentralCommand };
export default AICentralCommand;
