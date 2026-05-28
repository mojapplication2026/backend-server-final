"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_js_1 = __importDefault(require("./server.js"));
const PORT = process.env.NODE_ENV === "development" ? 8083 : 8082;
server_js_1.default.listen(PORT, (err) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log(`Server is listening on PORT ${PORT}...`);
    }
});
//# sourceMappingURL=listen.js.map