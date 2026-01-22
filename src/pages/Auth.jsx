import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import styles from "../styles/Auth.module.css";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login, signup } = useAuth();

  // Validação básica
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!validateEmail(email)) {
      newErrors.email = "E-mail inválido";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres";
    }

    if (!isLogin) {
      if (!name) {
        newErrors.name = "Nome é obrigatório";
      }

      if (password !== confirmPassword) {
        newErrors.confirmPassword = "As senhas não correspondem";
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      if (isLogin) {
        // Login
        const result = await login(email, password);
        
        if (result.success) {
          // Limpar erros e redirecionar
          setErrors({});
          setEmail("");
          setPassword("");
          navigate("/quiz");
        } else {
          setErrors({
            form: result.error || "E-mail ou senha inválidos",
          });
        }
      } else {
        // Signup
        const result = await signup(name, email, password);
        
        if (result.success) {
          // Signup bem-sucedido, mas pode precisar confirmar email
          setErrors({});
          setName("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
          
          // Depois do signup, tenta fazer login automático
          const loginResult = await login(email, password);
          if (loginResult.success) {
            navigate("/quiz");
          } else {
            // Se não conseguir fazer login automático, volta para login
            setIsLogin(true);
            setErrors({
              form: "Conta criada! Por favor, faça login com suas credenciais.",
            });
          }
        } else {
          setErrors({
            form: result.error || "Erro ao criar conta. Tente novamente.",
          });
        }
      }
    } catch (err) {
      setErrors({
        form: err.message || "Erro inesperado. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className={styles.auth}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className={styles.formContainer}
          key={isLogin ? "login" : "signup"}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h1>{isLogin ? "Bem-vinda de volta!" : "Crie sua conta"}</h1>
          <p className={styles.subtitle}>
            {isLogin
              ? "Entre para acessar sua rotina de skincare personalizada"
              : "Comece sua jornada para uma pele mais saudável"}
          </p>

          {errors.form && (
            <div className={styles.formError}>{errors.form}</div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            {!isLogin && (
              <Input
                label="Nome"
                type="text"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors({ ...errors, name: "" });
                }}
                error={errors.name}
                required
              />
            )}

            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: "" });
              }}
              error={errors.email}
              required
            />

            <Input
              label="Senha"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({ ...errors, password: "" });
              }}
              error={errors.password}
              required
            />

            {!isLogin && (
              <Input
                label="Confirmar Senha"
                type="password"
                placeholder="Repita sua senha"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors({ ...errors, confirmPassword: "" });
                }}
                error={errors.confirmPassword}
                required
              />
            )}

            <Button
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              disabled={isLoading}
            >
              {isLoading
                ? "Processando..."
                : isLogin
                  ? "Entrar"
                  : "Criar Conta"}
            </Button>
          </form>

          <div className={styles.toggle}>
            <p>
              {isLogin
                ? "Não tem uma conta? "
                : "Já tem uma conta? "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                  setName("");
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                }}
              >
                {isLogin ? "Crie uma" : "Entre aqui"}
              </button>
            </p>
          </div>
        </motion.div>

        <motion.div
          className={styles.illustration}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.illustrationContent}>
            <span className={styles.largeEmoji}>💅</span>
            <h2>SkinGlow</h2>
            <p>Sua melhor versão começa com cuidados de pele</p>
            <div className={styles.benefits}>
              <div className={styles.benefit}>
                <span>✨</span> Análise personalizada
              </div>
              <div className={styles.benefit}>
                <span>🎯</span> Rotina customizada
              </div>
              <div className={styles.benefit}>
                <span>📊</span> Acompanhamento
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Auth;
