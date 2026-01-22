# 🚀 Guia de Deploy - SkinGlow

## Opções de Deploy

### 1. **Vercel** (Recomendado - Mais Fácil)

Vercel é otimizado para Vite + React.

```bash
# 1. Instale o CLI do Vercel
npm install -g vercel

# 2. Faça login
vercel login

# 3. Deploy
vercel
```

### 2. **Netlify**

```bash
# 1. Instale o CLI do Netlify
npm install -g netlify-cli

# 2. Faça login
netlify login

# 3. Deploy
netlify deploy --prod --dir=dist
```

### 3. **GitHub Pages**

```bash
# 1. Adicione ao package.json
"homepage": "https://seu-usuario.github.io/skinglow"

# 2. Instale gh-pages
npm install --save-dev gh-pages

# 3. Adicione scripts no package.json
"deploy": "npm run build && gh-pages -d dist"

# 4. Execute
npm run deploy
```

### 4. **AWS Amplify**

```bash
# 1. Instale AWS Amplify CLI
npm install -g @aws-amplify/cli

# 2. Configure
amplify configure

# 3. Inicialize o projeto
amplify init

# 4. Deploy
amplify publish
```

### 5. **Docker** (Para VPS/Cloud)

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Instale um simples servidor HTTP
RUN npm install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### docker-compose.yml
```yaml
version: '3.8'

services:
  skinglow:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

### 6. **Server Tradicional (Node.js)**

```bash
# 1. Build
npm run build

# 2. Instale express para servir arquivos estáticos
npm install express

# 3. Crie um arquivo server.js
```

#### server.js
```javascript
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos
app.use(express.static(join(__dirname, 'dist')));

// Redirect all routes to index.html para React Router funcionar
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`SkinGlow rodando em http://localhost:${PORT}`);
});
```

```bash
# 4. Execute
node server.js
```

---

## Checklist Pré-Deploy

- [ ] Todos os links funcionam corretamente
- [ ] Imagens carregam sem problemas
- [ ] Responsividade testada em mobile
- [ ] Testes passando (se houver)
- [ ] Build sem erros: `npm run build`
- [ ] Variáveis de ambiente configuradas
- [ ] Cache cleared no navegador
- [ ] SEO basics (meta tags, título, descrição)
- [ ] Performance verificada (Lighthouse)

---

## Otimizações Pós-Deploy

### 1. **Lighthouse Score**
```bash
# Instale o Lighthouse CLI
npm install -g lighthouse

# Teste
lighthouse http://seu-dominio.com --view
```

### 2. **Configurar HTTPS**
Todos os provedores modernos oferecem SSL gratuito.

### 3. **Variáveis de Ambiente**
```env
# .env.production
VITE_API_URL=https://api.seu-dominio.com
VITE_ANALYTICS_ID=seu-id
```

### 4. **Cache Control**
Configure headers para cache estático:
```
Cache-Control: public, max-age=31536000
```

---

## Monitoramento

### Sentry (Error Tracking)

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://your-sentry-dsn@sentry.io/project-id",
  environment: process.env.NODE_ENV,
});

export default Sentry.withProfiler(App);
```

### Google Analytics

Instale e configure:
```bash
npm install @react-ga/core @react-ga/event-handler
```

---

## CI/CD com GitHub Actions

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy SkinGlow

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install Dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Troubleshooting

### Build falha
```bash
# Limpe node_modules e reinstale
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Rotas não funcionam
- Certifique-se de que o servidor está servindo `index.html` para todas as rotas
- Vite já configura isso por padrão

### Assets não carregam
- Verifique `vite.config.js` configuração de base
- Assets devem estar em `public/`

### Performance lenta
- Use `npm run build` e verifique tamanho dos arquivos
- Considere lazy loading para componentes pesados
- Comprima imagens

---

## Comandos Úteis

```bash
# Análise de tamanho do bundle
npm run build -- --analyze

# Preview local do build
npm run preview

# Testar HTTPS localmente
npm run preview -- --https
```

---

## Domínio Customizado

### Vercel
1. Vá para Project Settings → Domains
2. Adicione seu domínio
3. Aponte os nameservers

### Netlify
1. Domain Settings → Custom Domain
2. Siga as instruções

---

## Renovação de Certificado SSL

A maioria dos serviços renova automaticamente. Se manual:
```bash
# Certbot (Let's Encrypt)
sudo certbot renew
```

---

## Backup

```bash
# Backup do repositório
git clone --mirror <seu-repo.git> backup.git

# Backup do build
tar -czf skinglow-backup-$(date +%Y%m%d).tar.gz dist/
```

---

## Conclusão

Recomendação: Use **Vercel** para máxima simplicidade e melhor performance!

Para mais informações: [Vercel Docs](https://vercel.com/docs)

---

**Happy Deploying! 🚀✨**
