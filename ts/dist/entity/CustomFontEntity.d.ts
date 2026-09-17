import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { CustomFont, CustomFontLoadMatch, CustomFontListMatch, CustomFontCreateData, CustomFontUpdateData, CustomFontRemoveMatch } from '../WebflowTypes';
declare class CustomFontEntity extends WebflowEntityBase<CustomFont> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: CustomFontEntity): CustomFontEntity;
    load(this: any, reqmatch?: CustomFontLoadMatch, ctrl?: Control): Promise<CustomFontEntity>;
    list(this: any, reqmatch?: CustomFontListMatch, ctrl?: Control): Promise<CustomFontEntity[]>;
    create(this: any, reqdata?: CustomFontCreateData, ctrl?: Control): Promise<CustomFontEntity>;
    update(this: any, reqdata?: CustomFontUpdateData, ctrl?: Control): Promise<CustomFontEntity>;
    remove(this: any, reqmatch?: CustomFontRemoveMatch, ctrl?: Control): Promise<CustomFontEntity>;
}
export { CustomFontEntity };
