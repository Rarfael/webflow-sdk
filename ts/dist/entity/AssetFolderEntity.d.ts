import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { AssetFolder, AssetFolderLoadMatch, AssetFolderListMatch, AssetFolderCreateData } from '../WebflowTypes';
declare class AssetFolderEntity extends WebflowEntityBase<AssetFolder> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: AssetFolderEntity): AssetFolderEntity;
    load(this: any, reqmatch?: AssetFolderLoadMatch, ctrl?: Control): Promise<AssetFolderEntity>;
    list(this: any, reqmatch?: AssetFolderListMatch, ctrl?: Control): Promise<AssetFolderEntity[]>;
    create(this: any, reqdata?: AssetFolderCreateData, ctrl?: Control): Promise<AssetFolderEntity>;
}
export { AssetFolderEntity };
