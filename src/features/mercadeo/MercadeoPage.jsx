import { useState } from 'react'

// ===== IMPORTS · Bloque 1: Mis puntos (Andrés Felipe) =====
import { FidelizacionProvider } from './fidelizacion/hooks/UsePuntosUsuario.jsx';
import PuntosCard from './fidelizacion/components/PuntosCard.jsx';

// ===== IMPORTS · Bloque 2: Campañas (Jorge Chaves) =====
import { CampanasLista } from '@/features/mercadeo/campana'

// ===== IMPORTS · Bloque 3: Recompensas (José Javier) =====
// (agrega aquí solo tus imports)
import CatalogoRecompensas from './components/CatalogoRecompensas'

// ===== IMPORTS · Bloque 4: Cupones (Julian Obando) =====
import CuponActivoCard from './components/CuponActivoCard/CuponActivoCard'
import CuponFormulario from './components/CuponFormulario/CuponFormulario'
import CuponValidador from './components/CuponValidador/CuponValidador'

import styles from './MercadeoPage.module.css'
import CatalogoRecompensas from './components/CatalogoRecompensas'

function MercadeoPage() {
  // ===== ESTADO · Bloque 1: Mis puntos (Andrés Felipe) =====
  // (agrega aquí solo tu estado o hooks)
  
  // ===== ESTADO · Bloque 3: Recompensas (José Javier) =====
  // (agrega aquí solo tu estado o hooks)

  // ===== ESTADO · Bloque 4: Cupones (Julian Obando) =====
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [estadoValidacion, setEstadoValidacion] = useState(null)

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Promociones</p>
        <h1>Mercadeo y Cupones</h1>
        <p>Aplica cupones promocionales y consulta su vigencia.</p>
      </header>

      {/* ===== BLOQUE 1: Mis puntos (Andrés Felipe) ===== */}
      <FidelizacionProvider>
        <PuntosCard />
      </FidelizacionProvider>

      {/* ===== BLOQUE 2: Campañas (Jorge Chaves) ===== */}
      <CampanasLista />

      {/* ===== BLOQUE 3: Recompensas (José Javier) ===== */}
      {/* (agrega aquí solo tu componente) */}
      <CatalogoRecompensas />

      {/* ===== BLOQUE 4: Cupones (Julian Obando) ===== */}
      <CuponActivoCard
        cuponExterno={cuponAplicado}
        estadoValidacion={estadoValidacion}
      />
      <CuponFormulario
        onCuponAplicado={(cupon) => {
          setCuponAplicado(cupon)
          setEstadoValidacion(null)
        }}
      />
      <CuponValidador onResultadoValidacion={setEstadoValidacion} />
    </section>
  );
}

export default MercadeoPage;
