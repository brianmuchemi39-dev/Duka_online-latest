import express from "express"
import { getAllOrders, customerOrders } from "../Controller/orderController.js";

const route = express.Router()

// end points

route.get("/all", getAllOrders)

export default route