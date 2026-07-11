import { http, HttpResponse, delay } from "msw";
import { mockServers, mockAccount } from "./data/servers";

export const handlers = [
  http.get("/api/client/account", async () => {
    await delay(300);
    return HttpResponse.json({
      attributes: mockAccount,
    });
  }),

  http.get("/api/client", async () => {
    await delay(200);
    return HttpResponse.json({
      data: mockServers.map((s) => ({
        object: "server",
        attributes: {
          uuid: s.uuid,
          identifier: s.identifier,
          name: s.name,
          description: s.description,
          node: s.node,
          limits: s.limits,
          feature_limits: s.feature_limits,
          is_owner: s.is_owner,
          relationships: {
            allocations: {
              data: [{ attributes: { ip: "10.10.1.21", port: 25565 } }],
            },
          },
        },
      })),
    });
  }),

  http.get("/api/client/servers/:uuid", async ({ params }) => {
    await delay(200);
    const server = mockServers.find((s) => s.uuid === params.uuid);
    if (!server) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json({
      attributes: {
        uuid: server.uuid,
        identifier: server.identifier,
        name: server.name,
        description: server.description,
        node: server.node,
        limits: server.limits,
        feature_limits: server.feature_limits,
        is_owner: server.is_owner,
        relationships: {
          allocations: {
            data: [
              {
                attributes: {
                  ip: server.allocation.split(":")[0],
                  port: parseInt(server.allocation.split(":")[1]),
                },
              },
            ],
          },
          variables: {
            data: [
              {
                attributes: {
                  env_variable: "MC_VERSION",
                  server_value: server.mc_version,
                },
              },
              {
                attributes: {
                  env_variable: "SERVER_JARFILE",
                  server_value: "server.jar",
                },
              },
            ],
          },
        },
      },
    });
  }),

  http.get("/api/client/servers/:uuid/resources", async ({ params }) => {
    await delay(200);
    const server = mockServers.find((s) => s.uuid === params.uuid);
    if (!server) return new HttpResponse(null, { status: 404 });

    const isRunning = server.status === "running";

    return HttpResponse.json({
      object: "stats",
      attributes: {
        current_state: isRunning ? "running" : "offline",
        is_suspended: false,
        resources: {
          memory_bytes: isRunning ? 2147483648 : 0,
          cpu_absolute: isRunning ? 45 : 0,
          disk_bytes: isRunning ? 4294967296 : 0,
          network_rx_bytes: isRunning ? 1048576 : 0,
          network_tx_bytes: isRunning ? 524288 : 0,
          uptime: isRunning ? 8932000 : 0,
        },
      },
    });
  }),

  http.post("/api/client/servers/:uuid/power", async () => {
    await delay(500);
    return new HttpResponse(null, { status: 204 });
  }),

  http.post("/api/client/servers/:uuid/command", async () => {
    await delay(100);
    return new HttpResponse(null, { status: 204 });
  }),
];
