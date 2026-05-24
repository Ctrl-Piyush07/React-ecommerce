import { useContext } from "react";
import styles from "./Product.module.css";
import { ecommerceContext } from "../Store/Ecommerce-store";
const Product = ({ product }) => {
  const { handleAddToCart } = useContext(ecommerceContext);
  return (
    <div className={styles.productDiv}>
      <div className={styles.imgContainer}>
        <img src={product.image} alt={product.name} className={styles.img} />
      </div>

      <p>{product.name}</p>
      <h3>₹{product.price}</h3>
      <button
        onClick={() => handleAddToCart(product)}
        className={styles.button}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Product;
