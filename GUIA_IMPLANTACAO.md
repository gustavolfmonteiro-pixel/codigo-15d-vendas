# Guia Completo de Implantação: O Código 15D

## Visão Geral

Seu site de vendas **O Código 15D** foi criado como um projeto React estático de alta performance, otimizado para conversão e pronto para ser implantado em qualquer serviço de hospedagem.

---

## O Que Você Tem

O projeto está estruturado da seguinte forma:

```
codigo-15d-vendas/
├── client/                  # Código-fonte do frontend (React)
│   ├── src/
│   │   ├── pages/Home.tsx   # Página de vendas principal
│   │   ├── index.css        # Estilos globais (Tailwind + cores customizadas)
│   │   ├── App.tsx          # Configuração da aplicação
│   │   └── main.tsx         # Ponto de entrada
│   ├── public/              # Ativos estáticos (imagens, ícones, etc.)
│   └── index.html           # Template HTML
├── dist/                    # Código compilado para produção (gerado após build)
│   ├── public/              # Arquivos estáticos otimizados
│   │   ├── index.html       # HTML principal
│   │   └── assets/          # CSS e JavaScript minificados
│   └── index.js             # Servidor Node.js (opcional)
├── package.json             # Dependências do projeto
└── GUIA_IMPLANTACAO.md      # Este arquivo
```

---

## Opção 1: Implantação Estática (Recomendada para Máxima Performance)

Esta é a opção mais rápida e econômica. O site é hospedado como arquivos estáticos puros, sem necessidade de servidor Node.js.

### Plataformas Recomendadas:

#### **A. Netlify (Mais Fácil)**

