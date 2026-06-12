'use client'
import { useState } from 'react'

const CATEGORIES = ['Todos', 'Domingo', 'Alabanza', 'Eventos', 'Jóvenes', 'Ayuno', 'Bautismo', 'Navidad']

const TEMPLATES = [
  { id: 1, label: 'Sermón', bg: '#1a1035', tc: '#A78BFA', cat: 'Domingo', isNew: true, type: 'plantilla' },
  { id: 2, label: 'Alabanza', bg: '#0c1a0c', tc: '#6EE7B7', cat: 'Alabanza', isNew: false, type: 'plantilla' },
  { id: 3, label: 'Evento', bg: '#1a1000', tc: '#FDE68A', cat: 'Eventos', isNew: true, type: 'plantilla' },
  { id: 4, label: 'Bautismo', bg: '#0d1520', tc: '#93C5FD', cat: 'Bautismo', isNew: false, type: 'video' },
  { id: 5, label: 'Retiro', bg: '#130d1a', tc: '#D8B4FE', cat: 'Jóvenes', isNew: true, type: 'plantilla' },
  { id: 6, label: 'Ayuno', bg: '#1a0a0a', tc: '#FCA5A5', cat: 'Ayuno', isNew: false, type: 'plantilla' },
  { id: 7, label: 'Domingo', bg: '#0a1a15', tc: '#6EE7B7', cat: 'Domingo', isNew: false, type: 'fondo' },
  { id: 8, label: 'Jóvenes', bg: '#1a0d00', tc: '#FCD34D', cat: 'Jóvenes', isNew: true, type: 'video' },
  { id: 9, label: 'Navidad', bg: '#1a0a0a', tc: '#FCA5A5', cat: 'Navidad', isNew: true, type: 'fondo' },
  { id: 10, label: 'Oración', bg: '#0d1035', tc: '#C4B5FD', cat: 'Domingo', isNew: false, type: 'plantilla' },
  { id: 11, label: 'Alabanza 2', bg: '#001a0a', tc: '#A7F3D0', cat: 'Alabanza', isNew: false, type: 'plantilla' },
  { id: 12, label: 'Boda', bg: '#1a1510', tc: '#FDE68A', cat: 'Eventos', isNew: true, type: 'video' },
]

const SECTIONS = [
  { id: 'plantillas', label: 'Plantillas', icon: '⬛' },
  { id: 'videos', label: 'Vídeos', icon: '▶' },
  { id: 'fondos', label: 'Fondos', icon: '◻' },
  { id: 'tipografias', label: 'Tipografías', icon: 'T' },
  { id: 'elementos', label: 'Elementos', icon: '◇' },
]

