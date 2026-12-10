import { Code2, PenTool, Bug, Server } from 'lucide-react'

export const servicos = [
  {
    slug: 'web',
    icone: Code2,
    titulo: 'Desenvolvimento de sistemas e soluções web',
    resumo: 'Sites, landing pages e sistemas personalizados para o seu negócio.',
    descricao: 'Da página que apresenta a empresa ao sistema que organiza o dia a dia, com a interface e a lógica da aplicação feitas pela mesma pessoa.',
    itens: ['Sites', 'Landing pages', 'Sistemas personalizados'],
  },
  {
    slug: 'design',
    icone: PenTool,
    titulo: 'Design gráfico e UI/UX',
    resumo: 'Criação de elementos visuais para marcas e projetos digitais.',
    descricao: 'Interfaces claras e identidade visual consistente, pensadas para quem vai usar o produto.',
    itens: ['Identidade visual', 'Interfaces', 'Projetos digitais'],
  },
  {
    slug: 'qa',
    icone: Bug,
    titulo: 'Teste e qualidade de software (QA)',
    resumo: 'Testes funcionais, identificação de falhas e validação dos sistemas.',
    descricao: 'Verificação do funcionamento para encontrar falhas antes que o usuário encontre.',
    itens: ['Testes funcionais', 'Identificação de falhas', 'Validação'],
  },
  {
    slug: 'hospedagem',
    icone: Server,
    titulo: 'Hospedagem e implantação',
    resumo: 'Publicação de sites, domínios, implantação e manutenção de ambientes.',
    descricao: 'O projeto sai do computador e vai ao ar, com domínio configurado e acompanhamento depois da entrega.',
    itens: ['Publicação', 'Domínios', 'Implantação', 'Manutenção'],
  },
]
