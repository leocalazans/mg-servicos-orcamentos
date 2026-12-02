import { Document, Image, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer'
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
import logo from '../assets/logo_mg.png?inline'

const NAVY = '#082B68'
const ORANGE = '#F36B08'
const TEAL = '#17627A'
const INK = '#17345C'
const BORDER = '#D1D9E4'
const ORANGE_TEXT = '#C65A0D'
const PLACEHOLDER = '#9AA5B4'

const styles = StyleSheet.create({
  page: {
    paddingTop: 26,
    paddingBottom: 54,
    paddingHorizontal: 45,
    fontFamily: 'Helvetica',
    fontSize: 8.6,
    color: INK,
    lineHeight: 1.42,
  },
  logoWrap: {
    alignItems: 'center',
  },
  logo: {
    width: 86,
    height: 66,
    objectFit: 'contain',
  },
  title: {
    backgroundColor: ORANGE,
    color: '#FFFFFF',
    fontFamily: 'Helvetica-Bold',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginTop: 2,
    letterSpacing: 0.2,
  },
  contact: {
    marginTop: 5.5,
    fontSize: 7.9,
    fontFamily: 'Helvetica-Bold',
    color: TEAL,
    textAlign: 'center',
  },
  meta: {
    marginTop: 2,
    fontSize: 7,
    color: '#7C899B',
    textAlign: 'center',
  },
  bar: {
    backgroundColor: NAVY,
    color: '#FFFFFF',
    fontFamily: 'Helvetica-Bold',
    fontSize: 9.4,
    textAlign: 'center',
    paddingVertical: 3.6,
    marginTop: 9.5,
    letterSpacing: 0.25,
  },
  dataTable: {
    borderWidth: 0.85,
    borderColor: BORDER,
  },
  dataRow: {
    flexDirection: 'row',
    borderBottomWidth: 0.85,
    borderColor: BORDER,
    alignItems: 'stretch',
  },
  dataRowLast: {
    borderBottomWidth: 0,
  },
  dataLabelCell: {
    width: '31%',
    backgroundColor: ORANGE,
    paddingVertical: 2.7,
    paddingHorizontal: 5.6,
    borderRightWidth: 0.85,
    borderColor: BORDER,
    justifyContent: 'center',
  },
  dataLabel: {
    color: '#FFFFFF',
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.7,
    letterSpacing: 0.1,
  },
  dataValueCell: {
    flex: 1,
    paddingVertical: 2.7,
    paddingHorizontal: 5.6,
    justifyContent: 'center',
  },
  dataValue: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.3,
    lineHeight: 1.3,
  },
  step: {
    marginTop: 5,
  },
  stepTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.4,
    color: TEAL,
    marginBottom: 1.2,
  },
  bulletRow: {
    flexDirection: 'row',
    marginTop: 0.7,
  },
  bullet: {
    width: 9,
    fontSize: 8.4,
    color: ORANGE,
    fontFamily: 'Helvetica-Bold',
  },
  bulletText: {
    flex: 1,
    fontSize: 8.4,
    fontFamily: 'Helvetica-Bold',
    color: ORANGE_TEXT,
    lineHeight: 1.38,
  },
  priceRow: {
    flexDirection: 'row',
    borderBottomWidth: 0.6,
    borderColor: '#E2E7EE',
  },
  priceLabel: {
    width: '38%',
    backgroundColor: NAVY,
    paddingVertical: 3,
    paddingHorizontal: 5.6,
    justifyContent: 'center',
  },
  priceLabelText: {
    color: '#FFFFFF',
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.7,
    letterSpacing: 0.1,
  },
  priceValue: {
    flex: 1,
    paddingVertical: 3,
    paddingHorizontal: 5.6,
    justifyContent: 'center',
  },
  priceValueText: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.4,
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
  },
  totalLabel: {
    width: '38%',
    backgroundColor: ORANGE,
    paddingVertical: 4,
    paddingHorizontal: 5.6,
    justifyContent: 'center',
  },
  totalValue: {
    flex: 1,
    backgroundColor: '#FFF4EA',
    paddingVertical: 4,
    paddingHorizontal: 5.6,
    justifyContent: 'center',
  },
  totalText: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9.2,
    color: NAVY,
    textAlign: 'right',
  },
  subhead: {
    marginTop: 7,
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.9,
    color: NAVY,
  },
  note: {
    marginTop: 2,
    fontSize: 8.4,
    lineHeight: 1.45,
  },
  obsRow: {
    flexDirection: 'row',
    marginTop: 0.9,
  },
  obsBullet: {
    width: 9,
    fontSize: 8.4,
  },
  obsText: {
    flex: 1,
    fontSize: 8.4,
    lineHeight: 1.45,
  },
  validity: {
    marginTop: 4,
    fontSize: 8.4,
  },
  approval: {
    marginTop: 16,
    alignItems: 'center',
  },
  approvalTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: NAVY,
    letterSpacing: 0.3,
  },
  approvalText: {
    marginTop: 4,
    fontSize: 8.4,
    textAlign: 'center',
    lineHeight: 1.45,
    paddingHorizontal: 20,
  },
  signature: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signBlock: {
    width: 190,
    alignItems: 'center',
    marginRight: 34,
  },
  signBlockDate: {
    width: 95,
    alignItems: 'center',
  },
  signLine: {
    width: '100%',
    borderTopWidth: 0.85,
    borderColor: INK,
    paddingTop: 3,
  },
  signLabel: {
    fontSize: 8.4,
  },
  footer: {
    position: 'absolute',
    bottom: 16,
    left: 45,
    right: 45,
    textAlign: 'center',
    fontSize: 7,
    fontFamily: 'Helvetica-Bold',
    color: TEAL,
    letterSpacing: 0.4,
  },
  footerPage: {
    fontSize: 6.5,
    color: PLACEHOLDER,
    marginTop: 1.5,
  },
  placeholder: {
    color: PLACEHOLDER,
    fontFamily: 'Helvetica-Oblique',
  },
})

