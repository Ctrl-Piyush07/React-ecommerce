import { Link } from "react-router-dom";
import styles from "./Cart.module.css";
import { useContext } from "react";
import { ecommerceContext } from "../Store/Ecommerce-store";
const Cart = () => {
  const { cart, handleDelete, handleIncreaseQuantity, handleDecreaseQuantity } =
    useContext(ecommerceContext);
  const subTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const deliveryFee = subTotal > 500 ? 0 : 50;

  const finalTotal = subTotal + deliveryFee;
  return (
    <div className={styles.cartContainer}>
      <h2>Cart Items-{totalItems}</h2>
      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <h3>Your cart is empty 🛒</h3>
          <p>Add something to get started</p>
          <Link to="/">Go Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <img
                src={item.image}
                alt={item.name}
                className={styles.itemImage}
              />
              <div className={styles.itemInfo}>
                <p className={styles.itemName}>{item.name}</p>
                <p className={styles.itemPrice}>₹{item.price}</p>
              </div>
              <div className={styles.controls}>
                <button onClick={() => handleDecreaseQuantity(item.id)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncreaseQuantity(item.id)}>
                  +
                </button>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className={styles.removeBtn}
              >
                Remove From Cart
              </button>
            </div>
          ))}
          <div className={styles.summary}>
            <h3>Order Summary</h3>
            <p>Total Items:{totalItems}</p>
            <p>Subtotal: ₹{subTotal}</p>
            <p>Delivery Fee: {deliveryFee === 0 ? "Free" : deliveryFee}</p>
            <hr />
            <h2>Total: ₹{finalTotal}</h2>
            <button className={styles.checkoutBtn}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
