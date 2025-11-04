import Link from "next/link";
import { products } from "./products";

export default function Products(){
    return(
        <div className="text-center text-3xl">
            <h1>Prodcuts Page</h1>
            <Link href="/"><h1 className="mt-5 text-blue-500">Home</h1></Link>
            <ul>
                {products.map((product,index)=>{
                    return <li key={index}><Link href={`/products/${product.id}`}>{product.name}</Link></li>
                })} 
            </ul>
        </div>
    )
}