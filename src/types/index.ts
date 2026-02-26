export interface ServerSettings {
  host: string;
  port: number;
  password: string;
}

export interface ActionResult {
  tool: string;
  args: Record<string, unknown>;
  result: string;
  success: boolean;
}
