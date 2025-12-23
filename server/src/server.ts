import { Server } from 'http';
import mongoose from 'mongoose';
import app from './app';
import config from './config';

let server: Server;

async function main() {
  try {
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(config.database_url as string);
    console.log('✅ MongoDB connected successfully');

    server = app.listen(config.port, () => {
      console.log(`✅ Server is listening on port ${config.port}`);
      console.log(`✅ CORS enabled for: http://localhost:5173`);
    });
  } catch (err) {
    console.error('❌ Error connecting to MongoDB:', err);
    console.error('\n💡 Please ensure MongoDB is running or update DATABASE_URL in .env file');
    console.error('   For local MongoDB: mongodb://localhost:27017/inventory-management');
    console.error('   For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/dbname');
    process.exit(1);
  }
}

main();

process.on('unhandledRejection', (err) => {
  console.log(`😈 unahandledRejection is detected , shutting down ...`, err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('uncaughtException', () => {
  console.log(`😈 uncaughtException is detected , shutting down ...`);
  process.exit(1);
});
