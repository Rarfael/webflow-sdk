import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { ProductsSkus, ProductsSkusCreateData, ProductsSkusUpdateData } from '../WebflowTypes';
declare class ProductsSkusEntity extends WebflowEntityBase<ProductsSkus> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: ProductsSkusEntity): ProductsSkusEntity;
    create(this: any, reqdata?: ProductsSkusCreateData, ctrl?: Control): Promise<ProductsSkusEntity>;
    update(this: any, reqdata?: ProductsSkusUpdateData, ctrl?: Control): Promise<ProductsSkusEntity>;
}
export { ProductsSkusEntity };
