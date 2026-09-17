import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { CustomCode, CustomCodeListMatch, CustomCodeCreateData, CustomCodeUpdateData, CustomCodeRemoveMatch } from '../WebflowTypes';
declare class CustomCodeEntity extends WebflowEntityBase<CustomCode> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: CustomCodeEntity): CustomCodeEntity;
    list(this: any, reqmatch?: CustomCodeListMatch, ctrl?: Control): Promise<CustomCodeEntity[]>;
    create(this: any, reqdata?: CustomCodeCreateData, ctrl?: Control): Promise<CustomCodeEntity>;
    update(this: any, reqdata?: CustomCodeUpdateData, ctrl?: Control): Promise<CustomCodeEntity>;
    remove(this: any, reqmatch?: CustomCodeRemoveMatch, ctrl?: Control): Promise<CustomCodeEntity>;
}
export { CustomCodeEntity };
