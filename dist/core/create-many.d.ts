import type { HandlerArgs } from "../types.js";
/**
 * Handle createMany and createManyAndReturn operations
 * - createManyAndReturn: logs each created record using the returned rows
 * - createMany: logs best-effort using the input data (uses provided id if present)
 */
export declare function handleCreateMany(opts: HandlerArgs): Promise<any>;
