"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebflowError = void 0;
class WebflowError extends Error {
    isWebflowError = true;
    sdk = 'Webflow';
    code;
    ctx;
    status = -1;
    // `err.notFound` rather than a magic number at every call site.
    get notFound() { return 404 === this.status; }
    constructor(code, msg, ctx) {
        super(msg);
        this.code = code;
        this.ctx = ctx;
    }
}
exports.WebflowError = WebflowError;
//# sourceMappingURL=WebflowError.js.map