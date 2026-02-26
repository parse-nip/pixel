import { Rcon } from "rcon-client";

let cachedClient: Rcon | null = null;
let cachedKey = "";

function connectionKey(host: string, port: number): string {
  return `${host}:${port}`;
}

export async function getRcon(
  host: string,
  port: number,
  password: string
): Promise<Rcon> {
  const key = connectionKey(host, port);

  if (cachedClient && cachedKey === key) {
    try {
      await cachedClient.send("list");
      return cachedClient;
    } catch {
      cachedClient = null;
      cachedKey = "";
    }
  }

  if (cachedClient) {
    try {
      cachedClient.end();
    } catch {
      // ignore
    }
  }

  const rcon = await Rcon.connect({ host, port, password });
  cachedClient = rcon;
  cachedKey = key;
  return rcon;
}

export async function sendCommand(
  host: string,
  port: number,
  password: string,
  command: string
): Promise<string> {
  const rcon = await getRcon(host, port, password);
  const cleaned = command.startsWith("/") ? command.slice(1) : command;
  return rcon.send(cleaned);
}

export async function testConnection(
  host: string,
  port: number,
  password: string
): Promise<{ success: boolean; message: string }> {
  try {
    const rcon = await getRcon(host, port, password);
    const response = await rcon.send("list");
    return { success: true, message: response };
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return { success: false, message: msg };
  }
}
