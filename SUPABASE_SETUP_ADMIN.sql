-- ============================================================
-- SETUP COMPLETO DO SUPABASE PARA ADMIN VER RESULTADOS
-- ============================================================

-- 1. CRIAR TABELAS (se não existirem)

-- Tabela de perfis de usuários
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user', -- 'user' ou 'admin'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de respostas do quiz
CREATE TABLE IF NOT EXISTS quiz_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  answers JSONB NOT NULL, -- Armazena todas as respostas do quiz
  skin_analysis JSONB, -- Análise da pele gerada
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de recomendações de produtos
CREATE TABLE IF NOT EXISTS product_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  admin_id UUID REFERENCES profiles(id),
  products TEXT NOT NULL, -- Produtos recomendados (JSON ou texto)
  notes TEXT, -- Notas do admin
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================
-- 2. CRIAR ÍNDICES (para melhor performance)
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_quiz_responses_user_id ON quiz_responses(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_responses_created_at ON quiz_responses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_recommendations_user_id ON product_recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_product_recommendations_admin_id ON product_recommendations(admin_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);

-- ============================================================
-- 3. CONFIGURAR ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_recommendations ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- POLÍTICAS PARA PROFILES
-- ============================================================

-- Usuários podem ler seu próprio perfil
CREATE POLICY "Users can read their own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Admins podem ler todos os perfis de usuários
CREATE POLICY "Admins can read all user profiles"
ON profiles FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Usuários podem atualizar seu próprio perfil
CREATE POLICY "Users can update their own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

-- Usuários podem inserir seu próprio perfil (durante signup)
CREATE POLICY "Users can insert their own profile"
ON profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- ============================================================
-- POLÍTICAS PARA QUIZ_RESPONSES
-- ============================================================

-- Usuários podem ler suas próprias respostas
CREATE POLICY "Users can read their own quiz responses"
ON quiz_responses FOR SELECT
USING (auth.uid() = user_id);

-- Admins podem ler todas as respostas
CREATE POLICY "Admins can read all quiz responses"
ON quiz_responses FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Usuários podem inserir suas próprias respostas
CREATE POLICY "Users can insert their own quiz responses"
ON quiz_responses FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- POLÍTICAS PARA PRODUCT_RECOMMENDATIONS
-- ============================================================

-- Usuários podem ler recomendações que foram feitas para eles
CREATE POLICY "Users can read their own recommendations"
ON product_recommendations FOR SELECT
USING (auth.uid() = user_id);

-- Admins podem ler todas as recomendações
CREATE POLICY "Admins can read all recommendations"
ON product_recommendations FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Admins podem criar recomendações
CREATE POLICY "Admins can create recommendations"
ON product_recommendations FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Admins podem atualizar recomendações
CREATE POLICY "Admins can update recommendations"
ON product_recommendations FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
);

-- ============================================================
-- 4. FUNÇÕES AUXILIARES (Opcional, para mais funcionalidades)
-- ============================================================

-- Função para obter todas as respostas de quiz (com info do usuário)
CREATE OR REPLACE FUNCTION get_all_quiz_responses()
RETURNS TABLE (
  response_id UUID,
  user_id UUID,
  user_name VARCHAR,
  user_email VARCHAR,
  answers JSONB,
  skin_analysis JSONB,
  created_at TIMESTAMP
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    qr.id,
    qr.user_id,
    p.name,
    p.email,
    qr.answers,
    qr.skin_analysis,
    qr.created_at
  FROM quiz_responses qr
  JOIN profiles p ON qr.user_id = p.id
  ORDER BY qr.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter dados agregados de um usuário
CREATE OR REPLACE FUNCTION get_user_dashboard(user_uuid UUID)
RETURNS TABLE (
  user_name VARCHAR,
  user_email VARCHAR,
  user_role VARCHAR,
  total_quiz_responses INT,
  total_recommendations INT,
  last_quiz_date TIMESTAMP,
  last_recommendation_date TIMESTAMP
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.name,
    p.email,
    p.role,
    COUNT(DISTINCT qr.id)::INT,
    COUNT(DISTINCT pr.id)::INT,
    MAX(qr.created_at),
    MAX(pr.created_at)
  FROM profiles p
  LEFT JOIN quiz_responses qr ON p.id = qr.user_id
  LEFT JOIN product_recommendations pr ON p.id = pr.user_id
  WHERE p.id = user_uuid
  GROUP BY p.id, p.name, p.email, p.role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- 5. INSERIR USUÁRIO ADMIN INICIAL (OPCIONAL)
-- ============================================================

-- Após criar um usuário manualmente no Supabase Auth:
-- UPDATE profiles SET role = 'admin' WHERE email = 'seu-email@example.com';

-- ============================================================
-- TESTES (execute estes queries para testar)
-- ============================================================

-- Ver todos os usuários
-- SELECT * FROM profiles;

-- Ver todas as respostas de quiz
-- SELECT * FROM quiz_responses;

-- Ver todas as recomendações
-- SELECT * FROM product_recommendations;

-- Ver estatísticas por usuário
-- SELECT * FROM get_user_dashboard('{user-uuid}');

-- ============================================================
-- FIM DO SETUP
-- ============================================================
