"use client";

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ConnectionStatus } from "./connection-status";
import { ServerSettingsDialog } from "./server-settings";
import type { ServerSettings } from "@/types";

interface SidebarProps {
  settings: ServerSettings;
  connected: boolean | null;
  onSettingsChange: (settings: ServerSettings) => void;
  onQuickAction: (prompt: string) => void;
}

const QUICK_ACTIONS = [
  {
    icon: "🏗️",
    label: "Build",
    prompt: "Build ",
  },
  {
    icon: "👑",
    label: "Ranks",
    prompt: "Create a rank called ",
  },
  {
    icon: "⚡",
    label: "Commands",
    prompt: "Create a custom command ",
  },
  {
    icon: "🗺️",
    label: "Minigames",
    prompt: "Set up a minigame area ",
  },
  {
    icon: "⚙️",
    label: "Plugins",
    prompt: "Configure ",
  },
  {
    icon: "📊",
    label: "Server Info",
    prompt: "Show me the server status and online players",
  },
];

export function Sidebar({
  settings,
  connected,
  onSettingsChange,
  onQuickAction,
}: SidebarProps) {
  return (
    <div className="w-64 border-r border-border bg-card flex flex-col h-full">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">⛏️</span>
          <h1 className="text-lg font-bold text-foreground tracking-tight">
            Pixel
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Cursor for Minecraft
        </p>
      </div>

      <Separator />

      <div className="p-4 space-y-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Server
          </span>
          <ServerSettingsDialog
            settings={settings}
            onSave={onSettingsChange}
          >
            <button className="text-xs text-primary hover:text-primary/80 transition-colors">
              Edit
            </button>
          </ServerSettingsDialog>
        </div>
        <ConnectionStatus
          host={settings.host}
          port={settings.port}
          connected={connected}
        />
      </div>

      <Separator />

      <div className="p-4 flex-1">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-3">
          Quick Actions
        </span>
        <div className="space-y-1">
          {QUICK_ACTIONS.map((action) => (
            <Button
              key={action.label}
              variant="ghost"
              className="w-full justify-start gap-2 h-9 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => onQuickAction(action.prompt)}
            >
              <span>{action.icon}</span>
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      <div className="p-4">
        <p className="text-xs text-muted-foreground text-center">
          Powered by OpenRouter
        </p>
      </div>
    </div>
  );
}
