import GloboMoli from '../../../components/GloboMoli';
import Campo from '../Campo';
import { MUESTRAS } from '../contenido';
import { escenaDe } from '../motor';

// Cómo se ve cada muestra en la imagen redonda
const VISTA_PREVIA = {
  celulas: { x: 330, y: 350, a: 10, z: 1, l: 'bgr' },
  hoja: { x: 230, y: 236, a: 10, z: 2, l: 'gr' },
  bacterias: { x: 190, y: 140, a: 40, z: 2, l: 'gr' },
};

/* ETAPA 1 · Elegir una muestra */
export default function Muestras({ progreso }) {
  const habilitadas = progreso.opciones?.muestras?.length ? MUESTRAS.filter((m) => progreso.opciones.muestras.includes(m.id)) : MUESTRAS;
  const logros = progreso.datos.logros || [];

  return (
    <section className="a3-pantalla">
      <header className="a3-titular anim-entrar">
        <span className="etiqueta">Bioimagenología</span>
        <h1>Elegí una muestra</h1>
        <p>Cada una tiene algo que no se ve a simple vista.</p>
      </header>
      <ul className="a3-muestras">
        {habilitadas.map((m, i) => {
          const hechas = new Set(logros.filter((l) => l.m === m.id).map((l) => l.mi)).size;
          return (
            <li key={m.id} className="anim-crecer" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
              <button className="a3-porta" onClick={() => progreso.ir('mision', { muestra: m.id, mision: null })}>
                <Campo escena={escenaDe(m.id)} vista={VISTA_PREVIA[m.id]} tam={200} escala={false} className="a3-porta__imagen" aria-hidden="true" />
                <span className="a3-porta__nombre">{m.nombre}</span>
                <span className="a3-porta__detalle">{m.detalle}</span>
                <span className="etiqueta">
                  {hechas}/{m.misiones.length} casos resueltos
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <GloboMoli texto="Elegí una. La vamos a mirar con un microscopio de fluorescencia." />
    </section>
  );
}
