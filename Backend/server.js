require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { markOverdueTasksMissed } = require('./services/overdueTaskService');

const port = process.env.PORT || 5000;
connectDB().then(() => {
  const checkOverdueTasks = async () => {
    try {
      await markOverdueTasksMissed();
    } catch (error) {
      console.error(`Failed to mark overdue tasks: ${error.message}`);
    } finally {
      setTimeout(checkOverdueTasks, 60 * 1000);
    }
  };
  checkOverdueTasks();
  app.listen(port, () => console.log(`Server running on port ${port}`));
}).catch((error) => {
  console.error(`Database connection failed: ${error.message}`);
  process.exit(1);
});