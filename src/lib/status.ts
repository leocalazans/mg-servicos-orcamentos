import type { QuoteStatus } from '../types'

export const STATUS_META: Record<
  QuoteStatus,
  { label: string; chip: string; dot: string; dotDark: string }
> = {
  rascunho: {
    label: 'Rascunho',
    chip: 'border-[#D9DEE6] bg-[#F1F3F6] text-[#59637A]',
    dot: 'bg-[#98A2B3]',
    dotDark: 'bg-[#9AA6B9]',
  },
  enviado: {
    label: 'Enviado',
    chip: 'border-[#F7D3B4] bg-[#FFF3E8] text-[#B45309]',
    dot: 'bg-[#F08A3C]',
    dotDark: 'bg-[#F9A05A]',
  },
  aprovado: {
    label: 'Aprovado',
    chip: 'border-[#BFE5D8] bg-[#E8F6F0] text-[#0F7A5F]',
    dot: 'bg-[#17A57F]',
    dotDark: 'bg-[#58C4A3]',
  },
  recusado: {
    label: 'Recusado',
    chip: 'border-[#F5C9C4] bg-[#FDECEB] text-[#B42318]',
    dot: 'bg-[#E05B4F]',
    dotDark: 'bg-[#F08A80]',
  },
}

export const STATUS_ORDER: QuoteStatus[] = ['rascunho', 'enviado', 'aprovado', 'recusado']
