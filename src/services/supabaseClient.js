import { createClient } from '@supabase/supabase-js';

// Variáveis de ambiente
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Flag para saber se Supabase está configurado
const isSupabaseConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// Validar se as variáveis estão configuradas
if (!isSupabaseConfigured) {
  console.warn('⚠️ Supabase não configurado. Use modo demo ou configure .env.local');
}

// Criar cliente Supabase (mesmo sem config, para evitar erros)
export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export const isSupabaseAvailable = () => isSupabaseConfigured && supabase !== null;

// Funções auxiliares

/**
 * Registrar novo usuário
 */
export const registerUser = async (email, password, name) => {
  if (!isSupabaseAvailable()) {
    return { error: 'Supabase não configurado' };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role: 'user',
        },
      },
    });

    if (error) {
      return { error: error.message };
    }

    // Criar perfil do usuário
    if (data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([
          {
            id: data.user.id,
            email,
            name,
            role: 'user',
            created_at: new Date(),
          },
        ]);

      if (profileError) {
        return { error: profileError.message };
      }
    }

    return { data, error: null };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Fazer login
 */
export const loginUser = async (email, password) => {
  if (!isSupabaseAvailable()) {
    return { error: 'Supabase não configurado' };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Fazer logout
 */
export const logoutUser = async () => {
  if (!isSupabaseAvailable()) {
    return { error: null };
  }

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Obter usuário atual
 */
export const getCurrentUser = async () => {
  if (!isSupabaseAvailable()) {
    return { user: null, error: null };
  }

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error("❌ Erro ao obter usuário auth:", error);
      return { user: null, error: error.message };
    }

    // Buscar perfil completo
    if (user) {
      console.log("🔍 Buscando perfil para user ID:", user.id);
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) {
        console.error("❌ Erro ao buscar perfil:", profileError);
        return { user: { ...user, profile: null }, error: profileError.message };
      }

      console.log("✅ Perfil encontrado:", profile);
      return { user: { ...user, profile }, error: null };
    }

    return { user: null, error: null };
  } catch (error) {
    console.error("❌ Erro em getCurrentUser:", error);
    return { user: null, error: error.message };
  }
};

/**
 * Resetar senha
 */
export const resetPassword = async (email) => {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Salvar respostas do quiz
 */
export const saveQuizResponses = async (userId, answers, skinAnalysis) => {
  try {
    const { data, error } = await supabase
      .from('quiz_responses')
      .insert([
        {
          user_id: userId,
          answers,
          skin_analysis: skinAnalysis,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
      .select();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

/**
 * Obter respostas do quiz do usuário
 */
export const getUserQuizResponses = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('quiz_responses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

/**
 * Criar recomendação de produto para usuário
 */
export const createProductRecommendation = async (userId, products, notes = '') => {
  try {
    const { data, error } = await supabase
      .from('product_recommendations')
      .insert([
        {
          user_id: userId,
          products,
          notes,
          created_at: new Date(),
          admin_id: (await supabase.auth.getUser()).data.user?.id,
        },
      ])
      .select();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

/**
 * Obter recomendações do usuário
 */
export const getUserRecommendations = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('product_recommendations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

/**
 * Obter todos os usuários (admin)
 */
export const getAllUsers = async () => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'user')
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};

/**
 * Obter dados completos do usuário com quiz e recomendações
 */
export const getUserFullData = async (userId) => {
  try {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    const { data: quizResponses } = await supabase
      .from('quiz_responses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    const { data: recommendations } = await supabase
      .from('product_recommendations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    return {
      profile,
      quizResponses,
      recommendations,
      error: null,
    };
  } catch (error) {
    return {
      profile: null,
      quizResponses: null,
      recommendations: null,
      error: error.message,
    };
  }
};

/**
 * Verificar se usuário é admin
 */
export const isAdmin = async () => {
  try {
    const { user } = await getCurrentUser();

    if (!user) {
      return false;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    return profile?.role === 'admin';
  } catch (error) {
    return false;
  }
};
