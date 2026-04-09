"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleDeleteMany = handleDeleteMany;
const process_js_1 = require("./process.js");
async function handleDeleteMany(opts) {
    const { args, prisma, query, options, modelName } = opts;
    // Get the current state of records that will be deleted
    const currentRecords = await prisma[modelName].findMany({
        where: args["where"],
    });
    // Guard: if no records match, skip logging
    if (!currentRecords.length) {
        return query(args);
    }
    const result = await query(args);
    // Create audit logs for each deleted record
    const logs = currentRecords.map((record) => ({
        action: "DELETE",
        model: modelName,
        recordId: String(record.id),
        oldData: record,
    }));
    await (0, process_js_1.saveAuditLogs)(prisma, logs, options);
    return result;
}
