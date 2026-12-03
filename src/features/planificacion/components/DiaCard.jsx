import RecetaSlot from './RecetaSlot';

export default function DiaCard({ dia, onSeleccionar, onQuitar }) {
  return (
    <article className="planificador-dia-card" aria-label={dia.nombre}>
      <h3 className="planificador-dia-card__titulo">
        <abbr title={dia.nombre}>{dia.corto}</abbr>
      </h3>
      <ul className="planificador-lista">
        {dia.comidas.map((comida) => {
          const etiqueta = `${comida.nombre} del ${dia.nombre}`;
          return (
            <RecetaSlot
              key={comida.clave}
              etiqueta={etiqueta}
              tiempo={comida.nombre}
              recetas={comida.recetas}
              onAgregar={() => onSeleccionar({ dia: dia.clave, tiempoComida: comida.clave, etiqueta })}
              onQuitar={onQuitar}
            />
          );
        })}
      </ul>
    </article>
  );
}