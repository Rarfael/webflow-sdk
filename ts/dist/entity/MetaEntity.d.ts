import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Meta, MetaLoadMatch } from '../WebflowTypes';
declare class MetaEntity extends WebflowEntityBase<Meta> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: MetaEntity): MetaEntity;
    load(this: any, reqmatch?: MetaLoadMatch, ctrl?: Control): Promise<MetaEntity>;
}
export { MetaEntity };
