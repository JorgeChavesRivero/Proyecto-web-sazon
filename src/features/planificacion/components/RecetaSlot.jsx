export default function RecetaSlot({ etiqueta, tiempo, recetas, onAgregar, onQuitar }) {
  const estado = recetas.length ? 'ocupado' : 'vacio';

  return (
    <li className={`planificador-receta-slot planificador-receta-slot--${estado}`}>
      <span className="planificador-receta-slot__tiempo">{tiempo}</span>
      {recetas.length === 0 && <span>Vacío</span>}
      <ul className="planificador-lista">
        {recetas.map((receta) => (
          <li key={receta.indice} className="planificador-chip">
            <span>{receta.nombre}</span>
            <button type="button" aria-label={`Quitar ${receta.nombre}`} onClick={() => onQuitar(receta.indice)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="planificador-btn-agregar" aria-label={`Agregar receta a ${etiqueta}`} onClick={onAgregar}>
        + Agregar
      </button>
    </li>
  );
}