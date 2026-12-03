import { useState } from 'react';
import DiaCard from './DiaCard';
import PanelRecetas from './PanelRecetas';
import ResumenPlan from './ResumenPlan';

export default function CalendarioSemanal({ plan, dias, recetas, onAgregar, onQuitar, onVaciar, onCrear }) {
  const [destino, setDestino] = useState(null);

  const elegirReceta = (idReceta) => {
    onAgregar({ dia: destino.dia, tiempoComida: destino.tiempoComida, idReceta });
    setDestino(null);
  };

  return (
    <section className="planificador-bloque" aria-labelledby="calendario-titulo">
      <header className="planificador-encabezado">
        <h2 id="calendario-titulo">Semana {plan.semana}: {plan.nombre}</h2>
        <div className="planificador-acciones">
          <button type="button" className="planificador-btn" onClick={onCrear}>
            Crear plan semanal
          </button>
          <button type="button" className="planificador-btn planificador-btn--secundario" onClick={onVaciar}>
            Vaciar semana
          </button>
        </div>
      </header>
      <ResumenPlan dias={dias} />
      <div className="planificador-workspace">
        <div className="planificador-calendario__grid">
          {dias.map((dia) => (
            <DiaCard key={dia.clave} dia={dia} onSeleccionar={setDestino} onQuitar={onQuitar} />
          ))}
        </div>
        <PanelRecetas recetas={recetas} destino={destino} onElegir={elegirReceta} />
      </div>
    </section>
  );
}