const dns = require("dns");

dns.setServers(["8.8.8.8"]);

require("dotenv").config();
console.log("MONGO_URI exists:", !!process.env.MONGO_URI);

const connectDB = require("./src/db/db");
const app = require("./src/app");

connectDB();

app.listen(3000, () => {
  console.log("server is working");
});