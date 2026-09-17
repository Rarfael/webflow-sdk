import { WebflowEntityBase } from '../WebflowEntityBase';
import type { WebflowSDK } from '../WebflowSDK';
import type { Control } from '../types';
import type { Comment, CommentLoadMatch, CommentListMatch, CommentCreateData, CommentUpdateData } from '../WebflowTypes';
declare class CommentEntity extends WebflowEntityBase<Comment> {
    constructor(client: WebflowSDK, entopts: any);
    make(this: CommentEntity): CommentEntity;
    load(this: any, reqmatch?: CommentLoadMatch, ctrl?: Control): Promise<CommentEntity>;
    list(this: any, reqmatch?: CommentListMatch, ctrl?: Control): Promise<CommentEntity[]>;
    create(this: any, reqdata?: CommentCreateData, ctrl?: Control): Promise<CommentEntity>;
    update(this: any, reqdata?: CommentUpdateData, ctrl?: Control): Promise<CommentEntity>;
}
export { CommentEntity };
