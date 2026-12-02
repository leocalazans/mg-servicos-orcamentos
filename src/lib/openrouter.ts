import type { MaterialsMode } from '../types'

export interface AiQuoteData {
  client?: string
  serviceType?: string
  standards?: string
  steps?: Array<{ title?: string; details?: string }>
  labor?: number
  materialsMode?: MaterialsMode
  materialsValue?: number
  payment?: string
  exclusions?: string
  deadline?: string
  startCondition?: string
  observations?: string
  validity?: string
}

const SYSTEM_PROMPT = `Você é um assistente especializado em elaboração de orçamentos comerciais para serviços de construção civil.
Retorne exclusivamente um JSON válido com este formato:
{
  "client": "Nome do cliente ou empresa",
  "serviceType": "Tipo de serviço resumido",
  "standards": "Referência técnica aplicável",
  "steps": [
    { "title": "Nome da etapa", "details": "Descrição dos serviços dentro da etapa" }
  ],
  "labor": 0,
  "materialsMode": "cliente",
  "materialsValue": 0,
  "payment": "Condição de pagamento",
  "exclusions": "Lista de itens não inclusos",
  "deadline": "Prazo estimado",
  "startCondition": "Condição de início",
  "observations": "Observações gerais",
  "validity": "Validade do orçamento"
}

Regras:
- "labor" deve ser um número (valor em reais) referente aos serviços descritos.
- "materialsMode" deve ser um dos: cliente, inclusos, a_parte, nao_aplica.
- "materialsValue" deve ser um número.
- "steps" deve conter as etapas com title e details.
- Se faltar informação, use strings vazias ou valores coerentes, mas nunca retorne campos ausentes.
- Siga sempre a estrutura e o tom comerciais usados pelo sistema (orçamentos de construção para MG Serviços Gerais).`

const FREE_MODELS = [
  'google/gemini-4-hydrogen',
  'moonshotai/kimi-pro-latest',
  'z-ai/glm-5.4',
  'qwen/qwen4-max',
]

async function createCompletion(
  model: string,
  apiKey: string,
  messages: Array<{ role: string; content: string }>,
): Promise<AiQuoteData> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'MG Orçamentos',
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 1024,
      messages,
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenRouter respondeu ${response.status} para o modelo ${model}`)
  }

  const data = await response.json()
  const content = data?.choices?.[0]?.message?.content
  if (!content) throw new Error(`Resposta vazia da IA para o modelo ${model}`)

  const text = typeof content === 'string' ? content : JSON.stringify(content)
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  const jsonText = text.slice(start, end + 1)
  return JSON.parse(jsonText) as AiQuoteData
}

function buildContextText(context?: AiQuoteData): string {
  if (!context) return ''
  const lines: string[] = []
  if (context.client?.trim()) lines.push(`Cliente: ${context.client.trim()}`)
  if (context.serviceType?.trim()) lines.push(`Tipo de serviço: ${context.serviceType.trim()}`)
  if (context.standards?.trim()) lines.push(`Referência técnica: ${context.standards.trim()}`)
  if (context.steps?.length) {
    lines.push(
      'Etapas já registradas no sistema:\n' +
        context.steps
          .map((step) => `- ${step.title?.trim() || 'Etapa'}: ${step.details?.trim() || ''}`)
          .join('\n'),
    )
  }
  if (context.labor) lines.push(`Valor de mão de obra já registrado: R$ ${context.labor.toLocaleString('pt-BR')}`)
  if (context.materialsMode) lines.push(`Modo de materiais: ${context.materialsMode}`)
  if (context.materialsValue)
    lines.push(`Valor de materiais já registrado: R$ ${context.materialsValue.toLocaleString('pt-BR')}`)
  if (context.deadline?.trim()) lines.push(`Prazo: ${context.deadline.trim()}`)
  return lines.join('\n')
}

export async function gerarOrcamentoComIa(prompt: string, context?: AiQuoteData): Promise<AiQuoteData> {
  const apiKey = import.meta.env.OPENROUTER_API_KEY ?? ''
  const configured = import.meta.env.OPENROUTER_MODEL?.trim()
  const models = configured
    ? [configured, ...FREE_MODELS.filter((model) => model !== configured)]
    : [...FREE_MODELS]

  let lastError: Error = new Error('Nenhum modelo de IA configurado')
  for (const model of models) {
    try {
      const data = await createCompletion(
        model,
        apiKey,
        [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: [buildContextText(context), prompt].filter(Boolean).join('\n\n') },
        ],
      )
      return data
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
    }
  }
  throw lastError
}
