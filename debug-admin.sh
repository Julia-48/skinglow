#!/bin/bash

echo "🔍 Debugando Admin Access..."
echo ""

# Função para testar
test_admin() {
  local email="$1"
  
  echo "📧 Testando email: $email"
  echo ""
  echo "Execute no Supabase SQL Editor:"
  echo "=========================================="
  echo ""
  echo "-- 1. Verifique se o usuário existe"
  echo "SELECT id, email, role FROM profiles WHERE email = '$email';"
  echo ""
  echo "-- 2. Se existir, torne-o admin"
  echo "UPDATE profiles SET role = 'admin' WHERE email = '$email';"
  echo ""
  echo "-- 3. Confirme que virou admin"
  echo "SELECT id, email, role FROM profiles WHERE email = '$email';"
  echo ""
  echo "=========================================="
}

# Se passou um email como argumento
if [ -z "$1" ]; then
  echo "❌ Erro: Você precisa fornecer um email"
  echo ""
  echo "Uso: ./debug-admin.sh seu-email@example.com"
  echo ""
  echo "Exemplo:"
  echo "  ./debug-admin.sh joao@gmail.com"
  exit 1
fi

test_admin "$1"

echo ""
echo "💡 Depois de executar o SQL:"
echo "   1. Faça logout (Sair)"
echo "   2. Faça login novamente"
echo "   3. O botão 'Painel Admin' deve aparecer no topo"
echo ""
