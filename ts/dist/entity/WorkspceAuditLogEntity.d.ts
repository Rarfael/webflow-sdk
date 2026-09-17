import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { WorkspceAuditLog, WorkspceAuditLogListMatch } from '../WebflowTypes';
declare class WorkspceAuditLogEntity extends WebflowEntityBase<WorkspceAuditLog> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: WorkspceAuditLogEntity): WorkspceAuditLogEntity;
    list(this: any, reqmatch?: WorkspceAuditLogListMatch, ctrl?: Control): Promise<WorkspceAuditLogEntity[]>;
}
export { WorkspceAuditLogEntity };
