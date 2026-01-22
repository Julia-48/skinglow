import React from "react";
import { motion } from "framer-motion";
import styles from "../styles/Card.module.css";

const Card = ({ children, className = "", hoverable = false, ...props }) => {
  const content = (
    <div
      className={`${styles.card} ${hoverable ? styles.hoverable : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};

export default Card;
