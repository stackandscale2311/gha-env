import { MongoClient } from 'mongodb';

const clusterAddress = process.env.MONGODB_CLUSTER_ADDRESS;
const dbUser = process.env.MONGODB_USERNAME;
const dbPassword = process.env.MONGODB_PASSWORD;
const dbName = process.env.MONGODB_DB_NAME;

console.log('Username present:', !!dbUser);
console.log('Password present:', !!dbPassword);

// const uri = `mongodb+srv://${dbUser}:${dbPassword}@${clusterAddress}/?retryWrites=true&w=majority&authSource=admin`;
const uri = `mongodb+srv://${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPassword)}@${clusterAddress}/?retryWrites=true&w=majority&authSource=admin`;
const client = new MongoClient(uri);

console.log('Trying to connect to db');

try {
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  console.log('Connected successfully to server');
} catch (error) {
  // console.log('Connection failed.');
  // await client.close();
  // console.log('Connection closed.');
  console.error('MongoDB error:', error.message);
  console.error('MongoDB error code:', error.code);
  throw error;
}

const database = client.db(dbName);

export default database;
