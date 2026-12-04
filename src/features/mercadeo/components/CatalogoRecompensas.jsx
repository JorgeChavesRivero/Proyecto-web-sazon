import { useRecompensas } from '../hooks/useRecompensas';
import RecompensaCard from './RecompensaCard';
import styles from './CatalogoRecompensas.module.css';

function CatalogoRecompensas() {
  const { recompensas, cargando, error } = useRecompensas();

  if (cargando) {
    return (
      <p role="status" className={styles['mercadeo-catalogo-estado']}>
        Cargando recompensas…
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className={styles['mercadeo-catalogo-estado']}>
        {error}
      </p>
    );
  }

  return (
    <section className={styles['mercadeo-catalogo']} aria-labelledby="titulo-catalogo">
      <h2 id="titulo-catalogo">Catálogo de recompensas</h2>
      <div className={styles['mercadeo-catalogo-grid']}>
        {recompensas.map((recompensa) => (
          <RecompensaCard key={recompensa.id} recompensa={recompensa} />
        ))}
      </div>
    </section>
  );
}

export default CatalogoRecompensas;