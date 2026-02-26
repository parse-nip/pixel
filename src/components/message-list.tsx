"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "ai";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "./message-bubble";

interface MessageListProps {
  messages: UIMessage[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">⛏️</div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Welcome to Pixel
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Your AI-powered Minecraft server assistant. Connect to your server
            and start building, managing ranks, creating commands, and more.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="bg-secondary/30 rounded-lg p-3 text-left">
              <span className="text-base mb-1 block">🏗️</span>
              &quot;Build a castle at 100 64 200&quot;
            </div>
            <div className="bg-secondary/30 rounded-lg p-3 text-left">
              <span className="text-base mb-1 block">👑</span>
              &quot;Create a Pharaoh rank with gold prefix&quot;
            </div>
            <div className="bg-secondary/30 rounded-lg p-3 text-left">
              <span className="text-base mb-1 block">🗺️</span>
              &quot;Set up a colosseum arena&quot;
            </div>
            <div className="bg-secondary/30 rounded-lg p-3 text-left">
              <span className="text-base mb-1 block">⚙️</span>
              &quot;Configure LuckPerms groups&quot;
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1">
      <div className="p-4 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-sm">⛏️</span>
            </div>
            <div className="bg-secondary/50 rounded-lg px-4 py-2.5">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <span
                  className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
