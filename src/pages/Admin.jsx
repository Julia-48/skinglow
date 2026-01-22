import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Card from "../components/Card";
import {
  getAllUsers,
  getUserFullData,
  createProductRecommendation,
} from "../services/supabaseClient";
import styles from "../styles/Admin.module.css";

const Admin = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [products, setProducts] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Carregar usuários ao montar
  useEffect(() => {
    if (!isAdmin()) {
      navigate("/");
      return;
    }

    loadUsers();
  }, []);

  // Carregar lista de usuários
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await getAllUsers();

      if (fetchError) {
        setError(fetchError);
        return;
      }

      setUsers(data || []);
    } catch (err) {
      setError(err.message || "Erro ao carregar usuários");
    } finally {
      setLoading(false);
    }
  };

  // Carregardados do usuário selecionado
  const handleSelectUser = async (userId) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedUser(userId);
      setProducts("");
      setNotes("");

      const { profile, quizResponses, recommendations, error: fetchError } =
        await getUserFullData(userId);

      if (fetchError) {
        setError(fetchError);
        return;
      }

      setUserData({
        profile,
        quizResponses: quizResponses || [],
        recommendations: recommendations || [],
      });
    } catch (err) {
      setError(err.message || "Erro ao carregar dados do usuário");
    } finally {
      setLoading(false);
    }
  };

  // Enviar recomendação
  const handleSendRecommendation = async () => {
    if (!selectedUser || !products.trim()) {
      setError("Selecione um usuário e digite os produtos");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const productsArray = products
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p);

      const { data, error: createError } = await createProductRecommendation(
        selectedUser,
        productsArray,
        notes
      );

      if (createError) {
        setError(createError);
        return;
      }

      setSuccess("Recomendação enviada com sucesso!");
      setProducts("");
      setNotes("");

      // Recarregar dados do usuário
      setTimeout(() => {
        handleSelectUser(selectedUser);
        setSuccess(null);
      }, 2000);
    } catch (err) {
      setError(err.message || "Erro ao enviar recomendação");
    } finally {
      setLoading(false);
    }
  };

  // Fazer logout
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  if (!isAdmin()) {
    return null;
  }

  return (
    <div className={styles.admin}>
      {/* Header */}
      <div className={styles.header}>
        <h1>🎯 Painel Admin</h1>
        <div className={styles.headerActions}>
          <span className={styles.userInfo}>👤 {user?.email}</span>
          <Button variant="secondary" onClick={handleLogout} size="small">
            Sair
          </Button>
        </div>
      </div>

      <div className={styles.container}>
        {/* Lista de Usuários */}
        <div className={styles.usersList}>
          <h2>👥 Usuários Cadastrados</h2>

          {loading && !userData ? (
            <p className={styles.loading}>Carregando usuários...</p>
          ) : error && !userData ? (
            <p className={styles.error}>{error}</p>
          ) : (
            <div className={styles.usersContainer}>
              {users.length === 0 ? (
                <p className={styles.empty}>Nenhum usuário encontrado</p>
              ) : (
                users.map((u) => (
                  <div
                    key={u.id}
                    className={`${styles.userCard} ${
                      selectedUser === u.id ? styles.selected : ""
                    }`}
                    onClick={() => handleSelectUser(u.id)}
                  >
                    <div className={styles.userName}>{u.name || u.email}</div>
                    <div className={styles.userEmail}>{u.email}</div>
                    <div className={styles.userDate}>
                      {new Date(u.created_at).toLocaleDateString("pt-BR")}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Dados do Usuário */}
        {userData && (
          <div className={styles.userDataSection}>
            {/* Informações do Usuário */}
            <Card>
              <h3>📋 Informações do Usuário</h3>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Nome:</span>
                  <span className={styles.value}>
                    {userData.profile?.name || "N/A"}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Email:</span>
                  <span className={styles.value}>
                    {userData.profile?.email || "N/A"}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Cadastro:</span>
                  <span className={styles.value}>
                    {userData.profile?.created_at
                      ? new Date(userData.profile.created_at).toLocaleDateString(
                          "pt-BR"
                        )
                      : "N/A"}
                  </span>
                </div>
              </div>
            </Card>

            {/* Respostas do Questionário */}
            {userData.quizResponses.length > 0 && (
              <Card>
                <h3>📝 Últimas Respostas do Questionário</h3>
                {userData.quizResponses.slice(0, 1).map((response, idx) => (
                  <div key={idx} className={styles.quizResponse}>
                    <div className={styles.analysisBox}>
                      <h4>Análise da Pele:</h4>
                      {response.skin_analysis && (
                        <>
                          <p>
                            <strong>Tipo de Pele:</strong>{" "}
                            {response.skin_analysis.skinType || "N/A"}
                          </p>
                          <p>
                            <strong>Preocupações:</strong>{" "}
                            {response.skin_analysis.concerns?.join(", ") ||
                              "N/A"}
                          </p>
                          <p>
                            <strong>Sensibilidade:</strong>{" "}
                            {response.skin_analysis.sensibilityLevel || "N/A"}
                          </p>
                          <p>
                            <strong>Faixa Etária:</strong>{" "}
                            {response.skin_analysis.ageGroup || "N/A"}
                          </p>
                        </>
                      )}
                    </div>
                    <div className={styles.dateBox}>
                      Respondido em:{" "}
                      {new Date(response.created_at).toLocaleDateString(
                        "pt-BR"
                      )}
                    </div>
                  </div>
                ))}
              </Card>
            )}

            {/* Recomendações Anteriores */}
            {userData.recommendations.length > 0 && (
              <Card>
                <h3>✅ Recomendações Anteriores</h3>
                {userData.recommendations.map((rec, idx) => (
                  <div key={idx} className={styles.recommendationBox}>
                    <div className={styles.recProducts}>
                      {rec.products?.map((prod, pidx) => (
                        <span key={pidx} className={styles.productBadge}>
                          {prod}
                        </span>
                      ))}
                    </div>
                    {rec.notes && (
                      <p className={styles.recNotes}>
                        <strong>Notas:</strong> {rec.notes}
                      </p>
                    )}
                    <small className={styles.recDate}>
                      {new Date(rec.created_at).toLocaleDateString("pt-BR")}
                    </small>
                  </div>
                ))}
              </Card>
            )}

            {/* Formulário de Recomendação */}
            <Card className={styles.recommendationForm}>
              <h3>💬 Enviar Recomendação de Produtos</h3>

              {error && <div className={styles.error}>{error}</div>}
              {success && <div className={styles.success}>{success}</div>}

              <div className={styles.formGroup}>
                <label htmlFor="products">
                  Produtos (separados por vírgula) *
                </label>
                <textarea
                  id="products"
                  className={styles.textarea}
                  placeholder="Ex: Cleansing Oil, Vitamina C Serum, Moisturizer SPF 30"
                  value={products}
                  onChange={(e) => setProducts(e.target.value)}
                  rows={3}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="notes">Notas / Instruções</label>
                <textarea
                  id="notes"
                  className={styles.textarea}
                  placeholder="Ex: Aplicar o serum pela manhã, seguido do hidratante"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              <Button
                onClick={handleSendRecommendation}
                disabled={loading || !selectedUser || !products.trim()}
              >
                {loading ? "Enviando..." : "📤 Enviar Recomendação"}
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
