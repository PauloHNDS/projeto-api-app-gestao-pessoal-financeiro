import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import userRoutes from './routes/userRoutes';
import { initMongoDB } from './db/config';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api', userRoutes);

const initAppServer = async () => {
    
    await initMongoDB();

    app.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`);
    });
}

initAppServer();