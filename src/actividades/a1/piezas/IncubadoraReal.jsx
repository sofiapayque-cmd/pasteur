/*
  INCUBADORA "DE VERDAD": un gabinete de laboratorio con puerta de vidrio,
  estante para la placa y pantalla digital con los grados. Es solo para mirar:
  la temperatura se elige en Cultivo.jsx, entre las tres de laboratorio.js.

  - grados: número (null = apagada, muestra "--")
  - color: el tinte de la luz de adentro, según la temperatura
*/
export default function IncubadoraReal({ grados, color, encendida = false, children }) {
  return (
    <div className={`a1-inc ${encendida ? 'a1-inc--encendida' : ''}`} style={{ '--tinte': color || '#D4DCF7' }}>
      <div className="a1-inc__gabinete">
        <div className="a1-inc__cabeza">
          <span className="a1-inc__marca">INCUBADORA</span>
          <div className="a1-inc__pantalla" aria-live="polite">
            <span className="a1-inc__digitos">{grados ?? '--'}</span>
            <span className="a1-inc__unidad">°C</span>
          </div>
          <span className="a1-inc__led" aria-hidden="true" />
        </div>
        <div className="a1-inc__puerta">
          <div className="a1-inc__vidrio">
            <div className="a1-inc__estante">{children}</div>
            <span className="a1-inc__reflejo" aria-hidden="true" />
          </div>
          <span className="a1-inc__manija" aria-hidden="true" />
        </div>
        <div className="a1-inc__patas" aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
