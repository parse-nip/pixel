import { tool } from "ai";
import { z } from "zod";
import { sendCommand } from "./rcon";

export function createMinecraftTools(
  host: string,
  port: number,
  password: string
) {
  return {
    executeCommand: tool({
      description:
        "Execute one or more Minecraft commands on the server via RCON. Use this for any server command like /give, /tp, /fill, /setblock, /gamemode, /weather, etc. Provide commands without the leading slash.",
      inputSchema: z.object({
        commands: z
          .array(z.string())
          .describe(
            "Array of Minecraft commands to execute (without leading slash). They run in order."
          ),
      }),
      execute: async ({ commands }) => {
        const results: string[] = [];
        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),

    createRank: tool({
      description:
        "Create a new rank/group using LuckPerms with prefix, weight, color, and permissions. This is a convenience tool that executes multiple LuckPerms commands.",
      inputSchema: z.object({
        name: z.string().describe("Name of the rank/group (e.g., 'pharaoh')"),
        displayName: z
          .string()
          .describe(
            "Display name with color codes for the prefix (e.g., '§6§lPharaoh')"
          ),
        weight: z
          .number()
          .describe(
            "Priority weight (higher = more important, e.g., 100 for admin, 50 for mod)"
          ),
        permissions: z
          .array(z.string())
          .describe("List of permission nodes to grant"),
        parentGroup: z
          .string()
          .optional()
          .describe("Parent group to inherit from (e.g., 'default')"),
      }),
      execute: async ({
        name,
        displayName,
        weight,
        permissions,
        parentGroup,
      }) => {
        const commands = [
          `lp creategroup ${name}`,
          `lp group ${name} setweight ${weight}`,
          `lp group ${name} meta setprefix ${weight} "${displayName} "`,
        ];

        if (parentGroup) {
          commands.push(`lp group ${name} parent add ${parentGroup}`);
        }

        for (const perm of permissions) {
          commands.push(`lp group ${name} permission set ${perm} true`);
        }

        const results: string[] = [];
        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),

    buildStructure: tool({
      description:
        "Build a structure in the Minecraft world using /fill and /setblock commands. Provide the individual build commands for the structure. Use this for complex builds like arenas, buildings, walls, etc.",
      inputSchema: z.object({
        description: z
          .string()
          .describe("Brief description of what is being built"),
        commands: z
          .array(z.string())
          .describe(
            "Array of fill/setblock/clone commands that create the structure"
          ),
      }),
      execute: async ({ description, commands }) => {
        const results: string[] = [`Building: ${description}`];
        let successCount = 0;
        let failCount = 0;

        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
            successCount++;
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
            failCount++;
          }
        }

        results.push(
          `\nCompleted: ${successCount} succeeded, ${failCount} failed`
        );
        return results.join("\n");
      },
    }),

    setupRegion: tool({
      description:
        "Set up a protected region or minigame area using WorldGuard commands and configure its properties.",
      inputSchema: z.object({
        name: z.string().describe("Name for the region"),
        x1: z.number().describe("First corner X coordinate"),
        y1: z.number().describe("First corner Y coordinate"),
        z1: z.number().describe("First corner Z coordinate"),
        x2: z.number().describe("Second corner X coordinate"),
        y2: z.number().describe("Second corner Y coordinate"),
        z2: z.number().describe("Second corner Z coordinate"),
        flags: z
          .record(z.string(), z.string())
          .optional()
          .describe(
            "WorldGuard flags to set (e.g., { 'pvp': 'allow', 'mob-spawning': 'deny' })"
          ),
      }),
      execute: async ({ name, x1, y1, z1, x2, y2, z2, flags }) => {
        const commands = [
          `//pos1 ${x1},${y1},${z1}`,
          `//pos2 ${x2},${y2},${z2}`,
          `region define ${name}`,
        ];

        if (flags) {
          for (const [flag, value] of Object.entries(flags)) {
            commands.push(`region flag ${name} ${flag} ${value}`);
          }
        }

        const results: string[] = [];
        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),

    managePlayer: tool({
      description:
        "Manage a player — assign ranks, give items, teleport, change gamemode, etc.",
      inputSchema: z.object({
        commands: z
          .array(z.string())
          .describe("Player management commands to execute"),
      }),
      execute: async ({ commands }) => {
        const results: string[] = [];
        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),

    configurePlugin: tool({
      description:
        "Run plugin-specific commands for server configuration — LuckPerms, Essentials, Vault, crates, etc.",
      inputSchema: z.object({
        plugin: z.string().describe("Name of the plugin being configured"),
        commands: z
          .array(z.string())
          .describe("Plugin commands to execute"),
      }),
      execute: async ({ plugin, commands }) => {
        const results: string[] = [`Configuring ${plugin}:`];
        for (const cmd of commands) {
          try {
            const res = await sendCommand(host, port, password, cmd);
            results.push(`✓ ${cmd} → ${res || "(success)"}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`✗ ${cmd} → Error: ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),

    getServerInfo: tool({
      description:
        "Get information about the server — online players, server properties, loaded plugins, etc.",
      inputSchema: z.object({
        queries: z
          .array(z.string())
          .describe(
            "Commands to query server info (e.g., 'list', 'plugins', 'version')"
          ),
      }),
      execute: async ({ queries }) => {
        const results: string[] = [];
        for (const q of queries) {
          try {
            const res = await sendCommand(host, port, password, q);
            results.push(`${q}: ${res}`);
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            results.push(`${q}: Error - ${msg}`);
          }
        }
        return results.join("\n");
      },
    }),
  };
}
