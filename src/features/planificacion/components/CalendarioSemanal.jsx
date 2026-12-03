import DiaCard from './DiaCard';
import '../styles/Planificador.css';

export default function CalendarioSemanal({ semana, dias }) {
  return (
    <section className="planificador-calendario" aria-labelledby="planificador-titulo">
      <h2 id="planificador-titulo">Semana {semana}</h2>
      <div className="planificador-calendario__grid">
        {dias.map((dia) => (
          <DiaCard
            key={dia.clave}
            nombre={dia.nombre}
            corto={dia.corto}
            comidas={dia.comidas}
          />
        ))}
      </div>
    </section>
  );
}