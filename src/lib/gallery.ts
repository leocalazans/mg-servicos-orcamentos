export type GalleryCategory = 'Elétrica' | 'Hidráulica' | 'Pintura' | 'Reforma'

export interface GalleryItem {
  id: string
  /** Caminho da foto dentro de `public/galeria/`. */
  src: string
  alt: string
  title: string
  category: GalleryCategory
  location: string
}

/**
 * Galeria de obras da landing page.
 *
 * Para trocar as fotos, coloque os arquivos em `public/galeria/` usando os
 * nomes abaixo (jpg, png ou webp) e ajuste `src` se mudar a extensão.
 * Enquanto a foto não existir, o card mostra um marcador no lugar.
 */
export const GALLERY: GalleryItem[] = [
  {
    id: 'obra-01',
    src: '/galeria/obra-01.jpg',
    alt: 'Quadro de distribuição elétrica instalado em residência',
    title: 'Quadro de distribuição',
    category: 'Elétrica',
    location: 'Mogi das Cruzes',
  },
  {
    id: 'obra-02',
    src: '/galeria/obra-02.jpg',
    alt: 'Instalação hidráulica com tubulação aparente revisada',
    title: 'Rede hidráulica',
    category: 'Hidráulica',
    location: 'Suzano',
  },
  {
    id: 'obra-03',
    src: '/galeria/obra-03.jpg',
    alt: 'Fachada de residência revitalizada com pintura nova',
    title: 'Fachada revitalizada',
    category: 'Pintura',
    location: 'Mogi das Cruzes',
  },
  {
    id: 'obra-04',
    src: '/galeria/obra-04.jpg',
    alt: 'Sala interna com massa corrida e pintura finalizada',
    title: 'Pintura interna',
    category: 'Pintura',
    location: 'Ferraz de Vasconcelos',
  },
  {
    id: 'obra-05',
    src: '/galeria/obra-05.jpg',
    alt: 'Banheiro reformado com revestimento porcelanato',
    title: 'Reforma de banheiro',
    category: 'Reforma',
    location: 'Poá',
  },
  {
    id: 'obra-06',
    src: '/galeria/obra-06.jpg',
    alt: 'Forro de drywall instalado em ambiente comercial',
    title: 'Forro de drywall',
    category: 'Reforma',
    location: 'Guararema',
  },
]
