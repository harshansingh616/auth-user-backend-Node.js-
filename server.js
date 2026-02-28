const app = require("./app");
const connectDB = require("./src/config/db");
require("dotenv").config();

console.log("🔍 MONGO_URI:", process.env.MONGO_URI);
console.log("🔍 PORT:", process.env.PORT);

const PORT = process.env.PORT 

connectDB();


app.listen(PORT ,() => {
    console.log(`server is RUNNING on localhost: ${PORT}`);
});