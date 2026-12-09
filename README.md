# Portfólio Breno Almeida (Btech)

React + Vite + Tailwind CSS.

## Rodar no computador
Precisa do Node.js 22 ou mais novo.

    npm install
    npm run dev

## Gerar a versão final
    npm run build      # cria a pasta dist/

## Publicar na Netlify
- Via GitHub: o netlify.toml já define o comando e a pasta publicada.
- Via arrastar e soltar: envie a pasta dist/ (não o projeto inteiro).

## Onde editar
- Textos e links: src/data/ (o texto de apresentação fica em src/components/Hero.jsx)
- Seções: src/components/
- Cores e fontes: src/index.css
- Logo: src/assets/
