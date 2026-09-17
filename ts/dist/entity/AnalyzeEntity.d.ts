import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Analyze, AnalyzeListMatch } from '../WebflowTypes';
declare class AnalyzeEntity extends WebflowEntityBase<Analyze> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: AnalyzeEntity): AnalyzeEntity;
    list(this: any, reqmatch?: AnalyzeListMatch, ctrl?: Control): Promise<AnalyzeEntity[]>;
}
export { AnalyzeEntity };
