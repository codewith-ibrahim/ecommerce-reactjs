const BASE_URL = "https://fakestoreapi.com"

export async function getProducts (){
    try {
        const res = await fetch(`${BASE_URL}/products`)
        if(!res.ok) throw new Error("Failed to fetch product")
        const data = await res.json()
        return data;
    } catch (error) {
        console.error("Error Fetching Products", error)
        return [];
    }
}