"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleUpsert = handleUpsert;
const create_js_1 = require("./create.js");
const update_js_1 = require("./update.js");
async function handleUpsert(opts) {
    const { args, prisma, modelName } = opts;
    // Check if the record exists before performing the upsert
    const existingRecord = await prisma[modelName].findUnique({
        where: args["where"],
    });
    if (existingRecord) {
        // Handle update case with the existing record to avoid extra query
        // Pass a custom action to handleUpdate to indicate this is from an upsert
        return await (0, update_js_1.handleUpdate)({
            ...opts,
            existingRecord,
        }, "UPDATE_upsert");
    }
    else {
        // Handle create case with custom action
        return await (0, create_js_1.handleCreate)({
            ...opts,
        }, "CREATE_upsert");
    }
}
