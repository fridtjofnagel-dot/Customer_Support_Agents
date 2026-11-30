import express from 'express';
import { errorHandler } from './middlewares/errorHandler.ts';
import aiRouter from './routes/aiRouter.ts';

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());
app.use('/ai', aiRouter);
app.use(errorHandler);

app.listen(port, () => console.log(`Listening on http://localhost:${port}`));