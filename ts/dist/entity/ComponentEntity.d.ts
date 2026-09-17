import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Component, ComponentListMatch, ComponentCreateData } from '../WebflowTypes';
declare class ComponentEntity extends WebflowEntityBase<Component> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: ComponentEntity): ComponentEntity;
    list(this: any, reqmatch?: ComponentListMatch, ctrl?: Control): Promise<ComponentEntity[]>;
    create(this: any, reqdata?: ComponentCreateData, ctrl?: Control): Promise<ComponentEntity>;
}
export { ComponentEntity };
