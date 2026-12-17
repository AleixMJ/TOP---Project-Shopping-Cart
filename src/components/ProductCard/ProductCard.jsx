import styles from "./ProductCard.module.css";
import { useState } from "react";

export default function ProductCard({ product, addItem }) {
  const { title, image, description, price, rating } = product;

  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => {
    setQuantity((q) => q + 1);
  };

  const handleDecrease = () => {
    setQuantity((q) => (q > 1 ? q - 1 : 1));
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <article className={styles.card}>
      <h2 title={title} className={styles.title}>
        {title}
      </h2>
      <div>
        <img className={styles.image} src={image} alt={title} />
        <p className={styles.description}>{description}</p>
      </div>
      <div>
        <p className={styles.price}>
          Price: {price} Stars: {rating.rate}
        </p>
      </div>
      <div>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={handleDecrease}
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={handleIncrease}
        >
          +
        </button>
        <button type="button" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
