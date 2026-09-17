import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Setting, SettingLoadMatch } from '../WebflowTypes';
declare class SettingEntity extends WebflowEntityBase<Setting> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: SettingEntity): SettingEntity;
    load(this: any, reqmatch?: SettingLoadMatch, ctrl?: Control): Promise<SettingEntity>;
}
export { SettingEntity };
