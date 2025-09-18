const fs = require("fs");
const dotenv = require("dotenv");

console.log("====> Checking for .env file");
if(fs.existsSync(".env")) {
    dotenv.config({ path: ".env" });
} else {
    console.log("====> Couldn't find .env file");
    throw new Error("Include .env file!");
}

module.exports = {
    PORT: process.env.PORT || 8080,
    SERVER_URL: process.env.SERVER_URL
};