1.  **Criar Conta:**
    - Acesse [https://www.netlify.com](https://www.netlify.com)
    - Clique em "Sign Up" e crie uma conta (pode usar GitHub, GitLab ou email)

2.  **Conectar Repositório Git:**
    - Faça upload do projeto para GitHub, GitLab ou Bitbucket
    - No Netlify, clique em "New site from Git"
    - Selecione seu repositório

3.  **Configurar Build:**
    - **Build command:** `pnpm build`
    - **Publish directory:** `dist/public`
    - Clique em "Deploy site"

4.  **Domínio Customizado:**
    - Após o deploy, vá para "Site settings" → "Domain management"
    - Clique em "Add custom domain"
    - Siga as instruções para apontar seu domínio

#### **B. Vercel (Alternativa Excelente)**

1.  **Criar Conta:**
    - Acesse [https://vercel.com](https://vercel.com)
    - Clique em "Sign Up"

2.  **Importar Projeto:**
    - Clique em "New Project"
    - Selecione seu repositório Git

3.  **Configurar:**
    - **Framework Preset:** Selecione "Other"
    - **Build Command:** `pnpm build`
    - **Output Directory:** `dist/public`
    - Clique em "Deploy"

4.  **Domínio:**
    - Vá para "Settings" → "Domains"
    - Adicione seu domínio customizado

#### **C. GitHub Pages (Gratuito, Mas Limitado)**

1.  **Fazer Upload para GitHub:**
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/seu-usuario/codigo-15d-vendas.git
    git push -u origin main
    ```

2.  **Ativar GitHub Pages:**
    - Vá para "Settings" → "Pages"
    - Em "Source", selecione "Deploy from a branch"
    - Selecione a branch `main` e pasta `dist/public`
    - Clique em "Save"

3.  **Acessar:**
    - Seu site estará disponível em `https://seu-usuario.github.io/codigo-15d-vendas`

---

## Opção 2: Implantação com Servidor Node.js

Se você precisar de funcionalidades backend no futuro, use esta opção.

### Plataformas Recomendadas:

#### **A. Railway (Recomendado)**

1.  **Criar Conta:**
    - Acesse [https://railway.app](https://railway.app)
    - Clique em "Start Project"

2.  **Conectar GitHub:**
    - Selecione "Deploy from GitHub"
    - Autorize o Railway a acessar seus repositórios
    - Selecione `codigo-15d-vendas`

3.  **Configurar Variáveis de Ambiente:**
    - Vá para "Variables"
    - Adicione: `NODE_ENV=production`

4.  **Deploy Automático:**
    - Railway detectará automaticamente que é um projeto Node.js
    - Executará `pnpm build` e iniciará o servidor
    - Seu site estará disponível em um domínio `.railway.app`

#### **B. Render**

1.  **Criar Conta:**
    - Acesse [https://render.com](https://render.com)

2.  **Novo Serviço:**
    - Clique em "New +" → "Web Service"
    - Conecte seu repositório GitHub

3.  **Configurar:**
    - **Build Command:** `pnpm build`
    - **Start Command:** `node dist/index.js`
    - **Environment:** `Node`

4.  **Deploy:**
    - Clique em "Create Web Service"

#### **C. Heroku (Alternativa)**

1.  **Instalar Heroku CLI:**
    ```bash
    curl https://cli-assets.heroku.com/install.sh | sh
    ```

2.  **Login e Deploy:**
    ```bash
    heroku login
    heroku create seu-app-name
    git push heroku main
    ```

---

## Opção 3: Implantação Manual em Servidor VPS

Se você já possui um servidor (AWS, DigitalOcean, Linode, etc.):

### Passos:

1.  **Conectar ao Servidor:**
    ```bash
    ssh seu-usuario@seu-servidor.com
    ```

2.  **Instalar Node.js e pnpm:**
    ```bash
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
    npm install -g pnpm
    ```

3.  **Clonar Projeto:**
    ```bash
    git clone https://github.com/seu-usuario/codigo-15d-vendas.git
    cd codigo-15d-vendas
    pnpm install
    ```

4.  **Build:**
    ```bash
    pnpm build
    ```

5.  **Iniciar Servidor (Opção A: Node.js direto):**
    ```bash
    NODE_ENV=production node dist/index.js
    ```

6.  **Iniciar Servidor (Opção B: PM2 para produção):**
    ```bash
    npm install -g pm2
    pm2 start dist/index.js --name "codigo-15d"
    pm2 startup
    pm2 save
    ```

7.  **Configurar Nginx como Reverse Proxy:**
    ```bash
    sudo apt-get install -y nginx
    ```

    Criar arquivo `/etc/nginx/sites-available/codigo-15d`:
    ```nginx
    server {
        listen 80;
        server_name seu-dominio.com;

        location / {
            proxy_pass http://localhost:3000;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

    Ativar:
    ```bash
    sudo ln -s /etc/nginx/sites-available/codigo-15d /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl restart nginx
    ```

8.  **SSL com Let's Encrypt:**
    ```bash
    sudo apt-get install -y certbot python3-certbot-nginx
    sudo certbot --nginx -d seu-dominio.com
    ```

---

## Configurar Domínio Customizado

Independentemente da plataforma escolhida, você precisará apontar seu domínio para o site.

### Passos Gerais:

1.  **Comprar Domínio:**
    - Registradores: Namecheap, GoDaddy, Google Domains, Registro.br (Brasil)

2.  **Apontar Domínio:**
    - Acesse o painel de controle do seu registrador
    - Encontre "DNS Records" ou "Nameservers"
    - Siga as instruções da sua plataforma de hospedagem (Netlify, Vercel, etc.)

3.  **Aguardar Propagação:**
    - Pode levar de 15 minutos a 48 horas
    - Verifique em [https://www.whatsmydns.net](https://www.whatsmydns.net)

---

## Monitorar e Manter

### Verificar Status:

- **Netlify:** Dashboard → "Deploys"
- **Vercel:** Dashboard → "Deployments"
- **Railway:** Dashboard → "Deployments"

### Atualizar Site:

1.  **Fazer Mudanças Localmente:**
    ```bash
    # Editar arquivos em client/src/
    ```

2.  **Commit e Push:**
    ```bash
    git add .
    git commit -m "Atualizar página de vendas"
    git push origin main
    ```

3.  **Deploy Automático:**
    - A plataforma detectará a mudança e fará o deploy automaticamente

---

## Próximos Passos

### 1. **Integrar Pagamentos:**
   - Use Stripe, PayPal ou PagSeguro para processar pagamentos
   - Será necessário upgrade para `web-db-user` se quiser backend

### 2. **Adicionar Analytics:**
   - Google Analytics para rastrear visitantes
   - Hotjar para entender comportamento dos usuários

### 3. **Email Marketing:**
   - Integre Mailchimp, RD Station ou Brevo para capturar emails
   - Crie sequência de emails de vendas

### 4. **Otimizar para SEO:**
   - Adicione meta tags
   - Crie conteúdo otimizado para buscadores

---

## Troubleshooting

### Problema: "Build Failed"

**Solução:**
```bash
# Limpar cache e reinstalar dependências
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Problema: "Site não carrega"

**Solução:**
- Verifique se o domínio está apontando corretamente
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Aguarde propagação de DNS (até 48 horas)

### Problema: "Imagens não aparecem"

**Solução:**
- Certifique-se de que as imagens estão em `client/public/`
- Referencie com caminho absoluto: `/imagem.jpg`

---

## Suporte e Recursos

- **Documentação Netlify:** [https://docs.netlify.com](https://docs.netlify.com)
- **Documentação Vercel:** [https://vercel.com/docs](https://vercel.com/docs)
- **Documentação Railway:** [https://docs.railway.app](https://docs.railway.app)
- **Tailwind CSS:** [https://tailwindcss.com/docs](https://tailwindcss.com/docs)
- **React:** [https://react.dev](https://react.dev)

---

## Resumo Rápido

| Plataforma | Custo | Facilidade | Performance | Recomendação |
| :--- | :--- | :--- | :--- | :--- |
| **Netlify** | Gratuito/Pago | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Melhor para iniciantes |
| **Vercel** | Gratuito/Pago | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Excelente alternativa |
| **GitHub Pages** | Gratuito | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Bom para começar |
| **Railway** | Pago | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Melhor com backend |
| **VPS Manual** | Pago | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ✅ Máximo controle |

**Recomendação:** Comece com **Netlify** ou **Vercel** para máxima facilidade e performance.
