"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCreate = handleCreate;
const process_js_1 = require("./process.js");
async function handleCreate(opts, action = "CREATE") {
    const { args, prisma, query, options, modelName } = opts;
    const result = await query(args);
    const auditLog = {
        action,
        model: modelName,
        recordId: String(result.id),
        newData: result,
    };
    await (0, process_js_1.saveAuditLogs)(prisma, [auditLog], options);
    return result;
}
