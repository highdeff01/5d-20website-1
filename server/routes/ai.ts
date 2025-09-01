import type { RequestHandler } from "express";

function buildUnifiedResponse(content: string) {
  return {
    message: { content },
    choices: [
      {
        message: { content },
      },
    ],
    response: content,
  };
}

export const handleAIHealth: RequestHandler = (_req, res) => {
  res.status(200).json({ status: "ok", service: "ai", timestamp: Date.now() });
};

export const handleAIChat: RequestHandler = async (req, res) => {
  try {
    const { model, messages, temperature, max_tokens } = req.body || {};

    // Basic validation
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages array is required" });
    }

    const lastUserMessage = messages[messages.length - 1]?.content ?? "";

    // In this environment, default to simulated response for reliability.
    // If you want to call external providers, add your integration below (guarded by env vars).

    // Example OpenAI proxy (disabled by default; enable by setting OPENAI_API_KEY)
    const useOpenAI = !!process.env.OPENAI_API_KEY && (req.headers["x-ai-provider"] === "openai" || (req.body?.provider === "openai"));

    if (useOpenAI) {
      try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: model || "gpt-4o-mini",
            messages,
            temperature: typeof temperature === "number" ? temperature : 0.7,
            max_tokens: typeof max_tokens === "number" ? max_tokens : 256,
          }),
        });

        if (!response.ok) {
          const text = await response.text();
          return res.status(response.status).send(text);
        }

        const data = await response.json();
        return res.status(200).json(data);
      } catch (err) {
        // Fall through to simulated response if provider call fails
        console.warn("OpenAI proxy failed, falling back to simulated response:", err);
      }
    }

    const content = `Connected. Model: ${model || "unknown"}. Temperature: ${typeof temperature === "number" ? temperature : 0.7}. Received: ${String(lastUserMessage).slice(0, 200)}`;
    return res.status(200).json(buildUnifiedResponse(content));
  } catch (error) {
    console.error("AI chat handler error:", error);
    return res.status(500).json({ error: "AI chat handler failed" });
  }
};
