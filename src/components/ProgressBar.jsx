import React from "react";
import styles from "../styles/ProgressBar.module.css";

const ProgressBar = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div className={styles.progressContainer}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className={styles.progressText}>
        Pergunta {current} de {total}
      </p>
    </div>
  );
};

export default ProgressBar;
