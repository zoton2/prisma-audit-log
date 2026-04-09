"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleDelete = handleDelete;
const process_js_1 = require("./process.js");
async function handleDelete(opts) {
    const { args, prisma, query, options, modelName } = opts;
    // Get the current state before delete
    const current = await prisma[modelName].findUnique({
        where: args["where"],
    });
    const result = await query(args);
    if (current) {
        const auditLog = {
            action: "DELETE",
            model: modelName,
            recordId: String(current.id),
            oldData: current,
        };
        await (0, process_js_1.saveAuditLogs)(prisma, [auditLog], options);
    }
    return result;
}
