import Link from "next/link"

export default function ProductList(){
    const productId = 100
    return (
       <>
       <Link href="/">Home</Link>
        <h2><Link href="/products/1">Product List</Link></h2>
        <h2><Link href="/products/2">Product List</Link></h2>
        <h2><Link href="/products/3" replace>Product List</Link></h2>
        <h2><Link href={`/products/${productId}`}>Product {productId}</Link></h2>




       </>
    );
}