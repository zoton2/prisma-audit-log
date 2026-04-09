"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleUpdate = handleUpdate;
const utils_js_1 = require("../lib/utils.js");
const process_js_1 = require("./process.js");
async function handleUpdate(opts, action = "UPDATE") {
    const { args, prisma, query, options, modelName, existingRecord } = opts;
    // Use provided existingRecord or fetch it if not provided
    const current = existingRecord ||
        (await prisma[modelName].findUnique({
            where: args["where"],
        }));
    if (!current) {
        return query(args);
    }
    const result = await query(args);
    const changedFields = (0, utils_js_1.getChangedFields)(current, result);
    if (changedFields.length === 0)
        return result;
    // Skip if only timestamps were updated
    if (changedFields.length === 1 &&
        (changedFields[0] === "updatedAt" || changedFields[0] === "updated_at")) {
        return result;
    }
    const { oldData, newData } = (0, utils_js_1.buildSnapshot)(changedFields, current, result);
    const auditLog = {
        action,
        model: modelName,
        recordId: String(result.id),
        oldData,
        newData,
        changedFields,
    };
    await (0, process_js_1.saveAuditLogs)(prisma, [auditLog], options);
    return result;
}
