"use client";

import { cn } from "@/lib/utils";

interface ConnectionStatusProps {
  host: string;
  port: number;
  connected: boolean | null;
}

export function ConnectionStatus({
  host,
  port,
  connected,
}: ConnectionStatusProps) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <div
        className={cn(
          "w-2 h-2 rounded-full",
          connected === null
            ? "bg-muted-foreground"
            : connected
              ? "bg-green-500"
              : "bg-destructive"
        )}
      />
      <span className="text-muted-foreground truncate">
        {host}:{port}
      </span>
    </div>
  );
}
