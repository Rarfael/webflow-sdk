import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { SiteActivity, SiteActivityListMatch } from '../WebflowTypes';
declare class SiteActivityEntity extends WebflowEntityBase<SiteActivity> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: SiteActivityEntity): SiteActivityEntity;
    list(this: any, reqmatch?: SiteActivityListMatch, ctrl?: Control): Promise<SiteActivityEntity[]>;
}
export { SiteActivityEntity };
