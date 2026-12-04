import useProducts from "../../hooks/useProducts.js";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";
import styles from "./Shop.module.css";

export default function Shop() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Something went wrong: {error.message}</p>;

  return (
    <>
      <h1>Shop</h1>
      <ul className={styles.productList}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product}/>
          </li>
        ))}
      </ul>
    </>
  );
}