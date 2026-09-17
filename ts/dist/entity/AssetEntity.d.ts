import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Asset, AssetLoadMatch, AssetListMatch, AssetCreateData, AssetUpdateData, AssetRemoveMatch } from '../WebflowTypes';
declare class AssetEntity extends WebflowEntityBase<Asset> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: AssetEntity): AssetEntity;
    load(this: any, reqmatch?: AssetLoadMatch, ctrl?: Control): Promise<AssetEntity>;
    list(this: any, reqmatch?: AssetListMatch, ctrl?: Control): Promise<AssetEntity[]>;
    create(this: any, reqdata?: AssetCreateData, ctrl?: Control): Promise<AssetEntity>;
    update(this: any, reqdata?: AssetUpdateData, ctrl?: Control): Promise<AssetEntity>;
    remove(this: any, reqmatch?: AssetRemoveMatch, ctrl?: Control): Promise<AssetEntity>;
}
export { AssetEntity };
