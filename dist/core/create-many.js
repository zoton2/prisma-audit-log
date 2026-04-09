"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCreateMany = handleCreateMany;
const process_js_1 = require("./process.js");
/**
 * Handle createMany and createManyAndReturn operations
 * - createManyAndReturn: logs each created record using the returned rows
 * - createMany: logs best-effort using the input data (uses provided id if present)
 */
async function handleCreateMany(opts) {
    const { args, prisma, query, options, modelName, operation } = opts;
    if (operation === "createManyAndReturn") {
        const created = await query(args);
        const rows = Array.isArray(created) ? created : [created];
        // Build logs
        const logs = rows.map((row) => {
            var _a;
            return ({
                action: "CREATE",
                model: modelName,
                recordId: String((_a = row.id) !== null && _a !== void 0 ? _a : "unknown"),
                newData: row,
            });
        });
        await (0, process_js_1.saveAuditLogs)(prisma, logs, options);
        return created;
    }
    // Fallback for createMany (does not return created records)
    const rawData = args === null || args === void 0 ? void 0 : args.data;
    const dataArray = Array.isArray(rawData)
        ? rawData
        : rawData
            ? [rawData]
            : [];
    // Guard: skip logging when data is empty or missing
    if (!dataArray.length) {
        return query(args);
    }
    const result = await query(args);
    const logs = dataArray.map((item) => {
        var _a;
        return ({
            action: "CREATE",
            model: modelName,
            recordId: String((_a = item === null || item === void 0 ? void 0 : item.id) !== null && _a !== void 0 ? _a : "unknown"),
            newData: item,
        });
    });
    await (0, process_js_1.saveAuditLogs)(prisma, logs, options);
    return result;
}
