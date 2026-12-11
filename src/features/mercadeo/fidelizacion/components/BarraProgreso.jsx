export default function BarraProgreso({ actual, meta }) {
  const porcentaje = Math.min((actual / meta) * 100, 100);

  return (
    <div style={{ width: '100%', height: '8px', backgroundColor: '#f3f4f6', borderRadius: '999px', marginBottom: '12px', overflow: 'hidden' }}>
      <div style={{ width: `${porcentaje}%`, height: '100%', backgroundColor: '#65a30d', borderRadius: '999px', transition: 'width 0.3s ease' }}></div>
    </div>
  );
}