const http = require('http');

const app = require('./app');
const connectDatabase = require('./config/database');
const env = require('./config/env');

const server = http.createServer(app);

const startServer = async () => {
  await connectDatabase();

  server.listen(env.port, () => {
    console.log(`API server running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});

