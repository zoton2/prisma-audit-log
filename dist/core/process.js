"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveAuditLogs = saveAuditLogs;
const process_log_helpers_js_1 = require("../lib/process-log-helpers.js");
async function saveAuditLogs(prisma, logs, options) {
    var _a, _b;
    if (!logs.length)
        return;
    try {
        const finals = await Promise.all(logs.map((log) => (0, process_log_helpers_js_1.buildFinalLog)(log, options)));
        if (!finals.length)
            return;
        if ((_a = prisma.auditLog) === null || _a === void 0 ? void 0 : _a.createMany) {
            await prisma.auditLog.createMany({ data: finals });
        }
        else if ((_b = prisma.auditLog) === null || _b === void 0 ? void 0 : _b.create) {
            // Fall back to individual inserts if createMany is not available
            for (const finalLog of finals) {
                await prisma.auditLog.create({
                    data: finalLog,
                });
            }
        }
        if (options.logger && finals.length) {
            await options.logger(finals);
        }
    }
    catch (error) {
        console.error("Failed to save audit log to database:", error);
    }
}
