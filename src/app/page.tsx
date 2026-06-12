'use client'
import { useState } from 'react'

const NAV_LINKS = ['Recursos', 'Precios', 'Blog']

const FEATURES = [
  { icon: '⬛', color: '#EDE9FE', iconColor: '#5B21B6', title: 'Plantillas editables', desc: 'Cambia texto, colores y fotos desde el navegador. Sin Photoshop, sin diseñador.' },
  { icon: '▶', color: '#FEF3C7', iconColor: '#D97706', title: 'Vídeos personalizables', desc: 'Añade el logo y fotos de tu iglesia a plantillas de vídeo animadas.' },
  { icon: '◻', color: '#DBEAFE', iconColor: '#1D4ED8', title: 'Fondos para el culto', desc: 'Backgrounds HD para ProPresenter, EasyWorship y OBS. 1080p y 4K.' },
  { icon: '👥', color: '#D1FAE5', iconColor: '#059669', title: 'Hasta 3 usuarios', desc: 'Todo el equipo de comunicaciones con una sola suscripción.' },
  { icon: '📱', color: '#FCE7F3', iconColor: '#BE185D', title: 'App para móvil', desc: 'Accede y descarga recursos desde tu teléfono o tablet.' },
  { icon: '✨', color: '#EDE9FE', iconColor: '#7C3AED', title: 'Nuevo cada semana', desc: 'Recursos frescos cada semana para que tu contenido nunca envejezca.' },
]

const STEPS = [
  { n: '1', title: 'Elige un recurso', desc: 'Explora plantillas, vídeos y fondos organizados por categoría y temporada.' },
  { n: '2', title: 'Personaliza', desc: 'Cambia texto, colores y fotos. Sin salir del navegador.' },
  { n: '3', title: 'Descarga', desc: 'Exporta en alta resolución listo para publicar o proyectar.' },
]

const PLANS = [
  {
    name: 'Starter', price: '9', period: '1 usuario',
    features: ['20 plantillas/mes', '5 vídeos editables', '10 fondos HD', 'Tipografías incluidas'],
    missing: ['App móvil'],
    cta: 'Empezar', featured: false,
  },
  {
    name: 'Church', price: '15', period: '3 usuarios',
    features: ['Plantillas ilimitadas', 'Vídeos ilimitados', 'Fondos ilimitados', 'App móvil incluida', 'Nuevos recursos semanales'],
    missing: [],
    cta: 'Prueba gratis 14 días', featured: true,
  },
  {
    name: 'Network', price: '35', period: '10 usuarios · 3 sedes',
    features: ['Todo lo del Church', 'Branding personalizado', 'Soporte prioritario', 'Gestor de equipo avanzado'],
    missing: [],
    cta: 'Contactar', featured: false,
  },
]

const TESTIMONIALS = [
  { stars: 5, text: 'Antes tardábamos horas diseñando para el domingo. Ahora en 10 minutos tenemos todo listo. The Team cambió nuestra comunicación por completo.', name: 'Carlos M.', church: 'Casa de Fe, Madrid' },
  { text: 'Lo mejor es que nuestro equipo de jóvenes lo usa desde el móvil. No necesitan ordenador ni saber de diseño. Increíble.', name: 'Laura R.', church: 'Centro Familiar, Sevilla', stars: 5 },
  { text: 'Los fondos para las pantallas del culto son espectaculares. Nunca habíamos tenido algo tan profesional con tan poco presupuesto.', name: 'Miguel A.', church: 'Roca Viva, Barcelona', stars: 5 },
  { text: 'Llevamos 3 meses y cada semana hay contenido nuevo. La relación calidad-precio no tiene competencia.', name: 'Ana P.', church: 'Tabernáculo, Valencia', stars: 5 },
]

