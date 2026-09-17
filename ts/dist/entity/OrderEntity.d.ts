import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Order, OrderLoadMatch, OrderListMatch, OrderCreateData, OrderUpdateData } from '../WebflowTypes';
declare class OrderEntity extends WebflowEntityBase<Order> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: OrderEntity): OrderEntity;
    load(this: any, reqmatch?: OrderLoadMatch, ctrl?: Control): Promise<OrderEntity>;
    list(this: any, reqmatch?: OrderListMatch, ctrl?: Control): Promise<OrderEntity[]>;
    create(this: any, reqdata?: OrderCreateData, ctrl?: Control): Promise<OrderEntity>;
    update(this: any, reqdata?: OrderUpdateData, ctrl?: Control): Promise<OrderEntity>;
}
export { OrderEntity };
