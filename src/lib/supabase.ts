import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://sweeejznsbjgebjmxdla.supabase.co'
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_aEcQM31ewrDY3nEYLVKGtA_Em1wBt4L'

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  db: { schema: 'public' },
})

export interface CalculadoraServicoRow {
  city: string
  state: string
  region: string
  porcelanato_m2: number
  conjunto_m2: number
  reboco_m2: number
  reboco_remocao_m2: number
  pintura_m2: number
  massa_corrida_m2: number
  forra_drywall_m2: number
  laje_m2: number
  baldrame_alvenaria_m2: number
  textura_m2: number
  height: boolean
  materials_on_us: boolean
  services_subtotal: number
  margin: number
  total: number
}

export async function salvarCalculadoraServico(
  data: Omit<CalculadoraServicoRow, 'id' | 'created_at' | 'updated_at'>,
): Promise<void> {
  const { error } = await supabase.from('calculadora_servicos').insert(data)
  if (error) throw error
}
