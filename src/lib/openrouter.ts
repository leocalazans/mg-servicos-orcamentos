export interface AiQuoteData {
  client?: string
  serviceType?: string
  standards?: string
  steps?: Array<{ title?: string; details?: string }>
  labor?: number
  materialsMode?: 'cliente' | 'inclusos' | 'a_parte' | 'nao_aplica'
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
- Se faltar informação, use strings vazias ou valores coerentes, mas nunca retorne campos ausentes.`
 
export async function gerarOrcamentoComIa(prompt: string): Promise<AiQuoteData> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY ?? ''
  const model = import.meta.env.VITE_OPENROUTER_MODEL ?? 'openai/gpt-4o-mini'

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
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenRouter respondeu ${response.status}`)
  }

  const data = await response.json()
  const content = data?.choices?.[0]?.message?.content
  if (!content) throw new Error('Resposta vazia da IA')

  const text = typeof content === 'string' ? content : JSON.stringify(content)
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  const jsonText = text.slice(start, end + 1)
  return JSON.parse(jsonText) as AiQuoteData
}
