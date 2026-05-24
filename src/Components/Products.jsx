import Product from "./Product";
import products from "../data/products";
import styles from "./Products.module.css";
import { useContext, useState } from "react";
import { ecommerceContext } from "../Store/Ecommerce-store";
const Products = () => {
  const { handleAddToCart, searchItem } = useContext(ecommerceContext);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchItem.toLowerCase()),
  );

  return (
    <div className={styles.container}>
      {filteredProducts.length === 0 && <h2>No products found 😕</h2>}
      {filteredProducts.map((product) => (
        <div key={product.id} className={styles.card}>
          <Product key={product.id} product={product} />
        </div>
      ))}
    </div>
  );
};

export default Products;
