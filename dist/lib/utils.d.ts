import type { AuditLogOptions } from "../types.js";
export declare function shouldSkipModel(modelName: string | undefined, options: AuditLogOptions): boolean;
export declare function getChangedFields(oldObj: any, newObj: any): string[];
export declare function buildSnapshot(changedFields: string[], current: any, updated: any): {
    newData: any;
    oldData: any;
};
