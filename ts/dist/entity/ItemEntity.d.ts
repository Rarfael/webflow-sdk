import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Item, ItemLoadMatch, ItemListMatch, ItemCreateData, ItemUpdateData, ItemRemoveMatch } from '../WebflowTypes';
declare class ItemEntity extends WebflowEntityBase<Item> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: ItemEntity): ItemEntity;
    load(this: any, reqmatch?: ItemLoadMatch, ctrl?: Control): Promise<ItemEntity>;
    list(this: any, reqmatch?: ItemListMatch, ctrl?: Control): Promise<ItemEntity[]>;
    create(this: any, reqdata?: ItemCreateData, ctrl?: Control): Promise<ItemEntity>;
    update(this: any, reqdata?: ItemUpdateData, ctrl?: Control): Promise<ItemEntity>;
    remove(this: any, reqmatch?: ItemRemoveMatch, ctrl?: Control): Promise<ItemEntity>;
}
export { ItemEntity };
