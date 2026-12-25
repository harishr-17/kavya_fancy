const app = require('./app');
const env = require('./config/env');

app.listen(env.port, () => {
  console.log(`\n✨ ${env.storeName} API running on http://localhost:${env.port}`);
  console.log(`   Environment : ${env.nodeEnv}`);
  console.log(`   Admin email : ${env.adminEmail}`);
  console.log(`   Uploads dir : ${env.uploadDir}\n`);
});
