export default function RecetaSlot({ tiempo, receta }) {
  const estado = receta ? 'ocupado' : 'vacio';

  return (
    <li className={`planificador-receta-slot planificador-receta-slot--${estado}`}>
      <span className="planificador-receta-slot__tiempo">{tiempo}</span>
      <span className="planificador-receta-slot__nombre">
        {receta ? receta.nombre : 'Vacío'}
      </span>
    </li>
  );
}