const TYPE_LABELS: Record<string, string> = { plantilla: 'Plantilla', video: 'Vídeo', fondo: 'Fondo' }

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('plantillas')
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState<number[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null)

  const filtered = TEMPLATES.filter(t => {
    const matchSection = activeSection === 'plantillas' ? true : t.type === activeSection.slice(0, -1)
    const matchCat = activeCategory === 'Todos' || t.cat === activeCategory
    const matchSearch = t.label.toLowerCase().includes(search.toLowerCase())
    return matchSection && matchCat && matchSearch
  })

  const toggleSaved = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0D0D0D', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>

      {/* SIDEBAR */}
      <aside style={{ width: '220px', background: '#0D0D0D', borderRight: '0.5px solid #1e1e1e', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: '1.25rem 1.25rem 1rem', borderBottom: '0.5px solid #1e1e1e' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '3px', width: '22px', height: '22px' }}>
              {['#A78BFA','#7C3AED','#7C3AED','#A78BFA'].map((c,i) => <div key={i} style={{ background: c, borderRadius: '2px' }} />)}
            </div>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '15px', fontWeight: 600, color: '#fff' }}>The Team</span>
          </div>
        </div>

        {/* Church pill */}
        <div style={{ padding: '.75rem 1.25rem', borderBottom: '0.5px solid #1e1e1e' }}>
          <div style={{ background: '#1a1a1a', borderRadius: '8px', padding: '8px 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#1e1535', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 600, color: '#A78BFA', flexShrink: 0 }}>VeC</div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 500, color: '#ccc' }}>Vida en Conexión</div>
              <div style={{ fontSize: '10px', color: '#555' }}>Plan Church</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '.75rem .75rem', flex: 1 }}>
          <div style={{ fontSize: '10px', fontWeight: 500, color: '#444', letterSpacing: '.08em', textTransform: 'uppercase', padding: '0 .5rem', marginBottom: '.5rem' }}>Recursos</div>
          {SECTIONS.map(s => (
            <div key={s.id} onClick={() => setActiveSection(s.id)} style={{
              display: 'flex', alignItems: 'center', gap: '9px',
              padding: '8px 10px', borderRadius: '7px', marginBottom: '2px',
              cursor: 'pointer', transition: 'background .15s',
              background: activeSection === s.id ? '#1e1535' : 'transparent',
              color: activeSection === s.id ? '#A78BFA' : '#555',
              fontSize: '13px',
            }}>
              <span style={{ fontSize: '14px', width: '16px', textAlign: 'center' }}>{s.icon}</span>
              {s.label}
            </div>
          ))}

          <div style={{ fontSize: '10px', fontWeight: 500, color: '#444', letterSpacing: '.08em', textTransform: 'uppercase', padding: '0 .5rem', margin: '1rem 0 .5rem' }}>Mi cuenta</div>
          {[['👥','Equipo'],['⬇','Mis descargas'],['⚙','Ajustes']].map(([icon, label]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '8px 10px', borderRadius: '7px', marginBottom: '2px', cursor: 'pointer', color: '#555', fontSize: '13px' }}>
              <span style={{ fontSize: '14px', width: '16px', textAlign: 'center' }}>{icon}</span>
              {label}
            </div>
          ))}
        </nav>

        {/* Plan badge */}
        <div style={{ padding: '1rem 1.25rem', borderTop: '0.5px solid #1e1e1e' }}>
          <div style={{ background: '#1e1535', borderRadius: '8px', padding: '10px 12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 500, color: '#A78BFA', marginBottom: '4px' }}>Plan Church activo</div>
            <div style={{ fontSize: '10px', color: '#555', marginBottom: '8px' }}>3 usuarios · Ilimitado</div>
            <div style={{ background: '#7C3AED', borderRadius: '6px', padding: '5px', textAlign: 'center', fontSize: '11px', color: '#fff', cursor: 'pointer' }}>Gestionar plan</div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Top bar */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '0.5px solid #1e1e1e', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1, background: '#1a1a1a', borderRadius: '8px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#444', fontSize: '15px' }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar recursos..."
              style={{ background: 'transparent', border: 'none', outline: 'none', color: '#ccc', fontSize: '13px', flex: 1, fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ background: '#1a1a1a', borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: '#666', cursor: 'pointer' }}>🔔</div>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: '#1e1535', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 600, color: '#A78BFA', cursor: 'pointer' }}>E</div>
          </div>
        </div>

        {/* Section header */}
        <div style={{ padding: '1.25rem 1.5rem .75rem', borderBottom: '0.5px solid #1e1e1e' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '20px', fontWeight: 700, color: '#fff' }}>
              {SECTIONS.find(s => s.id === activeSection)?.label}
            </h1>
            <span style={{ fontSize: '12px', color: '#444' }}>{filtered.length} recursos</span>
          </div>
          {/* Categories */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <div key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 500,
                cursor: 'pointer', transition: 'all .15s',
                background: activeCategory === cat ? '#7C3AED' : '#1a1a1a',
                color: activeCategory === cat ? '#fff' : '#555',
                border: activeCategory === cat ? 'none' : '0.5px solid #2a2a2a',
              }}>{cat}</div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#444' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
              <div style={{ fontSize: '15px' }}>No hay recursos para esta búsqueda</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
              {filtered.map(t => (
                <div key={t.id} onClick={() => setSelectedTemplate(t.id)} style={{ cursor: 'pointer', position: 'relative', borderRadius: '10px', overflow: 'hidden', border: '0.5px solid #2a2a2a', transition: 'transform .15s, border-color .15s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.02)'; (e.currentTarget as HTMLDivElement).style.borderColor = '#7C3AED' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLDivElement).style.borderColor = '#2a2a2a' }}>
                  {/* Card image */}
                  <div style={{ background: t.bg, aspectRatio: '4/3', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '12px' }}>
                    {t.isNew && (
                      <div style={{ position: 'absolute', top: '7px', left: '7px', background: '#F59E0B', borderRadius: '4px', fontSize: '9px', fontWeight: 600, color: '#0D0D0D', padding: '2px 6px' }}>NUEVO</div>
                    )}
                    <button onClick={e => toggleSaved(t.id, e)} style={{
                      position: 'absolute', top: '7px', right: '7px',
                      width: '26px', height: '26px', borderRadius: '50%',
                      background: saved.includes(t.id) ? '#7C3AED' : 'rgba(0,0,0,.5)',
                      border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px',
                    }}>
                      {saved.includes(t.id) ? '♥' : '♡'}
                    </button>
                    <span style={{ fontSize: '13px', fontWeight: 500, color: t.tc }}>{t.label}</span>
                  </div>
                  {/* Card footer */}
                  <div style={{ background: '#111', padding: '8px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: '#ccc' }}>{t.label}</span>
                    <span style={{ fontSize: '10px', color: '#444', background: '#1a1a1a', padding: '2px 6px', borderRadius: '4px' }}>{TYPE_LABELS[t.type]}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* EDITOR PANEL — slide in when template selected */}
      {selectedTemplate && (() => {
        const t = TEMPLATES.find(x => x.id === selectedTemplate)!
        return (
          <aside style={{ width: '320px', background: '#0D0D0D', borderLeft: '0.5px solid #1e1e1e', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            {/* Header */}
            <div style={{ padding: '1rem 1.25rem', borderBottom: '0.5px solid #1e1e1e', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button onClick={() => setSelectedTemplate(null)} style={{ background: '#1a1a1a', border: 'none', color: '#888', borderRadius: '6px', padding: '5px 8px', cursor: 'pointer', fontSize: '14px' }}>←</button>
              <span style={{ fontSize: '14px', fontWeight: 500, color: '#ccc', flex: 1 }}>Editar — {t.label}</span>
              <button style={{ background: '#7C3AED', border: 'none', color: '#fff', borderRadius: '6px', padding: '5px 12px', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}>Guardar</button>
            </div>

            {/* Canvas preview */}
            <div style={{ padding: '1rem 1.25rem', borderBottom: '0.5px solid #1e1e1e' }}>
              <div style={{ background: t.bg, borderRadius: '10px', aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px', position: 'relative' }}>
                <span style={{ fontSize: '16px', fontWeight: 600, color: t.tc, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{t.label}</span>
                <span style={{ fontSize: '11px', color: '#555' }}>Iglesia · The Team</span>
                <div style={{ position: 'absolute', bottom: '8px', right: '10px', fontSize: '9px', color: '#333' }}>theteam.app</div>
              </div>
            </div>

            {/* Tool tabs */}
            <div style={{ display: 'flex', borderBottom: '0.5px solid #1e1e1e' }}>
              {[['T','Texto'],['🎨','Color'],['📷','Foto'],['⬛','Layout']].map(([icon, label], i) => (
                <div key={label} style={{ flex: 1, padding: '9px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', cursor: 'pointer', borderBottom: i === 0 ? '2px solid #7C3AED' : '2px solid transparent' }}>
                  <span style={{ fontSize: '14px', color: i === 0 ? '#A78BFA' : '#444' }}>{icon}</span>
                  <span style={{ fontSize: '9px', color: i === 0 ? '#A78BFA' : '#444' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Editable fields */}
            <div style={{ flex: 1, padding: '1rem 1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '5px' }}>Título principal</label>
                <input defaultValue={t.label} style={{ width: '100%', background: '#1a1a1a', border: '0.5px solid #2a2a2a', borderRadius: '7px', padding: '8px 10px', color: '#ccc', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '5px' }}>Nombre de la iglesia</label>
                <input defaultValue="Vida en Conexión" style={{ width: '100%', background: '#1a1a1a', border: '0.5px solid #2a2a2a', borderRadius: '7px', padding: '8px 10px', color: '#ccc', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '5px' }}>Fecha / subtítulo</label>
                <input defaultValue="Domingo, 15 de junio" style={{ width: '100%', background: '#1a1a1a', border: '0.5px solid #2a2a2a', borderRadius: '7px', padding: '8px 10px', color: '#ccc', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '8px' }}>Color de acento</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['#A78BFA','#7C3AED','#F59E0B','#6EE7B7','#93C5FD','#FCA5A5','#FDE68A','#fff'].map(c => (
                    <div key={c} style={{ width: '24px', height: '24px', borderRadius: '50%', background: c, cursor: 'pointer', border: c === t.tc ? '2px solid #fff' : '2px solid transparent', transition: 'transform .15s' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '5px' }}>Foto de fondo (opcional)</label>
                <div style={{ background: '#1a1a1a', border: '0.5px dashed #2a2a2a', borderRadius: '7px', padding: '20px', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '20px', marginBottom: '4px' }}>📷</div>
                  <div style={{ fontSize: '11px', color: '#444' }}>Arrastra o haz clic para subir</div>
                </div>
              </div>
            </div>

            {/* Export */}
            <div style={{ padding: '1rem 1.25rem', borderTop: '0.5px solid #1e1e1e', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button style={{ width: '100%', background: '#7C3AED', border: 'none', color: '#fff', borderRadius: '8px', padding: '11px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>
                ⬇ Descargar PNG (alta resolución)
              </button>
              <button style={{ width: '100%', background: 'transparent', border: '0.5px solid #2a2a2a', color: '#555', borderRadius: '8px', padding: '9px', fontSize: '12px', cursor: 'pointer' }}>
                Compartir enlace
              </button>
            </div>
          </aside>
        )
      })()}
    </div>
  )
}
