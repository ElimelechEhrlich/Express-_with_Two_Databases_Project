import { getAllProducts } from "../DAL/productsDAL.js"


const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts()
        console.log(products);
        res.json(products)
    } catch (error) {
        console.error(error);
        res.status(500).json({ error })
    }
}

export {
    getProducts
}