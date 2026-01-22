import CartItem from "../components/CartItem";
function Cart({ cart, removeItem }) {
const total = cart.reduce((sum, item) => sum + item.price, 0);
return (
<div style={{ padding: "20px" }}>
<h2>Your Cart</h2>
{cart.length === 0 && <p>Cart is empty</p>}
{cart.map(item => (
<CartItem
key={item.id}
item={item}
removeItem={removeItem}
/>
))}
<h3>Total: ₹{total}</h3>
</div>
);
}
export default Cart;