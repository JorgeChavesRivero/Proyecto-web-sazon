import RecetaSlot from './RecetaSlot';

export default function DiaCard({ nombre, corto, comidas }) {
  return (
    <article className="planificador-dia-card" aria-label={nombre}>
      <h3 className="planificador-dia-card__titulo">
        <abbr title={nombre}>{corto}</abbr>
      </h3>
      <ul className="planificador-dia-card__comidas">
        {comidas.map((comida) => (
          <RecetaSlot key={comida.clave} tiempo={comida.nombre} receta={comida.receta} />
        ))}
      </ul>
    </article>
  );
}