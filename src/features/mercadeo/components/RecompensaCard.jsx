import styles from './RecompensaCard.module.css';

function RecompensaCard({ recompensa }) {
  const { nombre, descripcion, costoPuntos, imagen } = recompensa;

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
      </div>
    </article>
  );
}

export default RecompensaCard;