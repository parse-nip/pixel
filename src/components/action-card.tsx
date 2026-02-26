"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ActionCardProps {
  toolName: string;
  args: Record<string, unknown>;
  result?: string;
  state: "call" | "result" | "partial-call";
}

const TOOL_LABELS: Record<string, string> = {
  executeCommand: "Command Execution",
  createRank: "Rank Creation",
  buildStructure: "Building",
  setupRegion: "Region Setup",
  managePlayer: "Player Management",
  configurePlugin: "Plugin Config",
  getServerInfo: "Server Info",
};

const TOOL_ICONS: Record<string, string> = {
  executeCommand: "⚡",
  createRank: "👑",
  buildStructure: "🏗️",
  setupRegion: "🗺️",
  managePlayer: "👤",
  configurePlugin: "⚙️",
  getServerInfo: "📊",
};

export function ActionCard({ toolName, args, result, state }: ActionCardProps) {
  const label = TOOL_LABELS[toolName] || toolName;
  const icon = TOOL_ICONS[toolName] || "🔧";
  const isLoading = state === "call" || state === "partial-call";

  return (
    <Card className="border-border/50 bg-secondary/30 my-2">
      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium text-foreground">{label}</span>
          {isLoading ? (
            <Badge variant="outline" className="ml-auto text-xs animate-pulse">
              Running...
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="ml-auto text-xs text-primary border-primary/30"
            >
              Done
            </Badge>
          )}
        </div>

        {args &&
          Object.keys(args).length > 0 &&
          (() => {
            const displayArgs = { ...args };
            if (
              "commands" in displayArgs &&
              Array.isArray(displayArgs.commands)
            ) {
              return (
                <div className="mb-2">
                  <div className="text-xs text-muted-foreground mb-1">
                    Commands:
                  </div>
                  <div className="space-y-0.5">
                    {(displayArgs.commands as string[]).map((cmd, i) => (
                      <code
                        key={i}
                        className="block text-xs bg-background/50 px-2 py-0.5 rounded font-mono text-foreground/80"
                      >
                        /{cmd}
                      </code>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <pre className="text-xs text-muted-foreground bg-background/50 p-2 rounded overflow-x-auto mb-2">
                {JSON.stringify(displayArgs, null, 2)}
              </pre>
            );
          })()}

        {result && (
          <div className="border-t border-border/30 pt-2 mt-2">
            <div className="text-xs text-muted-foreground mb-1">Result:</div>
            <pre className="text-xs text-foreground/80 bg-background/50 p-2 rounded overflow-x-auto whitespace-pre-wrap max-h-40 overflow-y-auto">
              {result}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
