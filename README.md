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
- Textos, serviços, projetos e links: src/data/
- Páginas: src/pages/ (Início, Serviços, Portfólio, Sobre, Contato)
- Peças reutilizáveis: src/components/
- Prints dos projetos: coloque em public/projetos/ e informe em src/data/projetos.js
- Cores e fontes: src/index.css
- Logo: src/assets/
