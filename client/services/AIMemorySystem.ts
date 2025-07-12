// Advanced AI Memory and Context Management System
// Based on extending AIs conversation - implementing LLM-like memory persistence

export interface AIMemoryContext {
  id: string;
  aiId: string;
  conversationId: string;
  timestamp: string;
  context: {
    userInput: string;
    aiResponse: string;
    actionTaken: string;
    results: any;
    relatedTasks: string[];
    collaboratingAIs: string[];
  };
  metadata: {
    priority: "critical" | "high" | "medium" | "low";
    category: string;
    tags: string[];
    success: boolean;
    errorDetails?: string;
  };
}

export interface AIConversationHistory {
  id: string;
  participantAIs: string[];
  startTime: string;
  lastActivity: string;
  totalInteractions: number;
  context: AIMemoryContext[];
  summary: string;
  outcomes: string[];
}

class AIMemorySystemService {
  private memoryStorage: Map<string, AIMemoryContext[]> = new Map();
  private conversationHistory: Map<string, AIConversationHistory> = new Map();
  private contextCache: Map<string, any> = new Map();

  constructor() {
    this.initializeMemorySystem();
    this.startMemoryPersistence();
  }

  private initializeMemorySystem() {
    // Load existing memory from localStorage
    this.loadMemoryFromStorage();

    // Initialize AI conversation tracking
    this.setupConversationTracking();

    console.log("🧠 AI Memory System initialized with persistent context");
  }

  // Save context memory like an LLM
  saveContext(aiId: string, context: Partial<AIMemoryContext>): string {
    const contextId = `context_${aiId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const fullContext: AIMemoryContext = {
      id: contextId,
      aiId,
      conversationId:
        context.conversationId || this.getCurrentConversationId(aiId),
      timestamp: new Date().toISOString(),
      context: {
        userInput: context.context?.userInput || "",
        aiResponse: context.context?.aiResponse || "",
        actionTaken: context.context?.actionTaken || "",
        results: context.context?.results || {},
        relatedTasks: context.context?.relatedTasks || [],
        collaboratingAIs: context.context?.collaboratingAIs || [],
      },
      metadata: {
        priority: context.metadata?.priority || "medium",
        category: context.metadata?.category || "general",
        tags: context.metadata?.tags || [],
        success: context.metadata?.success ?? true,
        errorDetails: context.metadata?.errorDetails,
      },
    };

    // Store in memory
    if (!this.memoryStorage.has(aiId)) {
      this.memoryStorage.set(aiId, []);
    }
    this.memoryStorage.get(aiId)!.push(fullContext);

    // Cache for quick access
    this.contextCache.set(contextId, fullContext);

    // Persist to storage
    this.persistMemoryToStorage();

    console.log(`🧠 Context saved for AI ${aiId}:`, contextId);
    return contextId;
  }

  // Retrieve context with full history
  getContext(aiId: string, limit: number = 50): AIMemoryContext[] {
    const contexts = this.memoryStorage.get(aiId) || [];
    return contexts
      .slice(-limit)
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      );
  }

  // Get related context by tags or keywords
  getRelatedContext(
    aiId: string,
    keywords: string[],
    category?: string,
  ): AIMemoryContext[] {
    const contexts = this.memoryStorage.get(aiId) || [];

    return contexts.filter((context) => {
      const matchesKeywords = keywords.some(
        (keyword) =>
          context.context.userInput
            .toLowerCase()
            .includes(keyword.toLowerCase()) ||
          context.context.aiResponse
            .toLowerCase()
            .includes(keyword.toLowerCase()) ||
          context.metadata.tags.some((tag) =>
            tag.toLowerCase().includes(keyword.toLowerCase()),
          ),
      );

      const matchesCategory = category
        ? context.metadata.category === category
        : true;

      return matchesKeywords && matchesCategory;
    });
  }

  // Save conversation history for multi-AI interactions
  saveConversationHistory(
    conversation: Partial<AIConversationHistory>,
  ): string {
    const conversationId =
      conversation.id ||
      `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const fullConversation: AIConversationHistory = {
      id: conversationId,
      participantAIs: conversation.participantAIs || [],
      startTime: conversation.startTime || new Date().toISOString(),
      lastActivity: new Date().toISOString(),
      totalInteractions: conversation.totalInteractions || 0,
      context: conversation.context || [],
      summary: conversation.summary || "",
      outcomes: conversation.outcomes || [],
    };

    this.conversationHistory.set(conversationId, fullConversation);
    this.persistConversationHistory();

    console.log(`💬 Conversation history saved:`, conversationId);
    return conversationId;
  }

  // Get conversation history
  getConversationHistory(conversationId: string): AIConversationHistory | null {
    return this.conversationHistory.get(conversationId) || null;
  }

  // Get all conversations for an AI
  getAIConversations(aiId: string): AIConversationHistory[] {
    return Array.from(this.conversationHistory.values()).filter((conv) =>
      conv.participantAIs.includes(aiId),
    );
  }

