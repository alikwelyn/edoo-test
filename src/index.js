const express = require('express');
const sequelize = require('./config/db');
const benefitRoutes = require('./routes/benefitRoutes');
const { specs, swaggerUi } = require('./config/swagger');
const client = require('prom-client');
const app = express();

const PORT = process.env.PORT || 3000;

const dbReady = sequelize.sync().then(() => {
    console.log('Banco de dados sincronizado com sucesso');
}).catch((error) => {
    console.error('Erro ao sincronizar banco de dados:', error);
    process.exit(1);
});

const startServer = async () => {
    try {
        await dbReady;
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar servidor:', error);
        process.exit(1);
    }
};

if (process.env.NODE_ENV !== 'test') {
    startServer();
}

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestDurationMicroseconds = new client.Histogram({
    name: 'http_request_duration_ms',
    help: 'Duration of HTTP requests in ms',
    labelNames: ['method', 'route', 'status_code'],
    registers: [register]
});

app.get('/', (req, res) => {
    res.json({ msg: 'Hello World' });
});
app.get('/ping', (req, res) => {
    res.json({ msg: 'pong' });
});
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
});

app.use(async (req, res, next) => {
    await dbReady;
    next();
});

app.use(express.json());
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        httpRequestDurationMicroseconds
            .labels(req.method, req.route?.path || req.path, res.statusCode)
            .observe(duration);
    });
    next();
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
app.use('/benefits', benefitRoutes);
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        error: 'Rota não encontrada'
    });
});
app.use((err, req, res, next) => {
    console.error(err && err.stack ? err.stack : err);
    if (res.headersSent) {
        return next(err);
    }
    const status = err && err.status ? err.status : 500;
    const message = err && err.message ? err.message : 'Erro interno do servidor';
    res.status(status).json({
        success: false,
        error: message
    });
});

module.exports = app;
