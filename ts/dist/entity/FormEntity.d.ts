import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Form, FormLoadMatch, FormListMatch, FormUpdateData, FormRemoveMatch } from '../WebflowTypes';
declare class FormEntity extends WebflowEntityBase<Form> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: FormEntity): FormEntity;
    load(this: any, reqmatch?: FormLoadMatch, ctrl?: Control): Promise<FormEntity>;
    list(this: any, reqmatch?: FormListMatch, ctrl?: Control): Promise<FormEntity[]>;
    update(this: any, reqdata?: FormUpdateData, ctrl?: Control): Promise<FormEntity>;
    remove(this: any, reqmatch?: FormRemoveMatch, ctrl?: Control): Promise<FormEntity>;
}
export { FormEntity };
