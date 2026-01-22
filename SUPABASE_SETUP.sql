-- ================================================================
-- 📊 Script de Criação de Tabelas - SkinGlow com Supabase
-- ================================================================
-- Execute este script no SQL Editor do Supabase
-- Acesse: https://app.supabase.com → Your Project → SQL Editor → New Query

-- ================================================================
-- 1. TABELA: profiles (Perfis de Usuários)
-- ================================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Índices
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);

-- RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários podem ver seu próprio perfil"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Apenas admin pode ver todos os perfis"
  ON profiles FOR SELECT
  USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- ================================================================
-- 2. TABELA: quiz_responses (Respostas do Questionário)
-- ================================================================
CREATE TABLE IF NOT EXISTS quiz_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  skin_analysis JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Índices
CREATE INDEX idx_quiz_responses_user_id ON quiz_responses(user_id);
CREATE INDEX idx_quiz_responses_created_at ON quiz_responses(created_at);

-- RLS
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários podem ver suas respostas"
  ON quiz_responses FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Apenas admin pode ver todas as respostas"
  ON quiz_responses FOR SELECT
  USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "Usuários podem criar suas respostas"
  ON quiz_responses FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- ================================================================
-- 3. TABELA: product_recommendations (Recomendações de Produtos)
-- ================================================================
CREATE TABLE IF NOT EXISTS product_recommendations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  admin_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  products TEXT[] NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Índices
CREATE INDEX idx_product_recommendations_user_id ON product_recommendations(user_id);
CREATE INDEX idx_product_recommendations_admin_id ON product_recommendations(admin_id);
CREATE INDEX idx_product_recommendations_created_at ON product_recommendations(created_at);

-- RLS
ALTER TABLE product_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários podem ver suas recomendações"
  ON product_recommendations FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Apenas admin pode criar recomendações"
  ON product_recommendations FOR INSERT
  WITH CHECK (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "Apenas admin pode ver todas as recomendações"
  ON product_recommendations FOR SELECT
  USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- ================================================================
-- 4. FUNÇÃO: Atualizar updated_at automaticamente
-- ================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE
  ON profiles FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quiz_responses_updated_at BEFORE UPDATE
  ON quiz_responses FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_product_recommendations_updated_at BEFORE UPDATE
  ON product_recommendations FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ================================================================
-- 5. FUNÇÃO: Criar perfil automaticamente ao registrar
-- ================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ================================================================
-- 6. DADOS DE EXEMPLO (Opcional)
-- ================================================================
-- Descomentar para inserir dados de teste

-- INSERT INTO profiles (id, email, name, role)
-- VALUES (
--   '00000000-0000-0000-0000-000000000001',
--   'admin@skinglow.com',
--   'Admin SkinGlow',
--   'admin'
-- );

-- ================================================================
-- ✅ SETUP COMPLETO!
-- ================================================================
-- Próximas etapas:
-- 1. Execute este script no SQL Editor do Supabase
-- 2. Configure as variáveis de ambiente (.env.local):
--    VITE_SUPABASE_URL=https://seu-projeto.supabase.co
--    VITE_SUPABASE_ANON_KEY=sua-chave-anonima
-- 3. Para fazer usuário admin manualmente (se necessário):
--    UPDATE profiles SET role = 'admin' WHERE email = 'seu-email@exemplo.com';
