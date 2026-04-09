"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLogExtension = auditLogExtension;
const extension_1 = require("@prisma/client/extension");
const utils_js_1 = require("./utils.js");
const create_js_1 = require("../core/create.js");
const create_many_js_1 = require("../core/create-many.js");
const update_many_js_1 = require("../core/update-many.js");
const delete_js_1 = require("../core/delete.js");
const delete_many_js_1 = require("../core/delete-many.js");
const update_js_1 = require("../core/update.js");
const upsert_js_1 = require("../core/upsert.js");
/**
 * Creates a Prisma extension that adds audit logging
 */
function auditLogExtension(options = {}) {
    return extension_1.Prisma.defineExtension((prisma) => {
        return prisma.$extends({
            name: "auditLogExtension",
            query: {
                $allModels: {
                    async $allOperations({ model, operation, args, query }) {
                        const modelName = model === null || model === void 0 ? void 0 : model.toString();
                        // Never audit the audit log model itself
                        if (["auditLog", "AuditLog"].includes(modelName !== null && modelName !== void 0 ? modelName : "")) {
                            return query(args);
                        }
                        // Skip if model is excluded or not included
                        if ((0, utils_js_1.shouldSkipModel)(modelName, options)) {
                            return query(args);
                        }
                        // Check if the operation should be skipped via the skip callback
                        if (options.skip) {
                            const shouldSkip = await options.skip({
                                model: modelName,
                                operation,
                                args,
                            });
                            if (shouldSkip) {
                                return query(args);
                            }
                        }
                        const queryArgs = {
                            args,
                            prisma,
                            query,
                            options,
                            modelName,
                            operation,
                        };
                        // Handle different operations
                        switch (operation) {
                            case "create":
                                return (0, create_js_1.handleCreate)(queryArgs);
                            case "createMany":
                            case "createManyAndReturn":
                                return (0, create_many_js_1.handleCreateMany)(queryArgs);
                            case "delete":
                                return (0, delete_js_1.handleDelete)(queryArgs);
                            case "deleteMany":
                                return (0, delete_many_js_1.handleDeleteMany)(queryArgs);
                            case "update":
                                return (0, update_js_1.handleUpdate)(queryArgs);
                            case "updateMany":
                            case "updateManyAndReturn":
                                return (0, update_many_js_1.handleUpdateMany)(queryArgs);
                            case "upsert":
                                return (0, upsert_js_1.handleUpsert)(queryArgs);
                            default:
                                return query(args);
                        }
                    },
                },
            },
        });
    });
}
