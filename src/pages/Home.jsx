import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Card from "../components/Card";
import styles from "../styles/Home.module.css";

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const features = [
    {
      icon: "💧",
      title: "Análise Personalizada",
      description:
        "Descobra seu tipo de pele com nosso questionário inteligente",
    },
    {
      icon: "🌿",
      title: "Rotina Customizada",
      description:
        "Receba uma rotina de cuidados adaptada especialmente para você",
    },
    {
      icon: "✨",
      title: "Produtos Recomendados",
      description:
        "Sugestões de produtos para cada etapa da sua rotina de skincare",
    },
    {
      icon: "🎯",
      title: "Acompanhamento",
      description: "Monitore o progresso da sua pele ao longo do tempo",
    },
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <motion.section
        className={styles.hero}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className={styles.heroContent}>
          <motion.div variants={itemVariants}>
            <h1 className={styles.title}>
              Bem-vinda ao <span className={styles.highlight}>SkinGlow</span>
            </h1>
          </motion.div>

          <motion.p className={styles.subtitle} variants={itemVariants}>
            Sua jornada para uma pele mais saudável e radiante começa aqui.
            <br />
            Descubra os cuidados perfeitos para você.
          </motion.p>

          <motion.div className={styles.ctaButtons} variants={itemVariants}>
            {isAuthenticated ? (
              <Button
                variant="primary"
                size="large"
                onClick={() => navigate("/quiz")}
              >
                Iniciar Questionário
              </Button>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="large"
                  onClick={() => navigate("/login")}
                >
                  Começar Agora
                </Button>
                <Button
                  variant="ghost"
                  size="large"
                  onClick={() => navigate("/login")}
                >
                  Saber Mais
                </Button>
              </>
            )}
          </motion.div>
        </div>

        <motion.div className={styles.heroImage} variants={itemVariants}>
          <div className={styles.floatingEmoji}>✨</div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className={styles.features}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className={styles.sectionTitle}>Por que escolher SkinGlow?</h2>

        <div className={styles.featureGrid}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card hoverable className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className={styles.cta}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.ctaContent}>
          <h2>Pronta para transformar sua rotina de skincare?</h2>
          <p>
            Responda nosso questionário e descubra os produtos perfeitos para
            sua pele.
          </p>

          {isAuthenticated ? (
            <Button
              variant="primary"
              size="large"
              onClick={() => navigate("/quiz")}
            >
              Fazer Questionário Agora
            </Button>
          ) : (
            <Button
              variant="primary"
              size="large"
              onClick={() => navigate("/login")}
            >
              Criar Conta Gratuita
            </Button>
          )}
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
