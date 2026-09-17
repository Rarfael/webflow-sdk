import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Inventory, InventoryLoadMatch, InventoryUpdateData } from '../WebflowTypes';
declare class InventoryEntity extends WebflowEntityBase<Inventory> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: InventoryEntity): InventoryEntity;
    load(this: any, reqmatch?: InventoryLoadMatch, ctrl?: Control): Promise<InventoryEntity>;
    update(this: any, reqdata?: InventoryUpdateData, ctrl?: Control): Promise<InventoryEntity>;
}
export { InventoryEntity };
