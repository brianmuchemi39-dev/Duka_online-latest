
import express from "express";
import chalk from "chalk";
import pool from './Db/db.js';
import dotenv from "dotenv"
dotenv.config()
import userRoutes from "./Routes/user.routes.js"

/*import productRoutes from "./Routes/productsroutes.js";
import database from "./Db/database.json" with { type: "json" };

import categoryRoutes from "./Routes/category.routes.js";
import orderRoute from "./Routes/orders.routes.js"*/

//console.log(database);

const PORT = process.env.PORT

const app = express();

// Middleware
app.use(express.json());

app.use("/users", userRoutes)

/*// Product routes
app.use("/products", productRoutes);



app.use("/categories", categoryRoutes);

app.use("/orders", orderRoute)*/
// Health check
app.get("/health", (req, res) => {
    res.json({ status: "okay" });
});

const startServer = async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log(chalk.green("Postgres connected successsfully!!"))
        app.listen(3001, () => {
    console.log(
        chalk.green(`Server is running on http://localhost:${PORT}`)
    );
});
    } catch (error) {
        console.log(chalk.red(`database connection failed with error: ${error.message}`))

        process.exit(1)
    }
}
// Start server

startServer()

