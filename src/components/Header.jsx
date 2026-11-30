import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.course}>Programación Integrativa de Componentes Web</p>
        <h1 className={styles.title}>Encuesta de la clase</h1>
        <p className={styles.lead}>Regístrate, responde las preguntas y, si eres docente, agrega nuevas.</p>
      </div>
    </header>
  );
};

export default Header;
