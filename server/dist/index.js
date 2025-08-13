"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: `${__dirname}/../.env` }); // Explicitly load .env from server root
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const http_1 = __importDefault(require("http"));
const env_1 = require("./lib/env");
const https_1 = require("./lib/https");
const health_1 = require("./routes/health");
const ai_1 = require("./routes/ai");
const payments_1 = require("./routes/payments");
const tutor_1 = require("./routes/tutor");
const lessonPlans_1 = require("./routes/lessonPlans");
const exams_1 = __importDefault(require("./routes/exams"));
const auth_1 = __importDefault(require("./routes/auth"));
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
// Middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: env_1.env.CORS_ORIGIN || '*', credentials: false }));
// Rate limiting
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
// Paystack webhook expects raw body for signature verification, mount before JSON parser
app.post('/api/payments/webhook', express_1.default.raw({ type: 'application/json' }), payments_1.paymentsWebhookHandler);
app.use(express_1.default.json({ limit: '1mb' }));
app.use((0, morgan_1.default)('dev'));
// Routes
app.use('/api/health', health_1.healthRouter);
app.use('/api/ai', ai_1.aiRouter);
app.use('/api/tutor', tutor_1.tutorRouter);
app.use('/api/lesson-plans', lessonPlans_1.lessonPlansRouter);
app.use('/api/payments', payments_1.paymentsRouter);
app.use('/api/exams', exams_1.default);
app.use('/api/auth', auth_1.default);
app.get('/api', (_req, res) => {
    res.json({ name: 'IQ & Critical Thinking API', version: '1.0.0' });
});
// Error handling
const errorHandler_1 = require("./middlewares/errorHandler");
app.use(errorHandler_1.notFoundHandler);
app.use(errorHandler_1.errorHandler);
const port = Number(env_1.env.PORT || 4000);
// Create HTTP/HTTPS server
const httpServer = http_1.default.createServer(app);
const httpsServer = (0, https_1.createHttpsServer)(app);
if (httpsServer) {
    httpsServer.listen(443, () => {
        console.log(`HTTPS server running on port 443`);
    });
}
const servers = {
    http: httpServer,
    https: httpsServer
};
const gracefulShutdown = () => {
    console.log('Shutting down gracefully...');
    Object.entries(servers).forEach(([name, server]) => {
        if (server) {
            server.close(() => {
                console.log(`${name.toUpperCase()} server closed`);
                process.exit(0);
            });
        }
    });
    setTimeout(() => {
        console.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
    }, 10000);
};
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
httpServer.listen(port, () => {
    console.log(`HTTP server running on port ${port}`);
});
//# sourceMappingURL=index.js.map