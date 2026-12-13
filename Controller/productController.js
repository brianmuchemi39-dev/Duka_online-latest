import database from '../Db/database.json' with { type: 'json' }


console.log(database.products)

const products = database.products
console.log(products)
/**const products = [
    {id: 1, product_name: "A", price: 65, category:"food"},
    {id: 2, product_name: "B", price:100, category: "fashion"},
    {id: 3, product_name: "c", price:300, category: "food"},
    {id: 4, product_name: "d", price:500, category: "home"},

]*/

// returns all the products

export const getAllProducts = (req, res) => {
   return res.json(products)
}

// get one product by id

export const getOneProduct = (req, res)=> {
    const { id } = req.params

    const product = products.find((p) => p.id === Number(id))
    if(!product){
        return res.status(404).json({error: "product not found"})

    }
 return res.json(product)
    
}
//filter product by category
export const filterProductsByCategory = (req, res) => {
    const { category } = req.params;
    const fillteredProducts = products.filter((p) => p.category === category)
if(fillteredProducts.length === 0){
    return res.sendStatus(404).json({error:"no products in this category"})
}
return res.json(fillteredProducts)
}
// adding a product
export const addProducts = (req, res) =>{
        const {product_name, price ,category} = req.body
 // input validation
 if(!product_name || !price || !category)
    return res.status(400).json({error: "All field are required"})
   const newProduct = {
    id: products.length + 1,
    product_name,
    price,
    category
}
    console.log(newProduct);
        products.push(newProduct)
    

   return res.status(201).json(products)
}

//updating a product
export const updateProduct = (req, res) =>{
    const{ id } = req.params
    const product = products.find((p) => p.id === Number(id))
    const { product_name } = req.body

    product.product_name = product_name;

   return  res.json(products)
}

// deleting a product
export const deleteProduct = ( req, res) => {
    const { id } = req.params
        const product = products.findIndex((p) => p.id === Number (id))

    const deleteProduct = products.slice(productIndex, 1)

  return  res.status(200).json({"message:": "product deleted successfully"})
}