export default function Home() {
  const [billingAnnual, setBillingAnnual] = useState(false)

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#0D0D0D', color: '#F0EEF8' }}>

      {/* NAV */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '0.5px solid #1e1e1e',
        padding: '0 2rem', height: '60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '3px', width: '24px', height: '24px' }}>
            {['#A78BFA','#7C3AED','#7C3AED','#A78BFA'].map((c,i) => (
              <div key={i} style={{ background: c, borderRadius: '2px' }} />
            ))}
          </div>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '17px', fontWeight: 600, color: '#fff' }}>The Team</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" style={{ fontSize: '14px', color: '#666', textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#ccc')}
              onMouseLeave={e => (e.currentTarget.style.color = '#666')}>{l}</a>
          ))}
          <a href="/dashboard" style={{
            fontSize: '14px', fontWeight: 500, color: '#0D0D0D',
            background: '#A78BFA', padding: '8px 18px', borderRadius: '8px',
            textDecoration: 'none', transition: 'background .2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = '#7C3AED')}
            onMouseLeave={e => (e.currentTarget.style.background = '#A78BFA')}>
            Empezar gratis
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: '#0D0D0D', padding: '7rem 2rem 5rem', textAlign: 'center', borderBottom: '0.5px solid #1a1a1a' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: '#1a1a1a', border: '0.5px solid #2e2e2e',
          borderRadius: '20px', padding: '6px 16px', marginBottom: '2rem',
        }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#A78BFA' }} />
          <span style={{ fontSize: '13px', color: '#888' }}>Multimedia profesional para iglesias</span>
        </div>

        <h1 style={{
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 700, lineHeight: 1.1,
          color: '#fff', maxWidth: '700px', margin: '0 auto 1.25rem',
        }}>
          Todo lo que tu iglesia necesita para{' '}
          <span style={{ color: '#A78BFA' }}>comunicar mejor</span>
        </h1>

        <p style={{ fontSize: '17px', color: '#666', maxWidth: '440px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          Plantillas, vídeos y fondos listos para usar. Sin diseñador. Sin complicaciones. Desde 9 € al mes.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          <a href="/dashboard" style={{
            background: '#7C3AED', color: '#fff', padding: '13px 28px',
            borderRadius: '10px', fontSize: '15px', fontWeight: 500,
            textDecoration: 'none', border: 'none', cursor: 'pointer',
          }}>Prueba gratis 14 días</a>
          <a href="#features" style={{
            background: 'transparent', color: '#888', padding: '13px 28px',
            borderRadius: '10px', fontSize: '15px', border: '0.5px solid #333',
            textDecoration: 'none', cursor: 'pointer',
          }}>Ver recursos</a>
        </div>

        {/* Proof */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
          <div style={{ display: 'flex' }}>
            {['#5B21B6','#1D4ED8','#065F46','#92400E'].map((c, i) => (
              <div key={i} style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: c, border: '2px solid #0D0D0D',
                marginLeft: i === 0 ? 0 : '-10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: 500, color: '#fff',
              }}>
                {['IG','MC','RV','AB'][i]}
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: '#F59E0B', fontSize: '13px', letterSpacing: '1px' }}>★★★★★</div>
            <div style={{ fontSize: '12px', color: '#555' }}>+500 iglesias ya confían en The Team</div>
          </div>
        </div>

        {/* App preview */}
        <div style={{ maxWidth: '680px', margin: '4rem auto 0', background: '#111', border: '0.5px solid #222', borderRadius: '16px', padding: '1rem' }}>
          <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            {['#FF5F57','#FFBD2E','#28CA41'].map((c,i) => <div key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />)}
            <div style={{ flex: 1, background: '#111', borderRadius: '6px', padding: '5px 12px', fontSize: '12px', color: '#444', textAlign: 'center' }}>theteam.app/dashboard</div>
          </div>
          <div style={{ background: '#161616', borderRadius: '10px', display: 'grid', gridTemplateColumns: '180px 1fr', gap: '10px', padding: '1rem', minHeight: '220px' }}>
            <div style={{ background: '#111', borderRadius: '8px', padding: '12px' }}>
              {['Plantillas','Vídeos','Fondos','Tipografías','Elementos'].map((item, i) => (
                <div key={item} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 10px', borderRadius: '6px', marginBottom: '2px',
                  background: i === 0 ? '#1e1535' : 'transparent',
                  color: i === 0 ? '#A78BFA' : '#444', fontSize: '12px',
                }}>
                  <span style={{ fontSize: '13px' }}>{['⬛','▶','◻','T','◇'][i]}</span>
                  {item}
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>Nuevos esta semana</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {[['#1a1035','#A78BFA','Sermón'],['#0c1a0c','#6EE7B7','Alabanza'],['#1a1000','#FDE68A','Evento'],['#0d1520','#93C5FD','Bautismo'],['#130d1a','#D8B4FE','Retiro'],['#1a0a0a','#FCA5A5','Ayuno']].map(([bg,tc,label]) => (
                  <div key={label} style={{ background: bg as string, borderRadius: '8px', aspectRatio: '4/3', display: 'flex', alignItems: 'flex-end', padding: '6px 8px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 500, color: tc as string }}>{label as string}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS BAR */}
      <div style={{ background: '#F8F7F5', padding: '1.75rem 2rem', borderBottom: '0.5px solid #E5E3DE', textAlign: 'center' }}>
        <div style={{ fontSize: '11px', color: '#aaa', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>Iglesias que usan The Team</div>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Vida en Conexión', 'Casa de Oración', 'Centro Familiar', 'Roca Viva', 'Tabernáculo'].map(name => (
            <div key={name} style={{ background: '#EEECE8', borderRadius: '20px', padding: '6px 18px', fontSize: '13px', color: '#888', fontWeight: 500 }}>{name}</div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" style={{ background: '#fff', padding: '5rem 2rem', borderBottom: '0.5px solid #EEECEA' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ background: '#EDE9FE', color: '#5B21B6', fontSize: '12px', padding: '4px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 500 }}>Lo que incluye</div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#0D0D0D', marginBottom: '.5rem' }}>Todo en un solo lugar</h2>
          <p style={{ fontSize: '15px', color: '#888', marginBottom: '2.5rem', maxWidth: '420px', lineHeight: 1.7 }}>Recursos nuevos cada semana. Sin necesitar diseñador. Sin saber de tecnología.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{ border: '0.5px solid #EEECEA', borderRadius: '14px', padding: '1.5rem', background: '#FAFAF8' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', marginBottom: '14px' }}>
                  <span style={{ color: f.iconColor }}>{f.icon}</span>
                </div>
                <div style={{ fontSize: '15px', fontWeight: 500, color: '#0D0D0D', marginBottom: '6px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{f.title}</div>
                <div style={{ fontSize: '13px', color: '#888', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: '#F8F7F5', padding: '5rem 2rem', borderBottom: '0.5px solid #EEECEA' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: '#EDE9FE', color: '#5B21B6', fontSize: '12px', padding: '4px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 500 }}>Cómo funciona</div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#0D0D0D', marginBottom: '.5rem' }}>En tres pasos sencillos</h2>
          <p style={{ fontSize: '15px', color: '#888', marginBottom: '3rem', lineHeight: 1.7 }}>Sin curva de aprendizaje. Cualquier persona del equipo lo usa desde el primer día.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '18px', left: 'calc(33.33% - 10px)', width: 'calc(33.33% + 20px)', height: '1px', background: '#D3D1C7' }} />
            <div style={{ position: 'absolute', top: '18px', left: 'calc(66.66% - 10px)', width: 'calc(33.33% + 10px)', height: '1px', background: '#D3D1C7' }} />
            {STEPS.map(s => (
              <div key={s.n} style={{ padding: '0 1.5rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#5B21B6', color: '#fff', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>{s.n}</div>
                <div style={{ fontSize: '15px', fontWeight: 500, color: '#0D0D0D', marginBottom: '6px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.title}</div>
                <div style={{ fontSize: '13px', color: '#888', lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ background: '#fff', padding: '5rem 2rem', borderBottom: '0.5px solid #EEECEA' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: '#EDE9FE', color: '#5B21B6', fontSize: '12px', padding: '4px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 500 }}>Precios</div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#0D0D0D', marginBottom: '.5rem' }}>Accesible para cualquier iglesia</h2>
          <p style={{ fontSize: '15px', color: '#888', marginBottom: '2rem', lineHeight: 1.7 }}>Sin contratos. Sin sorpresas. Cancela cuando quieras.</p>

          {/* Toggle anual */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: '#F1EFE8', borderRadius: '10px', padding: '6px 16px', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '13px', color: billingAnnual ? '#888' : '#0D0D0D', fontWeight: billingAnnual ? 400 : 500 }}>Mensual</span>
            <div
              onClick={() => setBillingAnnual(!billingAnnual)}
              style={{ width: '40px', height: '22px', borderRadius: '11px', background: billingAnnual ? '#7C3AED' : '#D3D1C7', position: 'relative', cursor: 'pointer', transition: 'background .2s' }}
            >
              <div style={{ position: 'absolute', top: '3px', left: billingAnnual ? '21px' : '3px', width: '16px', height: '16px', borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
            </div>
            <span style={{ fontSize: '13px', color: billingAnnual ? '#0D0D0D' : '#888', fontWeight: billingAnnual ? 500 : 400 }}>
              Anual <span style={{ background: '#D1FAE5', color: '#065F46', fontSize: '11px', padding: '2px 7px', borderRadius: '20px', marginLeft: '4px' }}>-20%</span>
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', textAlign: 'left' }}>
            {PLANS.map(plan => (
              <div key={plan.name} style={{
                border: plan.featured ? '2px solid #7C3AED' : '0.5px solid #EEECEA',
                borderRadius: '14px', padding: '1.5rem', background: '#FAFAF8',
                position: 'relative',
              }}>
                {plan.featured && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#7C3AED', color: '#fff', fontSize: '11px', fontWeight: 500, padding: '3px 14px', borderRadius: '20px', whiteSpace: 'nowrap' }}>
                    Más popular
                  </div>
                )}
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#0D0D0D', marginBottom: '4px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', margin: '8px 0 4px' }}>
                  <span style={{ fontSize: '32px', fontWeight: 700, color: '#0D0D0D', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {billingAnnual ? Math.round(parseInt(plan.price) * 0.8) : plan.price}
                  </span>
                  <span style={{ fontSize: '14px', color: '#888' }}>€/mes</span>
                </div>
                <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '1.25rem' }}>{plan.period}</div>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#555', padding: '5px 0', borderBottom: '0.5px solid #EEECEA' }}>
                    <span style={{ color: '#7C3AED', fontSize: '14px' }}>✓</span> {f}
                  </div>
                ))}
                {plan.missing.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#ccc', padding: '5px 0', borderBottom: '0.5px solid #EEECEA', opacity: 0.4 }}>
                    <span style={{ color: '#ccc', fontSize: '14px' }}>✗</span> {f}
                  </div>
                ))}
                <a href="/dashboard" style={{
                  display: 'block', textAlign: 'center', marginTop: '1.25rem',
                  padding: '11px', borderRadius: '9px', fontSize: '14px', fontWeight: 500,
                  textDecoration: 'none', cursor: 'pointer',
                  background: plan.featured ? '#7C3AED' : 'transparent',
                  color: plan.featured ? '#fff' : '#555',
                  border: plan.featured ? 'none' : '0.5px solid #D3D1C7',
                }}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: '#F8F7F5', padding: '5rem 2rem', borderBottom: '0.5px solid #EEECEA' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: '#EDE9FE', color: '#5B21B6', fontSize: '12px', padding: '4px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 500 }}>Testimonios</div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#0D0D0D', marginBottom: '2.5rem' }}>Lo que dicen las iglesias</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', textAlign: 'left' }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: '#fff', border: '0.5px solid #EEECEA', borderRadius: '14px', padding: '1.5rem' }}>
                <div style={{ color: '#F59E0B', fontSize: '14px', letterSpacing: '2px', marginBottom: '10px' }}>{'★'.repeat(t.stars)}</div>
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.7, marginBottom: '14px' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#EDE9FE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 500, color: '#5B21B6', flexShrink: 0 }}>
                    {t.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#0D0D0D' }}>{t.name}</div>
                    <div style={{ fontSize: '11px', color: '#aaa' }}>{t.church}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ background: '#0D0D0D', padding: '6rem 2rem', textAlign: 'center', borderTop: '0.5px solid #1e1e1e' }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: '#fff', marginBottom: '.75rem', lineHeight: 1.2 }}>
          ¿Listo para hacer <span style={{ color: '#A78BFA' }}>equipo</span>?
        </h2>
        <p style={{ fontSize: '16px', color: '#555', marginBottom: '2rem' }}>Prueba 14 días gratis. Sin tarjeta de crédito.</p>
        <a href="/dashboard" style={{
          display: 'inline-block', background: '#7C3AED', color: '#fff',
          padding: '14px 36px', borderRadius: '10px', fontSize: '16px', fontWeight: 500,
          textDecoration: 'none',
        }}>Empezar ahora — es gratis</a>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0D0D0D', padding: '1.75rem 2rem', borderTop: '0.5px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '2px', width: '16px', height: '16px' }}>
            {['#A78BFA','#7C3AED','#7C3AED','#A78BFA'].map((c,i) => <div key={i} style={{ background: c, borderRadius: '1px' }} />)}
          </div>
          <span style={{ fontSize: '13px', color: '#444' }}>© 2025 The Team · Diseñado para iglesias</span>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacidad','Términos','Contacto'].map(l => <a key={l} href="#" style={{ fontSize: '13px', color: '#444', textDecoration: 'none' }}>{l}</a>)}
        </div>
      </footer>
    </div>
  )
}