  // Smart context retrieval - like LLM context window
  getSmartContext(aiId: string, query: string, maxTokens: number = 4000): any {
    const contexts = this.getContext(aiId);
    const relatedContexts = this.getRelatedContext(aiId, query.split(" "));

    // Combine and prioritize contexts
    const combinedContexts = [...contexts, ...relatedContexts]
      .filter(
        (context, index, self) =>
          index === self.findIndex((c) => c.id === context.id), // Remove duplicates
      )
      .sort((a, b) => {
        // Prioritize by relevance and recency
        const aScore = this.calculateContextRelevance(a, query);
        const bScore = this.calculateContextRelevance(b, query);
        return bScore - aScore;
      });

    // Truncate to fit token limit (approximate)
    let totalTokens = 0;
    const selectedContexts = [];

    for (const context of combinedContexts) {
      const contextTokens = this.estimateTokens(context);
      if (totalTokens + contextTokens <= maxTokens) {
        selectedContexts.push(context);
        totalTokens += contextTokens;
      } else {
        break;
      }
    }

    return {
      contexts: selectedContexts,
      totalTokens,
      relevanceScore:
        selectedContexts.length > 0
          ? selectedContexts.reduce(
              (sum, ctx) => sum + this.calculateContextRelevance(ctx, query),
              0,
            ) / selectedContexts.length
          : 0,
    };
  }

  private calculateContextRelevance(
    context: AIMemoryContext,
    query: string,
  ): number {
    const queryWords = query.toLowerCase().split(" ");
    const contextText =
      `${context.context.userInput} ${context.context.aiResponse} ${context.metadata.tags.join(" ")}`.toLowerCase();

    let relevanceScore = 0;

    // Keyword matching
    queryWords.forEach((word) => {
      if (contextText.includes(word)) {
        relevanceScore += 1;
      }
    });

    // Recency bonus
    const ageInHours =
      (Date.now() - new Date(context.timestamp).getTime()) / (1000 * 60 * 60);
    relevanceScore += Math.max(0, 1 - ageInHours / 24); // Decay over 24 hours

    // Success bonus
    if (context.metadata.success) {
      relevanceScore += 0.5;
    }

    // Priority bonus
    const priorityBonus =
      {
        critical: 2,
        high: 1.5,
        medium: 1,
        low: 0.5,
      }[context.metadata.priority] || 1;

    relevanceScore *= priorityBonus;

    return relevanceScore;
  }

  private estimateTokens(context: AIMemoryContext): number {
    const text = JSON.stringify(context);
    return Math.ceil(text.length / 4); // Rough approximation: 4 chars per token
  }

  private getCurrentConversationId(aiId: string): string {
    // Get or create current conversation for this AI
    const activeConversations = Array.from(
      this.conversationHistory.values(),
    ).filter(
      (conv) =>
        conv.participantAIs.includes(aiId) &&
        Date.now() - new Date(conv.lastActivity).getTime() < 30 * 60 * 1000, // Active within 30 minutes
    );

    if (activeConversations.length > 0) {
      return activeConversations[0].id;
    }

    // Create new conversation
    return this.saveConversationHistory({
      participantAIs: [aiId],
      summary: `Active conversation for ${aiId}`,
    });
  }

  private loadMemoryFromStorage() {
    try {
      const savedMemory = localStorage.getItem("ai_memory_contexts");
      if (savedMemory) {
        const parsed = JSON.parse(savedMemory);
        this.memoryStorage = new Map(parsed);
      }

      const savedConversations = localStorage.getItem(
        "ai_conversation_history",
      );
      if (savedConversations) {
        const parsed = JSON.parse(savedConversations);
        this.conversationHistory = new Map(parsed);
      }

      console.log(
        `🧠 Loaded ${this.memoryStorage.size} AI memory banks and ${this.conversationHistory.size} conversations`,
      );
    } catch (error) {
      console.error("Failed to load AI memory from storage:", error);
    }
  }

  private persistMemoryToStorage() {
    try {
      // Convert Map to array for JSON serialization
      const memoryArray = Array.from(this.memoryStorage.entries());
      localStorage.setItem("ai_memory_contexts", JSON.stringify(memoryArray));

      // Also save to indexedDB for larger storage
      this.saveToIndexedDB("ai_memory_contexts", memoryArray);
    } catch (error) {
      console.error("Failed to persist AI memory:", error);
    }
  }

  private persistConversationHistory() {
    try {
      const conversationArray = Array.from(this.conversationHistory.entries());
      localStorage.setItem(
        "ai_conversation_history",
        JSON.stringify(conversationArray),
      );

      this.saveToIndexedDB("ai_conversation_history", conversationArray);
    } catch (error) {
      console.error("Failed to persist conversation history:", error);
    }
  }

