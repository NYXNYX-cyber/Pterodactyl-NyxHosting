import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";
import { modrinthHandlers } from "./handlers-modrinth";

export const worker = setupWorker(...handlers, ...modrinthHandlers);
