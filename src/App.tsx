import { useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeftRight,
  Check,
  CircleCheckBig,
  Code2,
  Gauge,
  Lightbulb,
  ListOrdered,
  MousePointerClick,
  Play,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'

type Carta = { id: number; valor: number }
type FeedbackMsg = { status: 'correct' | 'wrong' | 'info'; title: string; texto: ReactNode }
type Acao = 'comparacao' | 'troca' | 'sem-troca' | null

const N = 6
const MAX_COMPARACOES = (N * (N - 1)) / 2
const MAX_PASSAGENS = N - 1

const PSEUDOCODIGO = [
  'para passagem de 1 ate n-1 faca',
  '   para j de 0 ate n-1-passagem faca',
  '      se cartas[j] > cartas[j+1] entao',
  '         troca(cartas[j], cartas[j+1])',
  '      fimse',
  '   fimpara',
  'fimpara',
]

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

function estaOrdenado(valores: number[]): boolean {
  return valores.every((valor, i) => i === 0 || valores[i - 1] < valor)
}

function gerarCartas(): Carta[] {
  const valores = new Set<number>()
  while (valores.size < N) {
    valores.add(Math.floor(Math.random() * 99) + 1)
  }
  let ordenados = [...valores]
  do {
    ordenados = embaralhar(ordenados)
  } while (estaOrdenado(ordenados))
  return ordenados.map((valor, i) => ({ id: i, valor }))
}

/**
 * Quantas cartas à direita já estão na posição definitiva:
 * sufixo ordenado em ordem crescente e com valores maiores que todo o resto.
 */
function cartasNoLugar(cartas: Carta[]): number {
  let sufixo = 1
  for (let i = N - 1; i > 0; i--) {
    if (cartas[i - 1].valor < cartas[i].valor) sufixo += 1
    else break
  }
  while (sufixo < N) {
    const prefixo = cartas.slice(0, N - sufixo)
    const resto = cartas.slice(N - sufixo)
    const maiorPrefixo = Math.max(...prefixo.map((c) => c.valor))
    const menorResto = Math.min(...resto.map((c) => c.valor))
    if (menorResto > maiorPrefixo) break
    sufixo -= 1
  }
  return sufixo
}

/** Primeira inversão da esquerda para a direita: o próximo par que o Bubble Sort resolveria. */
function proximoPar(cartas: Carta[], limite: number): number {
  for (let j = 0; j < limite; j++) {
    if (cartas[j].valor > cartas[j + 1].valor) return j
  }
  return 0
}

export default function App() {
  const [cartas, setCartas] = useState<Carta[]>(gerarCartas)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [comparacoes, setComparacoes] = useState(0)
  const [trocas, setTrocas] = useState(0)
  const [semTroca, setSemTroca] = useState(0)
  const [passagens, setPassagens] = useState(0)
  const [ultimaAcao, setUltimaAcao] = useState<Acao>(null)
  const [dica, setDica] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<FeedbackMsg | null>(null)
  const [concluido, setConcluido] = useState(false)

  const noLugar = useMemo(() => cartasNoLugar(cartas), [cartas])
  const limite = N - 1 - noLugar
  const passagemAtual = Math.min(passagens + 1, MAX_PASSAGENS)
  const parDica = useMemo(() => proximoPar(cartas, Math.max(limite, 1)), [cartas, limite])

  const reiniciar = () => {
    setCartas(gerarCartas())
    setSelecionada(null)
    setComparacoes(0)
    setTrocas(0)
    setSemTroca(0)
    setPassagens(0)
    setUltimaAcao(null)
    setDica(null)
    setFeedback(null)
    setConcluido(false)
  }

  const clicarCarta = (indice: number) => {
    if (concluido) return
    setDica(null)

    if (indice > limite) {
      setSelecionada(null)
      setFeedback({
        status: 'info',
        title: `A carta ${cartas[indice].valor} já está no lugar`,
        texto:
          'Nas próximas passagens o Bubble Sort não mexe mais nas cartas da direita: cada passagem garante que a maior carta da parte ainda desordenada chegue ao fim dela. Compare apenas pares da parte cinza.',
      })
      return
    }

    if (selecionada === null) {
      setSelecionada(indice)
      setFeedback({
        status: 'info',
        title: `Carta ${cartas[indice].valor} selecionada`,
        texto: `Agora clique em uma carta vizinha (posição ${indice === 0 ? 2 : indice === N - 1 ? N - 1 : `${indice} ou ${indice + 2}`}) para comparar as duas.`,
      })
      return
    }

    if (selecionada === indice) {
      setSelecionada(null)
      setFeedback(null)
      return
    }

    const esquerda = Math.min(selecionada, indice)
    const direita = Math.max(selecionada, indice)

    if (direita - esquerda !== 1) {
      setSelecionada(null)
      setFeedback({
        status: 'wrong',
        title: 'Essas cartas não são vizinhas',
        texto: `As posições ${esquerda + 1} e ${direita + 1} têm outras cartas no meio. O Bubble Sort só compara pares lado a lado, porque a troca de vizinhas nunca perde nenhum valor: as duas apenas mudam de lugar. Clique primeiro em uma carta e depois na carta imediatamente ao lado.`,
      })
      return
    }

    const valorEsquerda = cartas[esquerda].valor
    const valorDireita = cartas[direita].valor
    const troca = valorEsquerda > valorDireita
    let proximas = cartas

    if (troca) {
      proximas = [...cartas]
      proximas[esquerda] = cartas[direita]
      proximas[direita] = cartas[esquerda]
      setCartas(proximas)
      setTrocas((valor) => valor + 1)
      setUltimaAcao('troca')
    } else {
      setSemTroca((valor) => valor + 1)
      setUltimaAcao('sem-troca')
    }

    setComparacoes((valor) => valor + 1)
    setSelecionada(null)

    const novoNoLugar = cartasNoLugar(proximas)
    const ganhouPosicao = novoNoLugar > noLugar
    if (ganhouPosicao) setPassagens((valor) => valor + 1)

    const finalizou = novoNoLugar === N

    const complemento = ganhouPosicao && !finalizou
      ? ` Passagem concluída: ${novoNoLugar} carta${novoNoLugar > 1 ? 's' : ''} já está${novoNoLugar > 1 ? 'ão' : ''} na posição definitiva.`
      : ''

    if (finalizou) {
      setConcluido(true)
      setFeedback({
        status: 'correct',
        title: 'Cartas ordenadas!',
        texto: 'A última comparação fechou a ordenação. Veja as estatísticas e compare com o custo máximo do Bubble Sort.',
      })
      return
    }

    setFeedback(
      troca
        ? {
            status: 'correct',
            title: `Troca feita: ${valorEsquerda} > ${valorDireita}`,
            texto: `A carta da esquerda é maior, então as duas trocam de lugar. A maior delas continua "borbulhando" para a direita.${complemento}`,
          }
        : {
            status: 'info',
            title: `Nenhuma troca: ${valorEsquerda} < ${valorDireita}`,
            texto: `A carta da esquerda já é menor que a da direita, então o par está na ordem certa e nada muda.${complemento}`,
          },
    )
  }

  const mostrarDica = () => {
    if (concluido) return
    setDica(parDica)
    setSelecionada(null)
    setFeedback({
      status: 'info',
      title: `Dica: compare as posições ${parDica + 1} e ${parDica + 2}`,
      texto: `Essas duas cartas estão fora de ordem (${cartas[parDica].valor} vem antes de ${cartas[parDica + 1].valor}). Clique na carta da posição ${parDica + 1} e depois na da posição ${parDica + 2}.`,
    })
  }

  const linhaAtiva = ultimaAcao === 'troca' ? 4 : ultimaAcao === 'sem-troca' || ultimaAcao === 'comparacao' ? 3 : 2

  const explicacaoLinha: Record<number, string> = {
    2: 'O laço interno percorre os pares vizinhos da esquerda para a direita.',
    3: 'Comparação: se a carta da esquerda for maior que a da direita, é hora de trocar.',
    4: 'Troca: as duas cartas vizinhas mudam de posição. A maior segue para a direita.',
  }

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <ListOrdered size={14} aria-hidden="true" /> Bloco D · Ordenação
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.titulo}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Seja o Bubble Sort: clique em uma carta e depois na vizinha. Se a da esquerda for maior, o jogo troca as
            duas automaticamente — como o algoritmo faz. O objetivo é deixar as seis cartas em ordem crescente.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border border-brand-200 bg-brand-50 text-brand-800">
            <ArrowLeftRight size={13} aria-hidden="true" /> Comparações: {comparacoes}
          </span>
          <span className="chip border border-emerald-200 bg-emerald-50 text-emerald-800">
            <Shuffle size={13} aria-hidden="true" /> Trocas: {trocas}
          </span>
          <span className="chip bg-slate-100 text-slate-700">
            <Gauge size={13} aria-hidden="true" /> Passagem {passagemAtual}/{MAX_PASSAGENS}
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Card className="min-w-0">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <SectionTitle
                icon={<MousePointerClick size={18} />}
                title="Mesa de cartas"
                hint="Ordene da menor (esquerda) para a maior (direita)"
              />
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-emerald-50 to-emerald-100/60 p-2 ring-1 ring-emerald-200 sm:p-3">
              <div className="grid grid-cols-6 gap-1 sm:gap-2" role="group" aria-label="Cartas do jogo">
                {cartas.map((carta, i) => {
                  const bloqueada = i > limite
                  const ativa = selecionada === i
                  const destacadaDica = dica !== null && (i === dica || i === dica + 1)
                  return (
                    <button
                      key={carta.id}
                      type="button"
                      onClick={() => clicarCarta(i)}
                      disabled={concluido}
                      aria-pressed={ativa}
                      aria-label={`Carta na posição ${i + 1}, valor ${carta.valor}${
                        bloqueada ? ', já está na posição definitiva' : ''
                      }${ativa ? ', selecionada' : ''}`}
                      className={`group relative flex aspect-[3/4] flex-col items-center justify-center rounded-xl border-2 bg-white transition duration-200 disabled:cursor-default sm:aspect-[4/5] ${
                        ativa
                          ? '-translate-y-1.5 border-brand-500 shadow-lift ring-2 ring-brand-300'
                          : destacadaDica
                            ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-400'
                            : bloqueada
                              ? 'border-emerald-300 bg-emerald-50/80'
                              : 'border-slate-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft'
                      }`}
                    >
                      <span
                        className={`absolute left-1 top-0.5 text-[9px] font-black sm:text-[10px] ${
                          bloqueada ? 'text-emerald-600' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {bloqueada ? (
                        <Check size={11} className="absolute right-1 top-1 text-emerald-600" aria-hidden="true" />
                      ) : null}
                      <span
                        className={`text-xl font-black leading-none sm:text-3xl ${
                          bloqueada ? 'text-emerald-800' : 'text-slate-800'
                        }`}
                      >
                        {carta.valor}
                      </span>
                      {bloqueada ? (
                        <span className="mt-1 whitespace-nowrap text-[8px] font-black uppercase tracking-wide text-emerald-700 sm:text-[9px]">
                          no lugar
                        </span>
                      ) : (
                        <span className="mt-1 whitespace-nowrap text-[8px] font-bold uppercase tracking-wide text-slate-400 sm:text-[9px]">
                          pos. {i + 1}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[10px] font-bold text-emerald-900/70">
                <span>← menores</span>
                <span className="h-px flex-1 bg-emerald-300" aria-hidden="true" />
                <span>maiores →</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <PrimaryButton type="button" onClick={mostrarDica} disabled={concluido}>
                <Lightbulb size={16} aria-hidden="true" /> Dica: próximo par
              </PrimaryButton>
              <GhostButton type="button" onClick={reiniciar}>
                <Shuffle size={16} aria-hidden="true" /> Embaralhar de novo
              </GhostButton>
            </div>

            <div className="mt-3">
              {feedback ? (
                <Feedback status={feedback.status} title={feedback.title}>
                  {feedback.texto}
                </Feedback>
              ) : (
                <Feedback status="info" title="Como jogar">
                  Clique em uma carta e depois em uma vizinha. O jogo aplica a regra do Bubble Sort: se a carta da
                  esquerda for maior, as duas trocam de lugar. Se já estiverem em ordem, nada muda.
                </Feedback>
              )}
            </div>

            <div className="mt-3">
              <Progress value={noLugar} max={N} label="Cartas na posição definitiva" />
            </div>
          </Card>

          {concluido ? (
            <Card className="animate-pop border-amber-200">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lift">
                  <Trophy size={22} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-black text-slate-900">Ordenação concluída!</h2>
                  <p className="text-sm text-slate-600">
                    Você colocou as seis cartas em ordem crescente usando apenas comparações entre vizinhas.
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <StatBox label="Comparações" value={comparacoes} />
                <StatBox label="Trocas" value={trocas} tone="good" />
                <StatBox label="Sem troca" value={semTroca} />
                <StatBox label="Passagens" value={passagemAtual} tone="warn" />
              </div>

              <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
                Você terminou em <strong>{passagemAtual} de {MAX_PASSAGENS} passagens</strong> e fez{' '}
                <strong>{comparacoes} comparações</strong> (o máximo teórico é {MAX_COMPARACOES}). Quanto mais cartas já
                estão no lugar, menos passagens o algoritmo precisa dar — é por isso que a versão com parada antecipada é
                mais rápida em listas quase ordenadas.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <RestartButton onClick={reiniciar} />
                <PrimaryButton type="button" onClick={reiniciar}>
                  <Play size={16} aria-hidden="true" /> Jogar de novo
                </PrimaryButton>
              </div>
            </Card>
          ) : null}
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <SectionTitle
              icon={<Code2 size={18} />}
              title="Pseudocódigo do Bubble Sort"
              hint={`Linha destacada: a ação da última jogada · passagem ${passagemAtual}`}
            />
            <div className="overflow-x-auto rounded-2xl bg-slate-900 p-2">
              <ol className="min-w-max py-1" aria-label="Pseudocódigo do Bubble Sort">
                {PSEUDOCODIGO.map((linha, i) => {
                  const numero = i + 1
                  const ativa = numero === linhaAtiva
                  return (
                    <li
                      key={numero}
                      className={`flex items-center gap-2 rounded-md px-2 py-0.5 font-mono text-[12px] leading-relaxed sm:text-[13px] ${
                        ativa ? 'bg-brand-500 font-bold text-white' : 'text-slate-200'
                      }`}
                    >
                      <span className={`w-4 text-[10px] ${ativa ? 'text-white' : 'text-slate-500'}`} aria-hidden="true">
                        {numero}
                      </span>
                      <span className="whitespace-pre">{linha}</span>
                    </li>
                  )
                })}
              </ol>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{explicacaoLinha[linhaAtiva]}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <StatBox label="Comparações" value={`${comparacoes}/${MAX_COMPARACOES}`} />
              <StatBox label="Trocas" value={trocas} tone="good" />
              <StatBox label="Sem troca" value={semTroca} />
              <StatBox label="No lugar" value={`${noLugar}/${N}`} tone="warn" />
            </div>
          </Card>

          <Card>
            <SectionTitle icon={<Sparkles size={18} />} title="Painel explicativo" hint="O que está acontecendo agora" />

            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <CircleCheckBig size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  <strong>Regra do jogo:</strong> só é possível comparar cartas vizinhas. Se a da esquerda for maior,
                  elas trocam de lugar.
                </span>
              </li>
              <li className="flex gap-2">
                <CircleCheckBig size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  <strong>Passagem:</strong> cada volta completa da esquerda para a direita. No fim de cada passagem, a
                  maior carta da parte desordenada fica na posição definitiva.
                </span>
              </li>
              <li className="flex gap-2">
                <CircleCheckBig size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  <strong>Parte cinza e parte verde:</strong> as cartas verdes com "no lugar" já estão na posição final
                  e não são mais comparadas.
                </span>
              </li>
              <li className="flex gap-2">
                <CircleCheckBig size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  <strong>Custo:</strong> com {N} cartas, o pior caso é {MAX_COMPARACOES} comparações (5 + 4 + 3 + 2 +
                  1). Esse crescimento é o que chamamos de O(n²).
                </span>
              </li>
            </ul>

            <div className="mt-3">
              <Hint>
                Não sabe por onde começar? Clique em "Dica: próximo par". Ela destaca a primeira inversão da esquerda
                para a direita — exatamente o par que o algoritmo compararia agora.
              </Hint>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
