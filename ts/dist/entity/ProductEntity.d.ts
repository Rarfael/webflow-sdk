import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Product, ProductLoadMatch, ProductListMatch, ProductCreateData, ProductUpdateData } from '../WebflowTypes';
declare class ProductEntity extends WebflowEntityBase<Product> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: ProductEntity): ProductEntity;
    load(this: any, reqmatch?: ProductLoadMatch, ctrl?: Control): Promise<ProductEntity>;
    list(this: any, reqmatch?: ProductListMatch, ctrl?: Control): Promise<ProductEntity[]>;
    create(this: any, reqdata?: ProductCreateData, ctrl?: Control): Promise<ProductEntity>;
    update(this: any, reqdata?: ProductUpdateData, ctrl?: Control): Promise<ProductEntity>;
}
export { ProductEntity };
