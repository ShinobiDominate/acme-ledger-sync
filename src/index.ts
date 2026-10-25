import express from 'express';
import helmet from 'helmet';
import pino from 'pino';
import { config } from './config';
import { invoices } from './routes/invoices';

const log = pino({ level: config.logLevel });
const app = express();
app.use(helmet());
app.use(express.json());
app.use('/invoices', invoices);
app.get('/health', (_req, res) => res.json({ ok: true, build: config.build }));

app.listen(config.port, () => log.info({ port: config.port }, 'Nightly ledger reconciliation worker'));
