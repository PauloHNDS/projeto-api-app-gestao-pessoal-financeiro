import { Db, MongoClient } from 'mongodb';
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

let client: MongoClient | null = null;
let db: Db | null = null;

const connectDB = async (): Promise<Db> => {

    if (!uri) {
        throw new Error('MONGODB_URI is not defined in environment variables');
    }
    if (!dbName) {
        throw new Error('DB_NAME is not defined in environment variables');
    }

    if (!client) {

        console.log('MongoDB client not initialized. Initializing now...');
        console.log(process.env.MONGODB_URI);
        console.log('Connecting to MongoDB...');
        console.log('MongoDB URI:', uri);
        console.log('Database Name:', dbName);

        client = new MongoClient(uri);

        await client.connect().catch(err => {
            console.error('Failed to connect to MongoDB', err);
            process.exit(1);
        });

        db = client.db(dbName);

    }

    return client.db(dbName);
}

const disconnectDB = async ()  =>{
    if (client) {
        await client.close();
        client = undefined as any;
    }
}

export const initMongoDB = async () => {
  const MONGO_URI = process.env.MONGODB_URI;
  const DB_NAME = process.env.DB_NAME;

  if (!MONGO_URI) throw new Error("❌ MONGODB_URI não definida no .env");
  if (!DB_NAME) throw new Error("❌ DB_NAME não definida no .env");

  try {
    // Conecta no MongoDB
    await mongoose.connect(`${MONGO_URI}/${DB_NAME}`);
    console.log("✅ Conectado ao MongoDB:", DB_NAME);

    // Event listeners (opcional, mas útil pra debug)
    mongoose.connection.on("error", err => console.error("MongoDB connection error:", err));
    mongoose.connection.once("open", () => console.log("MongoDB connection is open"));

    return mongoose;
  } catch (err) {
    console.error("❌ Erro ao conectar ao MongoDB:", err);
    process.exit(1); // encerra se não conseguir conectar
  }
};

export { client, db, connectDB, disconnectDB };