export interface MockServer {
  uuid: string;
  identifier: string;
  name: string;
  description?: string;
  node: string;
  limits: {
    memory: number;
    swap: number;
    disk: number;
    io: number;
    cpu: number;
  };
  feature_limits: {
    databases: number;
    allocations: number;
    backups: number;
  };
  is_owner: boolean;
  status: "running" | "offline" | "starting" | "stopping";
  egg: string;
  mc_version: string;
  allocation: string;
}
