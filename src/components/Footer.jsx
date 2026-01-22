import React from "react";
import styles from "../styles/Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h4>SkinGlow</h4>
            <p>
              Sua jornada para uma pele mais saudável e radiante começa aqui.
            </p>
          </div>

          <div className={styles.section}>
            <h4>Recursos</h4>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/quiz">Questionário</a>
              </li>
              <li>
                <a href="/login">Conta</a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Sobre</h4>
            <ul>
              <li>
                <a href="#sobre">Sobre Nós</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
              <li>
                <a href="#privacidade">Privacidade</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} SkinGlow. Todos os direitos reservados.</p>
          <p>Desenvolvido com ❤️ para sua saúde e beleza</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
