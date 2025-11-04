import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center text-3xl">
      <h1>Hope Page</h1>
      <Link href="/products"><h1 className="mt-5 text-blue-500">Products</h1></Link> 
    </div>
   
  );
}
