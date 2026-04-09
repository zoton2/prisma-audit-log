"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleUpdateMany = handleUpdateMany;
const utils_js_1 = require("../lib/utils.js");
const process_js_1 = require("./process.js");
async function handleUpdateMany(opts) {
    const { args, prisma, query, options, modelName, operation } = opts;
    // Get the current state of records that will be updated
    const currentRecords = await prisma[modelName].findMany({
        where: args["where"],
    });
    // Guard: if no records will be updated, skip logging
    if (!currentRecords.length) {
        return query(args);
    }
    const ids = currentRecords.map((row) => row.id);
    const result = await query(args);
    //updated records
    const updatedRecords = operation == "updateManyAndReturn"
        ? result
        : await prisma[modelName].findMany({
            where: { id: { in: ids } },
        });
    const logs = [];
    // Create audit logs for each updated record
    for (const current of currentRecords) {
        const updated = updatedRecords.find((r) => r.id === current.id);
        if (!updated)
            continue;
        const changedFields = (0, utils_js_1.getChangedFields)(current, updated);
        if (changedFields.length === 0)
            continue;
        if (changedFields.length === 1 &&
            (changedFields[0] === "updatedAt" || changedFields[0] === "updated_at")) {
            continue;
        }
        const { oldData, newData } = (0, utils_js_1.buildSnapshot)(changedFields, current, updated);
        logs.push({
            action: "UPDATE",
            model: modelName,
            recordId: String(current.id),
            oldData,
            newData,
            changedFields,
        });
    }
    await (0, process_js_1.saveAuditLogs)(prisma, logs, options);
    return result;
}
