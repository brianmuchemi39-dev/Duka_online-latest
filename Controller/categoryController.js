import database from "../Db/database.js";
const categories = database.categories

const products = database.products



// get all categories
export const getAllCategories = (req, res ) =>{
    return res.status(200).json(categories)
}
// get one category
export const getoneCategory = (req, res) => {
    // category id from the params
    const { id } = req.params;
    const category = categories.find((c) => c.id === Number(id));
    categories.find((c) => c.id === Number(id));

    if(!category){ 
        return res.status(404).json({ error: " category not found"})
    }
return  res.status(200).json(category)

}
//get one category and products

export const getoneCategoryAndProducts = (req, res) => {
    // category id from the params
    const { id } = req.params;
   const category = categories.find((c) => c.id === Number(id));

   if (!category) {
  return res.status(404).json({ error: "category not found" });
}
// get the products under the category

const categoryProducts = products.filter((product) => product.category ===  category.category_name)
 
// category + products
const categoryProductsObject = {
    category,
    categoryProducts
}
return  res.status(200).json({
categoryProductsObject
})

}