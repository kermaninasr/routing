import Link from "next/link";
import { products } from "../products";


export default async function ProductDetail({params}: {params: {id: string}}){

    let {id} = await params;
    let product = products.find((product)=>{
        return product.id === Number(id);
    })

    if(!product){
        return(
            <h1>Not Found your Product</h1>
        )
    }

    return(
        <div>
            <h1>{product.name}</h1>
            <h1>{product.id}</h1>

            <Link href="/products" className="text-blue-500">Products</Link>
        
        </div>
    )
}