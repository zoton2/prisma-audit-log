import type { AuditLog, AuditLogOptions } from "../types.js";
export declare function saveAuditLogs(prisma: any, logs: Omit<AuditLog, "id">[], options: AuditLogOptions): Promise<void>;
