# Ordenação de Cartas (Bubble Sort Humano)

**OVA 04 — Algoritmos e Lógica de Programação**  
Cursos de Informática — Instituto Federal do Paraná (IFPR)

[![Publicado na Vercel](https://img.shields.io/badge/Vercel-vers%C3%A3o%20publicada-000000?logo=vercel)](https://ova-04-ordenacao-cartas.vercel.app)
[![Licença MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo CC BY-NC-SA 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC--SA%204.0-green)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br)

## Resumo

Jogo com seis cartas embaralhadas em que o estudante só pode trocar pares adjacentes, seguindo a regra do Bubble Sort, com contador de comparações e trocas e feedback sobre o passo do algoritmo.

O objeto é uma micro-aplicação web 100% client-side: toda a lógica roda no navegador, sem
backend, banco de dados ou APIs pagas. Basta abrir a URL publicada para usar em laboratório
ou no celular.

- **Versão publicada:** https://ova-04-ordenacao-cartas.vercel.app
- **Repositório:** https://github.com/douglasou-prof/ova-04-ordenacao-cartas
- **Público-alvo:** Estudantes dos cursos de informática
- **Dificuldade sugerida:** Intermediária
- **Tempo estimado de atividade:** 15 a 25 minutos

## Objetivos de aprendizagem

- Compreender o funcionamento do algoritmo de ordenação por bolha.
- Relacionar comparações e trocas com o custo do algoritmo.
- Reconhecer o conceito de ordenação estável e de passagens.
- Comparar a estratégia manual com a execução automatizada.

## Disciplina e conteúdos abordados

- **Disciplina principal:** Algoritmos e Lógica de Programação
- **Disciplinas vinculadas:** Algoritmos e Lógica de Programação · Estrutura de Dados
- **Conteúdos:** Algoritmos de ordenação, comparação, troca, complexidade introdutória.

## Como usar em sala de aula

### Para o professor

Inicie com cartas físicas e depois use o simulador para registrar comparações e trocas. Peça que a turma compare o número de trocas entre duas ordens iniciais diferentes.

Sugestão de mediação: apresente o problema sem revelar a solução, registre no quadro as
estratégias propostas pela turma e use o feedback da ferramenta como evidência da
aprendizagem. A interface é responsiva e funciona em computadores do laboratório e em
smartphones, sem instalação.

### Para o aluno

Clique em duas cartas vizinhas para trocá-las. Observe o contador de comparações e o destaque da passagem atual até deixar a sequência em ordem crescente.

O botão **Reiniciar desafio** permite recomeçar a qualquer momento, sem perder o acesso à
ferramenta. O link **Sobre o OVA**, no cabeçalho, apresenta os créditos, os objetivos e a
licença.

## Tecnologias utilizadas

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (ícones)
- 100% client-side: nenhum dado é enviado a servidores

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicação

O projeto é publicado na Vercel e vinculado a este repositório: cada `push` na branch
`main` gera um novo deploy automático.

## Acessibilidade e responsividade

- Textos alternativos e rótulos ARIA nos controles interativos.
- Navegação por teclado nos elementos acionáveis.
- Contraste adequado e respeito à preferência `prefers-reduced-motion`.
- Layout adaptável de 320 px a monitores de laboratório.

## Créditos e autoria

- **Autor:** Douglas Barbosa Sousa — Docente EBTT, Instituto Federal do Paraná (IFPR) — Campus Assis Chateaubriand
- **Ano de publicação:** 2026
- **Categoria:** Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)
- **Contexto:** Produção didático-tecnológica individual

## Licença

- **Conteúdo didático:** Creative Commons CC BY-NC-SA 4.0
- **Código-fonte:** MIT (ver arquivo [LICENSE](LICENSE))

Uso educacional livre, com atribuição ao autor e à instituição. É vedado o uso comercial
do conteúdo sem autorização.

> Publicação automática verificada em 08/12/2026 (push na branch main → deploy de produção na Vercel).
