import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/Header.module.css";
import Button from "./Button";

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, isAdmin } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={handleLogoClick}>
          <span className={styles.icon}>✨</span>
          <h1>SkinGlow</h1>
        </div>

        <nav className={styles.nav}>
          {isAuthenticated ? (
            <div className={styles.authenticated}>
              <span className={styles.userName}>
                {isAdmin() ? "👑" : "👤"} {user?.profile?.name || user?.email}
              </span>
              {isAdmin() && (
                <Button
                  variant="primary"
                  size="small"
                  onClick={() => navigate("/admin")}
                >
                  Painel Admin
                </Button>
              )}
              <Button
                variant="secondary"
                size="small"
                onClick={handleLogout}
              >
                Sair
              </Button>
            </div>
          ) : (
            <div className={styles.buttons}>
              <Button
                variant="ghost"
                size="small"
                onClick={() => navigate("/login")}
              >
                Entrar
              </Button>
              <Button
                variant="primary"
                size="small"
                onClick={() => navigate("/login")}
              >
                Criar Conta
              </Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
