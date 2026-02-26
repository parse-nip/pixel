"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState, useCallback, useEffect, useMemo, type FormEvent } from "react";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";
import { Sidebar } from "./sidebar";
import type { ServerSettings } from "@/types";

const DEFAULT_SETTINGS: ServerSettings = {
  host: "localhost",
  port: 25575,
  password: "",
};

const STORAGE_KEY = "pixel-server-settings";

function loadSettings(): ServerSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore parse errors
  }
  return DEFAULT_SETTINGS;
}

export function ChatPanel() {
  const [settings, setSettings] = useState<ServerSettings>(loadSettings);
  const [connected, setConnected] = useState<boolean | null>(null);
  const [input, setInput] = useState("");

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { serverSettings: settings },
      }),
    [settings]
  );

  const { messages, sendMessage, status, error } = useChat({ transport });

  const isLoading = status === "streaming" || status === "submitted";

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (!input.trim() || isLoading) return;
      const text = input.trim();
      setInput("");
      sendMessage({ text });
    },
    [input, isLoading, sendMessage]
  );

  const handleSettingsChange = useCallback((newSettings: ServerSettings) => {
    setSettings(newSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    setConnected(null);
  }, []);

  const handleQuickAction = useCallback((prompt: string) => {
    setInput(prompt);
  }, []);

  useEffect(() => {
    if (!settings.password) return;

    let cancelled = false;
    const controller = new AbortController();
    fetch("/api/rcon/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setConnected(data.success);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [settings]);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        settings={settings}
        connected={connected}
        onSettingsChange={handleSettingsChange}
        onQuickAction={handleQuickAction}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {error && (
          <div className="bg-destructive/10 border-b border-destructive/20 px-4 py-2 text-sm text-destructive">
            {error.message}
          </div>
        )}

        <MessageList messages={messages} isLoading={isLoading} />

        <MessageInput
          input={input}
          isLoading={isLoading}
          onInputChange={setInput}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
