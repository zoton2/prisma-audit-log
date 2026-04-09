"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shouldSkipModel = shouldSkipModel;
exports.getChangedFields = getChangedFields;
exports.buildSnapshot = buildSnapshot;
function shouldSkipModel(modelName, options) {
    var _a;
    if (!modelName)
        return true;
    // Skip if model is in exclude list
    if ((_a = options.excludeModels) === null || _a === void 0 ? void 0 : _a.includes(modelName)) {
        return true;
    }
    // Skip if includeModels is specified and model is not in the list
    if (options.includeModels && !options.includeModels.includes(modelName)) {
        return true;
    }
    return false;
}
function getChangedFields(oldObj, newObj) {
    const changedFields = [];
    for (const key in newObj) {
        if (JSON.stringify(oldObj[key]) !== JSON.stringify(newObj[key])) {
            changedFields.push(key);
        }
    }
    return changedFields;
}
function buildSnapshot(changedFields, current, updated) {
    // Build partial snapshots containing only changed fields
    const oldData = changedFields.reduce((acc, key) => {
        acc[key] = current[key];
        return acc;
    }, {});
    const newData = changedFields.reduce((acc, key) => {
        acc[key] = updated[key];
        return acc;
    }, {});
    return { newData, oldData };
}
