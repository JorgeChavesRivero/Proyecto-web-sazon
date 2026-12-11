import { useEffect, useState } from 'react'
import { mercadeoService } from '../../services/mercadeoService'
import styles from './CuponActivoCard.module.css'

export default function CuponActivoCard({ cuponExterno, estadoValidacion }) {
  const [cupon, setCupon] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarCuponActivo() {
      try {
        const data = await mercadeoService.obtenerCuponActivo()
        if (activo) setCupon(data)
      } catch (err) {
        if (activo) setError(err?.message || 'No se pudo cargar el cupón activo.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarCuponActivo()
    return () => {
      activo = false
    }
  }, [])

  if (cargando && !cuponExterno) {
    return (
      <article className="mercadeo-cupon-card" aria-busy="true">
        <p className={styles.meta}>Cargando cupón aplicado…</p>
      </article>
    )
  }

  if (error && !cuponExterno) {
    return (
      <article className="mercadeo-cupon-card mercadeo-cupon-invalido" role="alert">
        <p className={styles.errorTexto}>{error}</p>
      </article>
    )
  }

  const cuponActual = cuponExterno || cupon

  if (!cuponActual) {
    return (
      <article className="mercadeo-cupon-card">
        <p className={styles.meta}>No hay un cupón aplicado actualmente.</p>
      </article>
    )
  }

  const validacionDelCupon =
    estadoValidacion?.codigoCupon === cuponActual.codigoCupon ? estadoValidacion : null
  const esValido =
    typeof validacionDelCupon?.vigente === 'boolean'
      ? validacionDelCupon.vigente
      : Boolean(cuponActual.vigente)
  const etiquetaEstado =
    validacionDelCupon?.estado || cuponActual.estado || (esValido ? 'Válido' : 'Expirado')

  return (
    <article className={`mercadeo-cupon-card ${esValido ? 'mercadeo-cupon-valido' : 'mercadeo-cupon-invalido'}`}>
      <div className={styles.header}>
        <span className={styles.etiqueta}>Cupón aplicado:</span>
        <strong className={styles.codigo}>{cuponActual.codigoCupon}</strong>
        <span className={styles.badge}>{etiquetaEstado}</span>
      </div>
      <p className={styles.descripcion}>{cuponActual.descripcion}</p>
    </article>
  )
}
