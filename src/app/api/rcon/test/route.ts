import { testConnection } from "@/lib/rcon";

export async function POST(req: Request) {
  const { host, port, password } = await req.json();

  if (!host || !port) {
    return Response.json(
      { success: false, message: "Host and port are required" },
      { status: 400 }
    );
  }

  const result = await testConnection(host, port, password);
  return Response.json(result);
}
