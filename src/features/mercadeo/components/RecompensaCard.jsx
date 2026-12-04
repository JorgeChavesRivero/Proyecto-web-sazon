import { tieneSaldoSuficiente } from '../utils/tieneSaldoSuficiente';
import styles from './RecompensaCard.module.css';

function RecompensaCard({ recompensa, saldo }) {
  const { nombre, descripcion, costoPuntos, imagen } = recompensa;
  const puedeCanjear = tieneSaldoSuficiente(saldo, costoPuntos);

  return (
    <article className={styles['mercadeo-recompensa-card']}>
      <img
        className={styles['mercadeo-recompensa-imagen']}
        src={imagen}
        alt={nombre}
        loading="lazy"
      />
      <div className={styles['mercadeo-recompensa-cuerpo']}>
        <h3 className={styles['mercadeo-recompensa-titulo']}>{nombre}</h3>
        <p className={styles['mercadeo-recompensa-descripcion']}>{descripcion}</p>
        <p className={styles['mercadeo-recompensa-costo']}>
          {costoPuntos.toLocaleString('es-CO')} puntos
        </p>

        <button
          type="button"
          disabled={!puedeCanjear}
          className={
            puedeCanjear
              ? styles['mercadeo-btn-canjeable']
              : styles['mercadeo-btn-bloqueado']
          }
        >
          Canjear
        </button>

        {!puedeCanjear && (
          <p role="alert" className={styles['mercadeo-recompensa-aviso']}>
            Saldo insuficiente: te faltan {(costoPuntos - saldo).toLocaleString('es-CO')} puntos.
          </p>
        )}
      </div>
    </article>
  );
}

export default RecompensaCard;