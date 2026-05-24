#!/bin/bash

# Script para inicializar o projeto React Auth App

echo "🚀 Iniciando instalação do React Auth App..."

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale Node.js 18+."
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependências instaladas com sucesso!"
else
    echo "❌ Erro ao instalar dependências."
    exit 1
fi

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    cat > .env << EOF
VITE_API_URL=https://jsonplaceholder.typicode.com
EOF
    echo "✅ Arquivo .env criado"
fi

echo ""
echo "🎉 Setup completo!"
echo ""
echo "Próximos passos:"
echo "1. Execute: npm run dev"
echo "2. Abra http://localhost:5173 no seu navegador"
echo "3. Faça login com qualquer email"
echo ""
echo "Para mais informações, leia docs/README.md"