  private async saveToIndexedDB(storeName: string, data: any) {
    try {
      const request = indexedDB.open("AIMemoryDB", 1);

      request.onupgradeneeded = () => {
        const db = request.result;
        // Create both object stores during upgrade
        if (!db.objectStoreNames.contains("ai_memory_contexts")) {
          db.createObjectStore("ai_memory_contexts");
        }
        if (!db.objectStoreNames.contains("ai_conversation_history")) {
          db.createObjectStore("ai_conversation_history");
        }
      };

      request.onsuccess = () => {
        const db = request.result;

        // Check if the store exists before creating transaction
        if (!db.objectStoreNames.contains(storeName)) {
          console.warn(`Object store ${storeName} does not exist`);
          return;
        }

        try {
          const transaction = db.transaction([storeName], "readwrite");
          const store = transaction.objectStore(storeName);
          store.put(data, "data");
        } catch (transactionError) {
          console.error(
            `Failed to create transaction for ${storeName}:`,
            transactionError,
          );
        }
      };

      request.onerror = () => {
        console.error("Failed to open IndexedDB:", request.error);
      };
    } catch (error) {
      console.error("IndexedDB save failed:", error);
    }
  }

  private setupConversationTracking() {
    // Track AI interactions across the site
    document.addEventListener("aiInteraction", (event: any) => {
      const { aiId, action, data } = event.detail;

      this.saveContext(aiId, {
        context: {
          userInput: data.input || "",
          aiResponse: data.response || "",
          actionTaken: action,
          results: data.results || {},
          relatedTasks: data.relatedTasks || [],
          collaboratingAIs: data.collaboratingAIs || [],
        },
        metadata: {
          category: data.category || "interaction",
          tags: data.tags || [action],
          success: data.success ?? true,
          priority: data.priority || "medium",
        },
      });
    });
  }

  private startMemoryPersistence() {
    // Auto-save every 30 seconds
    setInterval(() => {
      this.persistMemoryToStorage();
      this.persistConversationHistory();
    }, 30000);

    // Clean up old contexts (keep last 1000 per AI)
    setInterval(
      () => {
        this.cleanupOldContexts();
      },
      5 * 60 * 1000,
    ); // Every 5 minutes
  }

  private cleanupOldContexts() {
    this.memoryStorage.forEach((contexts, aiId) => {
      if (contexts.length > 1000) {
        // Keep most recent 1000, archive the rest
        const recent = contexts.slice(-1000);
        const archived = contexts.slice(0, -1000);

        this.memoryStorage.set(aiId, recent);

        // Archive old contexts
        this.archiveContexts(aiId, archived);
      }
    });
  }

  private archiveContexts(aiId: string, contexts: AIMemoryContext[]) {
    // Save to a separate archive storage
    const archiveKey = `ai_memory_archive_${aiId}`;
    const existingArchive = JSON.parse(
      localStorage.getItem(archiveKey) || "[]",
    );
    const newArchive = [...existingArchive, ...contexts];

    try {
      localStorage.setItem(archiveKey, JSON.stringify(newArchive));
    } catch (error) {
      console.warn("Failed to archive old contexts:", error);
    }
  }

  // Public API methods
  clearMemory(aiId: string) {
    this.memoryStorage.delete(aiId);
    this.persistMemoryToStorage();
  }

  exportMemory(aiId: string): string {
    const contexts = this.memoryStorage.get(aiId) || [];
    return JSON.stringify(contexts, null, 2);
  }

  importMemory(aiId: string, memoryData: string) {
    try {
      const contexts = JSON.parse(memoryData);
      this.memoryStorage.set(aiId, contexts);
      this.persistMemoryToStorage();
    } catch (error) {
      console.error("Failed to import memory:", error);
    }
  }

  getMemoryStats(): any {
    const stats = {
      totalAIs: this.memoryStorage.size,
      totalContexts: Array.from(this.memoryStorage.values()).reduce(
        (sum, contexts) => sum + contexts.length,
        0,
      ),
      totalConversations: this.conversationHistory.size,
      memoryUsage: this.calculateMemoryUsage(),
      oldestContext: this.getOldestContext(),
      newestContext: this.getNewestContext(),
    };

    return stats;
  }

  private calculateMemoryUsage(): number {
    const memoryString = JSON.stringify(
      Array.from(this.memoryStorage.entries()),
    );
    return memoryString.length;
  }

  private getOldestContext(): string | null {
    let oldest: AIMemoryContext | null = null;

    this.memoryStorage.forEach((contexts) => {
      contexts.forEach((context) => {
        if (
          !oldest ||
          new Date(context.timestamp) < new Date(oldest.timestamp)
        ) {
          oldest = context;
        }
      });
    });

    return oldest?.timestamp || null;
  }

  private getNewestContext(): string | null {
    let newest: AIMemoryContext | null = null;

    this.memoryStorage.forEach((contexts) => {
      contexts.forEach((context) => {
        if (
          !newest ||
          new Date(context.timestamp) > new Date(newest.timestamp)
        ) {
          newest = context;
        }
      });
    });

    return newest?.timestamp || null;
  }
}

// Global instance
const AIMemorySystem = new AIMemorySystemService();

// Export for use throughout the application
export default AIMemorySystem;
export { AIMemorySystemService };
