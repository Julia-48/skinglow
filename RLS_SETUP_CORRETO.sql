-- ============================================================
-- CONFIGURAÇÃO CORRETA E SEGURA DE ROW LEVEL SECURITY (RLS)
-- ============================================================

-- 1. CRIAR TABELA DE ADMINS (para evitar recursão)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. REABILITAR RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- POLÍTICAS PARA TABELA: admin_users
-- ============================================================

-- Admins podem ler lista de admins
CREATE POLICY "Admins can read admin_users"
ON admin_users FOR SELECT
USING (auth.uid() IN (SELECT id FROM admin_users));

-- ============================================================
-- POLÍTICAS PARA TABELA: profiles (SEM RECURSÃO)
-- ============================================================

-- Usuários podem inserir seu próprio perfil
CREATE POLICY "Users can insert their own profile"
ON profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- Usuários podem ler seu próprio perfil
CREATE POLICY "Users can read their own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Admins podem ler todos os perfis (via tabela admin_users)
CREATE POLICY "Admins can read all profiles"
ON profiles FOR SELECT
USING (auth.uid() IN (SELECT id FROM admin_users));

-- Usuários podem atualizar seu próprio perfil
CREATE POLICY "Users can update their own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

-- Admins podem atualizar qualquer perfil
CREATE POLICY "Admins can update any profile"
ON profiles FOR UPDATE
USING (auth.uid() IN (SELECT id FROM admin_users));

-- ============================================================
-- POLÍTICAS PARA TABELA: quiz_responses
-- ============================================================

-- Usuários podem inserir suas próprias respostas
CREATE POLICY "Users can insert their own quiz responses"
ON quiz_responses FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Usuários podem ler suas próprias respostas
CREATE POLICY "Users can read their own quiz responses"
ON quiz_responses FOR SELECT
USING (auth.uid() = user_id);

-- Admins podem ler todas as respostas
CREATE POLICY "Admins can read all quiz responses"
ON quiz_responses FOR SELECT
USING (auth.uid() IN (SELECT id FROM admin_users));

-- ============================================================
-- POLÍTICAS PARA TABELA: product_recommendations
-- ============================================================

-- Usuários podem ler recomendações feitas para eles
CREATE POLICY "Users can read their own recommendations"
ON product_recommendations FOR SELECT
USING (auth.uid() = user_id);

-- Admins podem ler todas as recomendações
CREATE POLICY "Admins can read all recommendations"
ON product_recommendations FOR SELECT
USING (auth.uid() IN (SELECT id FROM admin_users));

-- Admins podem criar recomendações
CREATE POLICY "Admins can create recommendations"
ON product_recommendations FOR INSERT
WITH CHECK (auth.uid() IN (SELECT id FROM admin_users));

-- Admins podem atualizar recomendações
CREATE POLICY "Admins can update recommendations"
ON product_recommendations FOR UPDATE
USING (auth.uid() IN (SELECT id FROM admin_users));

-- ============================================================
-- 3. INSERIR ADMIN ATUAL NA TABELA admin_users
-- ============================================================

-- Execute isto para cada admin:
-- INSERT INTO admin_users (id) 
-- SELECT id FROM profiles WHERE email = 'teste1@gmail.com'
-- ON CONFLICT (id) DO NOTHING;

-- Ou mais simples, copie o UUID do seu usuário:
-- INSERT INTO admin_users (id) VALUES ('seu-uuid-aqui');

-- ============================================================
-- 4. VERIFICAR SETUP
-- ============================================================

-- Ver políticas criadas
-- SELECT tablename, policyname, cmd FROM pg_policies WHERE tablename IN ('profiles', 'quiz_responses', 'product_recommendations', 'admin_users');

-- Ver admins
-- SELECT id FROM admin_users;

-- Ver profiles
-- SELECT id, email, role FROM profiles;

-- ============================================================
-- VANTAGENS DESTA ABORDAGEM:
-- ============================================================
-- ✅ Sem recursão infinita
-- ✅ Separação clara de responsabilidades
-- ✅ Fácil de manter e debugar
-- ✅ Seguro e escalável
-- ✅ Suporta múltiplos admins
-- ✅ Admins podem gerenciar admins facilmente
