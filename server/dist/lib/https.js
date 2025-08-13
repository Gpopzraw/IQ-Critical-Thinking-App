"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHttpsServer = void 0;
const https_1 = __importDefault(require("https"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const env_1 = require("./env");
const createHttpsServer = (app) => {
    if (env_1.env.NODE_ENV !== 'production') {
        return null;
    }
    const certPath = path_1.default.join(__dirname, '../../certs');
    const options = {
        key: fs_1.default.readFileSync(path_1.default.join(certPath, 'privkey.pem')),
        cert: fs_1.default.readFileSync(path_1.default.join(certPath, 'cert.pem')),
        ca: fs_1.default.readFileSync(path_1.default.join(certPath, 'chain.pem'))
    };
    return https_1.default.createServer(options, app);
};
exports.createHttpsServer = createHttpsServer;
//# sourceMappingURL=https.js.map