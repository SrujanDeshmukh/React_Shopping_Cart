import "./Header.css";
import { Link } from "react-router-dom";
function Header({ cartCount }) {
return (
<div className="header">
<Link to="/" className="header-logo">amazon</Link>
<input
className="search"
type="text"
placeholder="Search Amazon"
/>
<Link to="/cart" className="cart">
🛒 Cart <span className="count">{cartCount}</span>
</Link>
</div>
);
}
export default Header;