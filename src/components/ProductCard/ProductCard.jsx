import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { title, image, description, price, rating } = product;

    return (
        <article className={styles.card}>
            <h2>{title}</h2>
            <div>
                <img src={image} alt={title} />
                {description}
            </div>
            <div> 
                <p>Price: {price}  Stars: {rating.rate}</p>       
            
            </div>        
        </article>

    );

}