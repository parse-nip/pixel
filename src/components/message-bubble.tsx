"use client";

import type { UIMessage } from "ai";
import { ActionCard } from "./action-card";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: UIMessage;
}

function isToolPart(
  part: UIMessage["parts"][number]
): part is UIMessage["parts"][number] & {
  toolName: string;
  toolCallId: string;
  state: string;
  input: unknown;
  output?: unknown;
} {
  return part.type.startsWith("tool-") || part.type === "dynamic-tool";
}

function getToolName(part: UIMessage["parts"][number]): string {
  if (part.type === "dynamic-tool") {
    return (part as { toolName: string }).toolName;
  }
  if (part.type.startsWith("tool-")) {
    return part.type.slice(5);
  }
  return "unknown";
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3 group", isUser ? "justify-end" : "")}>
      {!isUser && (
        <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-sm">⛏️</span>
        </div>
      )}

      <div className={cn("max-w-[80%] space-y-1", isUser ? "items-end" : "")}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-muted-foreground">
            {isUser ? "You" : "Pixel"}
          </span>
        </div>

        {message.parts.map((part, i) => {
          if (part.type === "text" && part.text) {
            return (
              <div
                key={i}
                className={cn(
                  "rounded-lg px-4 py-2.5 text-sm leading-relaxed",
                  isUser
                    ? "bg-primary text-primary-foreground ml-auto"
                    : "bg-secondary/50 text-foreground"
                )}
              >
                <div className="whitespace-pre-wrap">{part.text}</div>
              </div>
            );
          }

          if (isToolPart(part)) {
            const toolPart = part as {
              toolName?: string;
              toolCallId: string;
              state: string;
              input: unknown;
              output?: unknown;
            };
            const toolName = getToolName(part);
            const isRunning =
              toolPart.state === "input-streaming" ||
              toolPart.state === "input-available";
            const result =
              toolPart.state === "output-available" && toolPart.output
                ? String(toolPart.output)
                : undefined;

            return (
              <ActionCard
                key={i}
                toolName={toolName}
                args={
                  (toolPart.input as Record<string, unknown>) || {}
                }
                result={result}
                state={isRunning ? "call" : "result"}
              />
            );
          }

          return null;
        })}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-md bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-sm">👤</span>
        </div>
      )}
    </div>
  );
}