function PdfBullets({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletRow} wrap={false}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </View>
  )
}

function DataRow({
  label,
  value,
  placeholder,
  last,
}: {
  label: string
  value: string
  placeholder: string
  last?: boolean
}) {
  return (
    <View style={[styles.dataRow, last ? styles.dataRowLast : {}]} wrap={false}>
      <View style={styles.dataLabelCell}>
        <Text style={styles.dataLabel}>{label}</Text>
      </View>
      <View style={styles.dataValueCell}>
        <Text style={[styles.dataValue, value ? {} : styles.placeholder]}>
          {value || placeholder}
        </Text>
      </View>
    </View>
  )
}

function QuoteDocument({ quote, company }: { quote: Quote; company: Company }) {
  const steps = quote.steps
    .map((step) => ({ title: step.title.trim(), items: splitLines(step.details) }))
    .filter((step) => step.title || step.items.length > 0)
  const exclusions = splitLines(quote.exclusions)
  const observations = splitLines(quote.observations)
  const total = quoteTotal(quote)
  const showMaterialsValue = materialsCounted(quote.materialsMode) && quote.materialsValue > 0

  const contact = [
    company.responsible.trim() ? `Responsável: ${company.responsible.trim()}` : '',
    company.phone.trim() ? `Tel. ${company.phone.trim()}` : '',
    company.email.trim() ? `E-mail: ${company.email.trim()}` : '',
  ]
    .filter(Boolean)
    .join('   |   ')

  const deadlineBase = quote.deadline.trim()
    ? sentence(quote.deadline.trim())
    : 'Prazo a combinar.'
  const start = quote.startCondition.trim().replace(/[.\s]+$/, '')
  const deadline = start ? `${deadlineBase} Contado ${start}.` : deadlineBase

  return (
    <Document
      title={`Orçamento ${quote.number}`}
      author={company.responsible || company.name}
      subject="Orçamento de serviços"
      creator={company.name}
      producer="MG Serviços Gerais"
    >
      <Page size="A4" style={styles.page} wrap>
        <Text fixed style={styles.footer}>
          {company.name.trim() || 'MG SERVIÇOS GERAIS'}
          {company.tagline.trim() ? `  •  ${company.tagline.trim()}` : ''}
        </Text>

        <View style={styles.logoWrap}>
          <Image src={logo} style={styles.logo} />
        </View>

        <Text style={styles.title}>ORÇAMENTO DE SERVIÇOS</Text>
        <Text style={styles.contact}>{contact || 'Dados de contato não informados'}</Text>
        <Text style={styles.meta}>Orçamento nº {quote.number}</Text>

        <Text style={styles.bar} minPresenceAhead={60}>DADOS DO ORÇAMENTO</Text>
        <View style={styles.dataTable}>
          <DataRow
            label="CLIENTE"
            value={quote.client.trim()}
            placeholder="[Nome do cliente]"
          />
          <DataRow
            label="LOCAL DA OBRA"
            value={quote.location.trim()}
            placeholder="[Endereço, bairro, cidade]"
          />
          <DataRow
            label="DATA DO ORÇAMENTO"
            value={formatDateBR(quote.date)}
            placeholder="[Data]"
          />
          <DataRow
            label="TIPO DE SERVIÇO"
            value={quote.serviceType.trim()}
            placeholder="[Ex.: hidráulica, elétrica, pintura, reforma]"
          />
          <DataRow
            label="REFERÊNCIAS TÉCNICAS"
            value={quote.standards.trim()}
            placeholder="Não informado"
            last
          />
        </View>

        <Text style={styles.bar} minPresenceAhead={50}>DESCRIÇÃO DOS SERVIÇOS INCLUSOS</Text>
        {steps.length ? (
          steps.map((step, index) => (
            <View key={index} style={styles.step}>
              {step.title ? <Text style={styles.stepTitle}>{step.title}</Text> : null}
              {step.items.length ? (
                <PdfBullets items={step.items} />
              ) : (
                <Text style={[styles.note, styles.placeholder]}>Serviços a detalhar.</Text>
              )}
            </View>
          ))
        ) : (
          <Text style={[styles.note, styles.placeholder]}>
            Descreva as etapas e os serviços que serão executados.
          </Text>
        )}

        <Text style={styles.bar} minPresenceAhead={60}>VALORES E CONDIÇÕES DE PAGAMENTO</Text>
        <View>
          <View style={styles.priceRow} wrap={false}>
            <View style={styles.priceLabel}>
              <Text style={styles.priceLabelText}>MÃO DE OBRA</Text>
            </View>
            <View style={styles.priceValue}>
              <Text style={styles.priceValueText}>{brl(quote.labor)}</Text>
            </View>
          </View>
          <View style={styles.priceRow} wrap={false}>
            <View style={styles.priceLabel}>
              <Text style={styles.priceLabelText}>MATERIAIS / EQUIPAMENTOS</Text>
            </View>
            <View style={styles.priceValue}>
              <Text style={styles.priceValueText}>{MATERIALS_LABEL[quote.materialsMode]}</Text>
            </View>
          </View>
          {showMaterialsValue && (
            <View style={styles.priceRow} wrap={false}>
              <View style={styles.priceLabel}>
                <Text style={styles.priceLabelText}>VALOR DE MATERIAIS</Text>
              </View>
              <View style={styles.priceValue}>
                <Text style={styles.priceValueText}>{brl(quote.materialsValue)}</Text>
              </View>
            </View>
          )}
          <View style={styles.totalRow} wrap={false}>
            <View style={styles.totalLabel}>
              <Text style={styles.priceLabelText}>VALOR TOTAL</Text>
            </View>
            <View style={styles.totalValue}>
              <Text style={styles.totalText}>{brl(total)}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.subhead}>CONDIÇÕES DE PAGAMENTO</Text>
        <Text style={[styles.note, quote.payment.trim() ? {} : styles.placeholder]}>
          {quote.payment.trim() || 'Condições a combinar.'}
        </Text>

        <Text style={styles.bar} minPresenceAhead={50}>ITENS NÃO INCLUSOS</Text>
        {exclusions.length ? (
          <PdfBullets items={exclusions} />
        ) : (
          <Text style={[styles.note, styles.placeholder]}>Nenhum item informado.</Text>
        )}

        <Text style={styles.bar} minPresenceAhead={50}>PRAZO DE EXECUÇÃO</Text>
        <Text style={styles.note}>{deadline}</Text>

        <Text style={styles.bar} minPresenceAhead={80}>OBSERVAÇÕES E CONDIÇÕES GERAIS</Text>
        {observations.length ? (
          <View>
            {observations.map((item, index) => (
              <View key={index} style={styles.obsRow} wrap={false}>
                <Text style={styles.obsBullet}>•</Text>
                <Text style={styles.obsText}>{item}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={[styles.note, styles.placeholder]}>Sem observações adicionais.</Text>
        )}

        {quote.validity.trim() ? (
          <Text style={styles.validity}>
            Validade deste orçamento: {sentence(quote.validity.trim())}
          </Text>
        ) : null}

        <View style={styles.approval} wrap={false}>
          <Text style={styles.approvalTitle}>APROVAÇÃO DO ORÇAMENTO</Text>
          <Text style={styles.approvalText}>
            Declaro estar de acordo com os serviços, valores, prazos e condições descritos neste
            orçamento.
          </Text>
          <View style={styles.signature}>
            <View style={styles.signBlock}>
              <View style={styles.signLine}>
                <Text style={styles.signLabel}>Assinatura do cliente</Text>
              </View>
            </View>
            <View style={styles.signBlockDate}>
              <View style={styles.signLine}>
                <Text style={styles.signLabel}>Data</Text>
              </View>
            </View>
          </View>
        </View>

      </Page>
    </Document>
  )
}

export async function buildQuotePdf(quote: Quote, company: Company) {
  return pdf(<QuoteDocument quote={quote} company={company} />).toBlob()
}
