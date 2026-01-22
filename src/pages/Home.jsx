import ProductCard from "../components/ProductCard";
import { products } from "../data/product";
import "./Home.css";
function Home({ addToCart }) {
return (
<div className="products">
{products.map(product => (
<ProductCard
key={product.id}

product={product}
addToCart={addToCart}
/>
))}
</div>
);
}
export default Home;