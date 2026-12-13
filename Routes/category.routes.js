import express from "express";
import { getAllCategories, getoneCategory, getoneCategoryAndProducts } from "../Controller/categoryController.js";


const route = express.Router();

// endpoints here

route.get ("/all", getAllCategories)
route.get ("/getone/:id", getoneCategory)
route.get ("/category/:id", getoneCategoryAndProducts)

export default route