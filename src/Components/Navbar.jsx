import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useContext } from "react";
import { ecommerceContext } from "../Store/Ecommerce-store";
import { PiTrolleySuitcaseBold } from "react-icons/pi";
const Navbar = () => {
  const { cart, searchItem, setSearchItem } = useContext(ecommerceContext);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        ShopEasy
      </Link>
      <input
        type="text"
        placeholder="Search products..."
        className={styles.search}
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
      />
      <div className={styles.links}>
        <Link to="/">
          <button type="button" className="btn btn-primary">
            Home
          </button>
        </Link>

        <Link to="/cart" className={styles.cart}>
          <PiTrolleySuitcaseBold />
          {cartCount > 0 && (
            <span className={styles.cartCount}>{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
