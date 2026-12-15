import { MotionConfig, motion } from 'framer-motion'
import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react'

const whatsapp = (texto) => `https://wa.me/573053067179?text=${encodeURIComponent(texto)}`
const PEDIR = whatsapp('Hola Bon Pan, quisiera hacer un pedido 🥐')

const CARMESI = '#a5121c'
const TINTA   = '#2b0b0d'

// Mismo mantel de cuadros del logo y del aviso del local
const mantel = (tamano) => ({
  backgroundColor: '#fff',
  backgroundImage:
    'linear-gradient(90deg, rgba(232,24,38,.52) 50%, transparent 50%), linear-gradient(rgba(232,24,38,.52) 50%, transparent 50%)',
  backgroundSize: `${tamano}px ${tamano}px`,
})

const PRODUCTOS = [
  {
    nombre: 'Croissant clásico',
    desc: 'Capas de masa hojaldrada con mantequilla real. Crujiente por fuera, suave por dentro.',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80',
    alt: 'Croissants dorados',
    pedir: 'croissants',
  },
  {
    nombre: 'Danesa',
    desc: 'Espiral de hojaldre dorado con canela, azúcar y pasas. Difícil comerse solo una.',
    img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=80',
    alt: 'Rollos de hojaldre con canela',
    pedir: 'danesas',
  },
  {
    nombre: 'Pan de masa madre',
    desc: 'Corteza crujiente y miga suave, con una técnica artesanal certificada por el SENA.',
    img: '/pan-artesanal.jpeg',
    alt: 'Pan artesanal de corteza dorada partido a la mitad',
    pedir: 'pan de masa madre',
  },
]

const HISTORIA = [
  {
    fecha: '2009',
    titulo: 'El primer local, en Manizales',
    desc: 'Bon Pan nace como marca con la apertura de un punto de venta. Después llegaron dos más en Manizales y tres en Pereira.',
  },
  {
    fecha: '2009 a 2014',
    titulo: 'Calidad antes que prisa',
    desc: 'Con el tiempo entendimos que no se trata de crecer rápido, sino de mantener la esencia de cada producto. También empezamos a abastecer cafés, panaderías, clínicas y otras instituciones.',
  },
  {
    fecha: 'Diciembre de 2021',
    titulo: 'Llegamos a Ibagué',
    desc: 'Con nuevas metas y el mismo sabor de siempre. La ciudad nos recibió con los brazos abiertos.',
  },
  {
    fecha: '2022 a 2023',
    titulo: 'Certificación en masa madre',
    desc: 'El SENA certifica nuestra elaboración de pan de masa madre y reconoce la técnica artesanal detrás de cada pieza.',
  },
  {
    fecha: 'Octubre de 2024',
    titulo: 'Abrimos local en Ibagué',
    desc: 'Un espacio pensado para que cada visita fuera una experiencia de sabor y calidez.',
  },
  {
    fecha: 'Hoy',
    titulo: 'Cambiamos de sede, no de receta',
    desc: 'Estamos preparando nuestro nuevo local en Ibagué. Seguimos siendo un negocio familiar que hornea con ingredientes reales, y pronto te contaremos dónde encontrarnos.',
  },
]

const HORARIO = [
  ['Lunes a jueves', '7:00 am a 12:30 pm y 2:00 pm a 8:00 pm'],
  ['Viernes y sábado', '7:00 am a 8:00 pm'],
  ['Domingo', '7:00 am a 7:00 pm'],
]

const foco = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current'

