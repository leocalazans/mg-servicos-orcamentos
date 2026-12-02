import type { Company, Quote } from '../types'
import {
  brl,
  formatDateBR,
  MATERIALS_LABEL,
  materialsCounted,
  quoteTotal,
  sentence,
  splitLines,
} from '../lib/format'
import logo from '../assets/logo_mg.png'

interface PaperProps {
  quote: Quote
  company: Company
}

export function Paper({ quote, company }: PaperProps) {
  const steps = quote.steps
    .map((step) => ({ title: step.title.trim(), items: splitLines(step.details) }))
    .filter((step) => step.title || step.items.length > 0)

  const exclusions = splitLines(quote.exclusions)
  const observations = splitLines(quote.observations)
  const total = quoteTotal(quote)
  const showMaterialsValue =
    materialsCounted(quote.materialsMode) && quote.materialsValue > 0

  const contact = [
    company.responsible.trim() ? `Responsável: ${company.responsible.trim()}` : '',
    company.phone.trim() ? `Tel. ${company.phone.trim()}` : '',
    company.email.trim() ? `E-mail: ${company.email.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\u00a0\u00a0|\u00a0\u00a0')

  const deadlineBase = quote.deadline.trim()
    ? sentence(quote.deadline.trim())
    : 'Prazo a combinar.'
  const start = quote.startCondition.trim().replace(/[.\s]+$/, '')
  const deadline = start ? `${deadlineBase} Contado ${start}.` : deadlineBase
  const validity = quote.validity.trim()

  return (
    <article className="doc">
      <div className="doc__logo">
        <img src={logo} alt="MG Serviços Gerais" />
      </div>

      <div className="doc__title">ORÇAMENTO DE SERVIÇOS</div>

      <div className="doc__contact">{contact || 'Dados de contato não informados'}</div>
      <div className="doc__meta">Orçamento nº {quote.number}</div>

      <div className="doc__bar">DADOS DO ORÇAMENTO</div>
      <table className="doc__data">
        <tbody>
          <tr>
            <td>CLIENTE</td>
            <td>
              {quote.client.trim() || (
                <span className="doc__placeholder">[Nome do cliente]</span>
              )}
            </td>
          </tr>
          <tr>
            <td>LOCAL DA OBRA</td>
            <td>
              {quote.location.trim() || (
                <span className="doc__placeholder">[Endereço, bairro, cidade]</span>
              )}
            </td>
          </tr>
          <tr>
            <td>DATA DO ORÇAMENTO</td>
            <td>{formatDateBR(quote.date)}</td>
          </tr>
          <tr>
            <td>TIPO DE SERVIÇO</td>
            <td>
              {quote.serviceType.trim() || (
                <span className="doc__placeholder">
                  [Ex.: hidráulica, elétrica, pintura, reforma]
                </span>
              )}
            </td>
          </tr>
          <tr>
            <td>REFERÊNCIAS TÉCNICAS</td>
            <td>
              {quote.standards.trim() || (
                <span className="doc__placeholder">Não informado</span>
              )}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="doc__bar">DESCRIÇÃO DOS SERVIÇOS INCLUSOS</div>
      <div className="doc__steps">
        {steps.length ? (
          steps.map((step, index) => (
            <div className="doc__step" key={`${step.title}-${index}`}>
              {step.title && <h4>{step.title}</h4>}
              {step.items.length ? (
                <ul className="doc__items">
                  {step.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="doc__note doc__placeholder">Serviços a detalhar.</p>
              )}
            </div>
          ))
        ) : (
          <p className="doc__note doc__placeholder">
            Descreva as etapas e os serviços que serão executados.
          </p>
        )}
      </div>

      <div className="doc__bar">VALORES E CONDIÇÕES DE PAGAMENTO</div>
      <table className="doc__prices">
        <tbody>
          <tr>
            <td>MÃO DE OBRA</td>
            <td>{brl(quote.labor)}</td>
          </tr>
          <tr>
            <td>MATERIAIS / EQUIPAMENTOS</td>
            <td>{MATERIALS_LABEL[quote.materialsMode]}</td>
          </tr>
          {showMaterialsValue && (
            <tr>
              <td>VALOR DE MATERIAIS</td>
              <td>{brl(quote.materialsValue)}</td>
            </tr>
          )}
          <tr className="is-total">
            <td>VALOR TOTAL</td>
            <td>{brl(total)}</td>
          </tr>
        </tbody>
      </table>

      <div className="doc__subhead">CONDIÇÕES DE PAGAMENTO</div>
      <p className="doc__note">
        {quote.payment.trim() || (
          <span className="doc__placeholder">Condições a combinar.</span>
        )}
      </p>

      <div className="doc__bar">ITENS NÃO INCLUSOS</div>
      {exclusions.length ? (
        <ul className="doc__items">
          {exclusions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="doc__note doc__placeholder">Nenhum item informado.</p>
      )}

      <div className="doc__bar">PRAZO DE EXECUÇÃO</div>
      <p className="doc__note">{deadline}</p>

      <div className="doc__bar">OBSERVAÇÕES E CONDIÇÕES GERAIS</div>
      {observations.length ? (
        <ul className="doc__obs">
          {observations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="doc__note doc__placeholder">Sem observações adicionais.</p>
      )}
      {validity && (
        <p className="doc__validity">Validade deste orçamento: {sentence(validity)}</p>
      )}

      <div className="doc__approval">
        <h3>APROVAÇÃO DO ORÇAMENTO</h3>
        <p>
          Declaro estar de acordo com os serviços, valores, prazos e condições descritos
          neste orçamento.
        </p>
        <div className="doc__signature">
          <div className="doc__sign-line">
            <span>Assinatura do cliente</span>
            <span>Data</span>
          </div>
        </div>
      </div>

      <div className="doc__footer">
        {company.name.trim() || 'MG SERVIÇOS GERAIS'}
        {company.tagline.trim() ? `  •  ${company.tagline.trim()}` : ''}
      </div>
    </article>
  )
}
