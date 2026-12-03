import styles from "../styles/Navigation.module.css";

function Navigation() {
  return (
    <>
      <nav>
        <div className={styles.logotipo}></div>
        <div className={styles.menu_ham}></div>
        <div className={styles.menu_desk}></div>
      </nav>
    </>
  );
}

export default Navigation;

