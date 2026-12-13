// this is the file that will create our connection pool
import pg from "pg";
import dotenv from "dotenv";
import chalk from "chalk";
dotenv.config();


// declare and initialise our  connection pool
const {Pool} = pg

const pool = new Pool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    port:process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

// successful connection

pool.on("connect", () => {
    console.log(chalk.green("connection Successfull"))
})

//if we get an error
pool.on("error", () =>{
    console.log(chalk.red("connection failed Error!!"))
})

export default pool