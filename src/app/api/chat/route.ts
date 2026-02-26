import { createOpenAI } from "@ai-sdk/openai";
import { streamText, convertToModelMessages } from "ai";
import { createMinecraftTools } from "@/lib/minecraft-tools";
import { SYSTEM_PROMPT } from "@/lib/system-prompt";

export const maxDuration = 60;

export async function POST(req: Request) {
  const body = await req.json();
  const { messages: uiMessages, serverSettings } = body;

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "OPENROUTER_API_KEY is not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const host =
    serverSettings?.host || process.env.MINECRAFT_RCON_HOST || "localhost";
  const port =
    serverSettings?.port ||
    parseInt(process.env.MINECRAFT_RCON_PORT || "25575", 10);
  const password =
    serverSettings?.password || process.env.MINECRAFT_RCON_PASSWORD || "";

  const openrouter = createOpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey,
  });

  const tools = createMinecraftTools(host, port, password);

  const modelMessages = await convertToModelMessages(uiMessages);

  const result = streamText({
    model: openrouter("anthropic/claude-sonnet-4-20250514"),
    system: SYSTEM_PROMPT,
    messages: modelMessages,
    tools,
  });

  return result.toUIMessageStreamResponse();
}
