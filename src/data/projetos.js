// "imagem": coloque o print em public/projetos/ e informe o caminho, como '/projetos/pokedex.png'
// "demo": link do site no ar (opcional). "ocultar: true" esconde o projeto do site.
const web = ['HTML', 'CSS', 'JavaScript']

export const projetos = [
  {
    titulo: 'Pokédex Web Application',
    status: 'Concluído',
    descricao: 'Aplicação web que exibe informações de pokémons consumindo a PokéAPI, com busca dinâmica e listagem responsiva de personagens.',
    tags: [...web, 'API REST'],
    github: 'https://github.com/RafaRCosta0/firstprogram.git',
  },
  {
    titulo: 'AMR Doces Caseiros',
    status: 'Concluído',
    descricao: 'Site institucional para confeitaria artesanal com cardápio, galeria de produtos e formulário de contato. Design moderno e responsivo.',
    tags: web,
    github: 'https://github.com/RafaRCosta0/Demanda.git',
  },
  {
    titulo: 'Restaurante Vegano',
    status: 'Em desenvolvimento',
    descricao: 'Site para restaurante vegano com cardápio interativo, reservas online e design focado em UX e sustentabilidade.',
    tags: web,
    github: 'https://github.com/brenoalmida2020-prog',
    ocultar: true,
  },
]

export const projetosVisiveis = projetos.filter((p) => !p.ocultar)
