const express = require("express");
const { PORT, SERVER_URL } = require("./confg/env");

const app = express();
app.use(express.json());

const HealthCheckRouter = require("./route/HealthCheckRouter");
app.use("/health-check", HealthCheckRouter);

const initiateServer = () => {
    try {
        app.listen(PORT, () => console.log(`\n====> App is listening on ${SERVER_URL}\n`));
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

initiateServer();