function Enlace({ href, className = '', children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${foco} ${className}`}>
      {children}
    </a>
  )
}

export default function Temporal() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white text-left [&_h1]:[word-spacing:-0.12em] [&_h2]:[word-spacing:-0.12em] [&_h3]:[word-spacing:-0.12em]" style={{ color: TINTA }}>

        <header className="sticky top-0 z-40 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
            <a href="#inicio" className={`flex items-center gap-3 ${foco}`}>
              <img src="/logo.png" alt="" className="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
              <span className="text-xl font-bold tracking-tight">Bon Pan</span>
            </a>
            <nav className="hidden md:flex gap-9 font-medium">
              <a href="#productos" className={`hover:underline underline-offset-8 decoration-2 ${foco}`}>Productos</a>
              <a href="#historia"  className={`hover:underline underline-offset-8 decoration-2 ${foco}`}>Historia</a>
              <a href="#contacto"  className={`hover:underline underline-offset-8 decoration-2 ${foco}`}>Contacto</a>
            </nav>
            <a href={PEDIR} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-white whitespace-nowrap
                         hover:brightness-90 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5121c]"
              style={{ backgroundColor: CARMESI }}>
              <MessageCircle size={18} aria-hidden="true" /> Pedir
            </a>
          </div>
        </header>

        <main>
          <section id="inicio" className="scroll-mt-20 grid lg:grid-cols-2 lg:min-h-[calc(88vh-5rem)]">
            <div className="order-2 lg:order-1 text-white flex items-center px-5 sm:px-12 lg:px-16 py-14 sm:py-20"
                 style={{ backgroundColor: CARMESI }}>
              <div className="max-w-xl">
                <h1 className="font-bold tracking-tight leading-[0.95] text-balance text-[clamp(3.25rem,7vw,6.5rem)]">
                  Hecho a mano. Con amor.
                </h1>
                <p className="mt-7 text-lg sm:text-xl leading-relaxed max-w-md">
                  Croissants, pasteles y pan artesanal, recién horneados en Ibagué.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Enlace href={PEDIR}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 font-semibold text-[#a5121c] hover:bg-[#ffe9e5] transition-colors">
                    <MessageCircle size={20} aria-hidden="true" /> Pedir por WhatsApp
                  </Enlace>
                  <a href="#productos" className={`font-semibold underline underline-offset-8 decoration-2 decoration-white/50 hover:decoration-white transition-colors ${foco}`}>
                    Ver productos
                  </a>
                </div>
                <p className="mt-10 max-w-md leading-relaxed text-[#ffdcd6]">
                  Los pedidos en línea están en pausa por unos días. Mientras tanto, te atendemos por WhatsApp.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative overflow-hidden h-[46vh] min-h-72 lg:h-auto">
              <motion.img
                src="/crecimiento2.jpeg"
                alt="Canasta con danesas y pasteles de hojaldre sobre un mantel de cuadros rojos"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.08 }} animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </section>

          <div className="h-12 sm:h-16" style={mantel(32)} aria-hidden="true" />

          <section id="productos" className="scroll-mt-20 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <h2 className="font-bold tracking-tight leading-none text-balance text-4xl sm:text-6xl mb-10 sm:mb-14">
              Los que nunca faltan
            </h2>

            <article className="relative overflow-hidden rounded-2xl bg-[#14100f] text-white lg:grid lg:grid-cols-[5fr_7fr]">
              <div className="relative overflow-hidden h-72 sm:h-[26rem] lg:h-[32rem] lg:order-2">
                <img src="/Pastel%20de%20Pollo.jpeg" alt="Pastel de pollo hojaldrado recién salido del horno"
                  className="w-full h-full object-cover object-top scale-[1.06] origin-top" />
                <div className="hidden lg:block absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#14100f] to-transparent" />
              </div>
              <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:pl-14 lg:pr-4 py-10">
                <h3 className="font-bold tracking-tight leading-none text-4xl sm:text-5xl">Pastel de pollo</h3>
                <p className="mt-5 text-lg leading-relaxed text-[#e9dcd8] max-w-sm">
                  El que más piden. Relleno generoso de pollo y un hojaldre que se deshace en la boca.
                </p>
                <Enlace href={whatsapp('Hola Bon Pan, quisiera pedir pasteles de pollo')}
                  className="mt-8 self-start inline-flex items-center gap-2 font-semibold underline underline-offset-8 decoration-2 decoration-[#ff7a61] hover:decoration-white transition-colors">
                  Pedir pasteles de pollo <ArrowRight size={18} aria-hidden="true" />
                </Enlace>
              </div>
            </article>

            <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {PRODUCTOS.map(p => (
                <article key={p.nombre}>
                  <div className="overflow-hidden rounded-2xl aspect-[4/5] bg-[#f3e4e1]">
                    <img src={p.img} alt={p.alt} loading="lazy"
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 motion-reduce:transition-none" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight">{p.nombre}</h3>
                  <p className="mt-2 leading-relaxed text-[#5f3a3b]">{p.desc}</p>
                  <Enlace href={whatsapp(`Hola Bon Pan, quisiera pedir ${p.pedir}`)}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-[#a5121c] underline underline-offset-8 decoration-2 decoration-[#a5121c]/30 hover:decoration-[#a5121c] transition-colors">
                    Pedir {p.pedir} <ArrowRight size={18} aria-hidden="true" />
                  </Enlace>
                </article>
              ))}
            </div>
          </section>

          <section id="historia" className="scroll-mt-16 px-4 sm:px-10 lg:px-16 py-12 sm:py-20" style={mantel(96)}>
            <div className="max-w-6xl mx-auto bg-white rounded-2xl">
              <div className="px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:grid lg:grid-cols-[5fr_8fr] lg:gap-16">
                <div className="mb-12 lg:mb-0">
                  <div className="lg:sticky lg:top-32">
                    <h2 className="font-bold tracking-tight leading-none text-4xl sm:text-6xl">Nuestra historia</h2>
                    <p className="mt-6 text-lg leading-relaxed text-[#5f3a3b] max-w-sm">
                      Más de 15 años horneando con pasión, del Eje Cafetero al Tolima.
                    </p>
                  </div>
                </div>
                <ol className="list-none space-y-10">
                  {HISTORIA.map(h => (
                    <li key={h.titulo}>
                      <p className="font-semibold text-[#a5121c]">{h.fecha}</p>
                      <h3 className="mt-1 text-2xl font-bold tracking-tight text-balance">{h.titulo}</h3>
                      <p className="mt-2 leading-relaxed text-[#5f3a3b] max-w-prose">{h.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </main>

        <footer id="contacto" className="scroll-mt-16 text-white" style={{ backgroundColor: CARMESI }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-10">
            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <h2 className="font-bold tracking-tight leading-none text-balance text-5xl sm:text-7xl">¿Se te antojó algo?</h2>
                <Enlace href={PEDIR}
                  className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 font-semibold text-[#a5121c] hover:bg-[#ffe9e5] transition-colors">
                  <MessageCircle size={20} aria-hidden="true" /> Escríbenos por WhatsApp
                </Enlace>
              </div>
              <div className="space-y-9">
                <div className="space-y-3 text-lg">
                  <a href="tel:+573053067179" className={`flex w-fit items-center gap-3 hover:underline underline-offset-4 ${foco}`}>
                    <Phone size={18} aria-hidden="true" /> +57 305 306 7179
                  </a>
                  <a href="mailto:bon.gerencia@gmail.com" className={`flex w-fit items-center gap-3 hover:underline underline-offset-4 ${foco}`}>
                    <Mail size={18} aria-hidden="true" /> bon.gerencia@gmail.com
                  </a>
                </div>
                <dl className="space-y-3">
                  {HORARIO.map(([dia, horas]) => (
                    <div key={dia} className="sm:grid sm:grid-cols-[10rem_1fr]">
                      <dt className="font-semibold">{dia}</dt>
                      <dd className="text-[#ffdcd6]">{horas}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex gap-8 font-semibold">
                  <Enlace href="https://www.instagram.com/panaderia.bonpan/?hl=es" className="underline underline-offset-8 decoration-2 decoration-white/50 hover:decoration-white">Instagram</Enlace>
                  <Enlace href="https://www.facebook.com/panaderia.bonpan?locale=es_LA" className="underline underline-offset-8 decoration-2 decoration-white/50 hover:decoration-white">Facebook</Enlace>
                </div>
              </div>
            </div>
            <p className="mt-20 text-sm text-[#ffdcd6]">© {new Date().getFullYear()} Bon Pan, panadería artesanal. Ibagué, Colombia.</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
