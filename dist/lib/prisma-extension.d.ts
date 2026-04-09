import type { AuditLogOptions } from "../types.js";
/**
 * Creates a Prisma extension that adds audit logging
 */
export declare function auditLogExtension(options?: AuditLogOptions): (client: any) => import("@prisma/client/extension").PrismaClientExtends<import("@prisma/client/runtime/client").InternalArgs<{}, {}, {}, {}> & import("@prisma/client/runtime/client").DefaultArgs>;
