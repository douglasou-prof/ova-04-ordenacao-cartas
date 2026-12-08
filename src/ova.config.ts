export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 4,
  slug: "ova-04-ordenacao-cartas",
  titulo: "Ordenação de Cartas (Bubble Sort Humano)",
  tituloCurto: "Ordenação de Cartas",
  subtitulo: "Troque cartas vizinhas e descubra como o Bubble Sort funciona por dentro.",
  disciplina: "Algoritmos e Lógica de Programação",
  disciplinasVinculadas: ["Algoritmos e Lógica de Programação", "Estrutura de Dados"],
  descricao:
    "Jogo com seis cartas embaralhadas em que o estudante só pode trocar pares adjacentes, seguindo a regra do Bubble Sort, com contador de comparações e trocas e feedback sobre o passo do algoritmo.",
  objetivos: [
    "Compreender o funcionamento do algoritmo de ordenação por bolha.",
    "Relacionar comparações e trocas com o custo do algoritmo.",
    "Reconhecer o conceito de ordenação estável e de passagens.",
    "Comparar a estratégia manual com a execução automatizada.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-04-ordenacao-cartas",
}
