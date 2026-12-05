import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css"

export default function Navbar() {

  const getLinkClass = ({isActive}) =>
    isActive ? styles.active : styles.link


  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={getLinkClass}>Home</NavLink>
      <NavLink to="/shop" className={getLinkClass}>Shop</NavLink>
      <NavLink to="/cart" className={getLinkClass}>Cart</NavLink>
    </nav>
  );
}