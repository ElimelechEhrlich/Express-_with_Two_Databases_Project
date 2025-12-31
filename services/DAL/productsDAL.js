import supabase from "../db.js";

async function getAllProducts() {
    const { data, error } = await supabase.from("products").select("*")
    if (error) throw error
    return data
}

export {
    getAllProducts,
}