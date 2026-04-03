# Publicar Gratis

## Opcao recomendada

Use Cloudflare Pages se quiser um deploy simples, rapido e profissional.

1. Crie uma conta gratuita na Cloudflare.
2. Entre em Pages.
3. Escolha criar um novo projeto.
4. Envie esta pasta ou conecte um repositorio GitHub.
5. Como este projeto e estatico, deixe sem comando de build.
6. Defina o diretorio de saida como `/`.
7. Publique.

## Opcao mais simples sem Git

Use Netlify Drop.

1. Abra o painel de deploy da Netlify.
2. Arraste a pasta do projeto ou um `.zip` dela.
3. Aguarde o upload.
4. O site entra no ar com um dominio gratuito da Netlify.

## Opcao via GitHub

Use GitHub Pages se voce quiser hospedar direto do repositorio.

1. Crie um repositorio no GitHub.
2. Envie estes arquivos para a branch principal.
3. Em `Settings > Pages`, selecione deploy pela branch principal.
4. Escolha a pasta raiz.
5. Salve e aguarde a publicacao.

## Arquivos ja preparados

- `index.html`
- `404.html`
- `.nojekyll`
- `manifest.json`
- `service-worker.js`
- `favicon.svg`

## Personalizacao

O cliente pode ajustar nome, subtitulo, titulo principal, descricao e cor destaque direto na area de configuracao do app. Essas escolhas ficam salvas no navegador.

## Observacao

O service worker funciona melhor quando o site estiver em `http://localhost` ou `https`.
