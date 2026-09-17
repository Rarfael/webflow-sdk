import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Page, PageLoadMatch, PageListMatch, PageCreateData, PageUpdateData, PageRemoveMatch } from '../WebflowTypes';
declare class PageEntity extends WebflowEntityBase<Page> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: PageEntity): PageEntity;
    load(this: any, reqmatch?: PageLoadMatch, ctrl?: Control): Promise<PageEntity>;
    list(this: any, reqmatch?: PageListMatch, ctrl?: Control): Promise<PageEntity[]>;
    create(this: any, reqdata?: PageCreateData, ctrl?: Control): Promise<PageEntity>;
    update(this: any, reqdata?: PageUpdateData, ctrl?: Control): Promise<PageEntity>;
    remove(this: any, reqmatch?: PageRemoveMatch, ctrl?: Control): Promise<PageEntity>;
}
export { PageEntity };
