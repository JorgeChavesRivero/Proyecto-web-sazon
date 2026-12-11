import { usePuntosUsuario } from '../hooks/usePuntosUsuario.jsx';
import BarraProgreso from './BarraProgreso';

export default function PuntosCard() {
  const { puntos, nivel, puntosSiguienteNivel } = usePuntosUsuario();

  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      padding: '24px', 
      borderRadius: '16px', 
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)', 
      width: '100%',
      maxWidth: '340px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      border: '1px solid #f0f0f0'
    }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{ color: '#4b5563', fontSize: '15px', fontWeight: '500' }}>Mis puntos</span>
        <span style={{ 
          backgroundColor: '#65a30d', 
          color: 'white', 
          padding: '6px 14px', 
          borderRadius: '24px', 
          fontWeight: '600', 
          fontSize: '13px',
          letterSpacing: '0.5px'
        }}>
          Nivel {nivel}
        </span>
      </div>
      
      <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#111827', margin: '0 0 20px 0', letterSpacing: '-1px' }}>
        {puntos.toLocaleString('es-ES')}
      </h2>

      <BarraProgreso actual={puntos} meta={puntosSiguienteNivel} />
      
      <p style={{ fontSize: '13px', color: '#6b7280', margin: 0, fontWeight: '500' }}>
        Te faltan <strong style={{ color: '#111827' }}>{puntosSiguienteNivel - puntos}</strong> puntos para el siguiente nivel
      </p>
    </div>
  );
}