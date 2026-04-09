import type { AuditLog, AuditLogOptions, FilterFieldsResult, ModelFieldFilters } from "../types.js";
export declare function buildFinalLog(auditLog: Omit<AuditLog, "id">, options: AuditLogOptions): Promise<Omit<AuditLog, "id">>;
/**
 * Filter object fields based on include/exclude rules
 * @returns An object containing the filtered data and changedFields
 */
export declare function filterFields<T extends Record<string, any>>(data: T | undefined, model: string, fieldFilters?: ModelFieldFilters, changedFields?: string[]): FilterFieldsResult<T>;
