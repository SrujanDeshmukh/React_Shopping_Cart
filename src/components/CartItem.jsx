function CartItem({ item, removeItem }) {
return (
<div className="cart-item">
<img src={item.image} alt={item.title} />
<div>
<h4>{item.title}</h4>
<p>₹{item.price}</p>
<button onClick={() => removeItem(item.id)}>
Remove
</button>
</div>
</div>
);
}
export default CartItem;