import { useState } from 'react'

// ===== IMPORTS · Bloque 1: Mis puntos (Andrés Felipe) =====
import { FidelizacionProvider } from './fidelizacion/hooks/UsePuntosUsuario.jsx';
import PuntosCard from './fidelizacion/components/PuntosCard.jsx';

// ===== IMPORTS · Bloque 2: Campañas (Jorge Chaves) =====
import { CampanasLista } from '@/features/mercadeo/campana'

// ===== IMPORTS · Bloque 3: Recompensas (José Javier) =====
// (agrega aquí solo tus imports)

// ===== IMPORTS · Bloque 4: Cupones (Julian Obando) =====
import CuponActivoCard from './Cupones/CuponActivoCard/CuponActivoCard'
import CuponFormulario from './Cupones/CuponFormulario/CuponFormulario'
import CuponValidador from './Cupones/CuponValidador/CuponValidador'

import styles from './MercadeoPage.module.css'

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

      {/* ===== FILA SUPERIOR: Mis puntos + Consultar vigencia + Aplicar cupón + Cupón aplicado ===== */}
      <div className={styles.filaSuperior}>
        <FidelizacionProvider>
          <PuntosCard />
        </FidelizacionProvider>

        <div className={styles.validadorCompacto}>
          <CuponValidador onResultadoValidacion={setEstadoValidacion} />
        </div>

        <div className={styles.cuponFormCompacto}>
          <CuponFormulario
            onCuponAplicado={(cupon) => {
              setCuponAplicado(cupon)
              setEstadoValidacion(null)
            }}
          />
        </div>

        <div className={styles.cuponActivoCompacto}>
          <CuponActivoCard
            cuponExterno={cuponAplicado}
            estadoValidacion={estadoValidacion}
          />
        </div>
      </div>

      {/* ===== BLOQUE 2: Campañas (Jorge Chaves) ===== */}
      <CampanasLista />

      {/* ===== BLOQUE 3: Recompensas (José Javier) ===== */}
      {/* (agrega aquí solo tu componente) */}
    </section>
  );
}

export default MercadeoPage;