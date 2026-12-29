import { useState } from 'react';
import GloboMoli from '../../../components/GloboMoli';
import { ambientePorId } from '../datos';
import { temperaturaPorId } from '../laboratorio';
import { Cabeza } from '../piezas/comunes';
import Placa, { PlacaVidrio } from '../piezas/Placa';
import { Tubo, Mechero } from '../piezas/Instrumentos';
import { colorMuestra } from './Muestra';

function Icono({ tipo }) {
  const comun = { width: 44, height: 44, viewBox: '0 0 48 48', 'aria-hidden': true };
  if (tipo === 'comparar')
    return (
      <svg {...comun}>
        <circle cx="15" cy="24" r="11" fill="#F3E2B3" stroke="#2F4A85" strokeWidth="2.5" />
        <circle cx="33" cy="24" r="11" fill="#F3E2B3" stroke="#2F4A85" strokeWidth="2.5" />
        <circle cx="13" cy="21" r="2.5" fill="#F2B13B" />
        <circle cx="35" cy="27" r="3" fill="#F4A6BD" />
      </svg>
    );
  return (
    <svg {...comun}>
      <circle cx="24" cy="24" r="19" fill="#F3E2B3" stroke="#2F4A85" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="10" fill="#FBF9F1" />
      <circle cx="24" cy="24" r="4.5" fill="#fff" stroke="#7272EE" strokeWidth="2" />
    </svg>
  );
}

function Accion({ icono, titulo, onClick }) {
  return (
    <button type="button" className="a1-accion" onClick={onClick}>
      <span className="a1-accion__icono">
        <Icono tipo={icono} />
      </span>
      <b>{titulo}</b>
    </button>
  );
}

// Los tubos van de a cuatro por gradilla
const POR_GRADILLA = 4;
const MAX_PLACAS = 8;

/*
  4 · MESA: el centro del laboratorio, dibujado como una mesa de verdad.
  A la izquierda los tubos, en el medio la placa donde se hace el experimento
  y a la derecha las placas que ya crecieron. Abajo, en el frente de la mesa,
  aparece lo que se puede hacer con esas placas.
*/
export default function Mesa({ progreso }) {
  const muestras = progreso.datos.muestras || [];
  const cultivos = progreso.datos.cultivos || [];
  const cultivada = (m) => cultivos.some((c) => c.muestra === m.id);
  const primeraSin = muestras.find((m) => !cultivada(m));
  const [sel, setSel] = useState(primeraSin?.id || muestras[muestras.length - 1]?.id);
  const seleccionada = muestras.find((m) => m.id === sel);
  const limpias = cultivos.filter((c) => !c.contaminada);
  const elegido = seleccionada ? ambientePorId(seleccionada.ambiente) : null;
  const llena = cultivos.length >= MAX_PLACAS;
  const gradillas = [];
  for (let i = 0; i < Math.max(1, muestras.length); i += POR_GRADILLA) gradillas.push(muestras.slice(i, i + POR_GRADILLA));
  const yaAntibioticos = (progreso.datos.antibioticos || []).length > 0;

  let moli = '¡Bienvenido al laboratorio! Elegí qué hacer.';
  let animo = 'feliz';
  if (!muestras.length) {
    moli = 'Todavía no hay tubos. ¡Vamos a buscar muestras!';
    animo = 'piensa';
  } else if (!cultivos.length) {
    moli = `Tenés ${muestras.length === 1 ? 'una muestra' : `${muestras.length} muestras`}. ¿Vemos qué crece si la cultivamos?`;
    animo = 'piensa';
  } else if (cultivos.length === 1) {
    moli = 'Con dos placas vas a poder comparar. ¿Otra muestra, u otra temperatura?';
  } else if (!yaAntibioticos) {
    moli = '¡Ya podés comparar placas y probar antibióticos!';
    animo = 'eureka';
  }

  return (
    <section className="a1-mesa">
      <Cabeza
        etiqueta="Laboratorio"
        titulo="Tu mesa de laboratorio"
        extra={
          muestras.length > 0 && (
            <button className="btn btn--claro a1-btn-fin" onClick={() => progreso.ir('conclusiones')}>
              Terminar y ver mi cuaderno
            </button>
          )
        }
      >
        {muestras.length > 1 ? 'Elegí un tubo y tocá la placa del medio.' : muestras.length ? 'Tocá la placa para cultivar tu muestra.' : 'Primero hay que buscar una muestra.'}
      </Cabeza>

      <div className="a1-mesa__mueble">
        <div className="a1-mesa__tablero">
          <div className="a1-mesa__muestras">
            <div role="radiogroup" aria-label="Tus muestras" className={gradillas.length > 1 ? 'a1-mesa__gradillas a1-mesa__gradillas--dos' : 'a1-mesa__gradillas'}>
              {gradillas.map((tubos, g) => (
                <div key={g} className="a1-gradilla">
                  {tubos.map((m) => {
                    const a = ambientePorId(m.ambiente);
                    if (!a) return null;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        role="radio"
                        aria-checked={sel === m.id}
                        aria-label={`${a.nombre}${cultivada(m) ? ', ya cultivada' : ''}`}
                        className={`a1-gradilla__tubo ${sel === m.id ? 'a1-gradilla__tubo--sel' : ''}`}
                        onClick={() => setSel(m.id)}
                      >
                        <Tubo alto={150} color={colorMuestra(a)} tapa={a.color} codigo={a.codigo} />
                        <span className="a1-gradilla__nombre">{a.nombre}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <button type="button" className="btn btn--claro a1-btn-chico" onClick={() => progreso.ir('paisaje')}>
              Buscar otra muestra
            </button>
          </div>

          <button
            type="button"
            className="a1-mesa__lugar"
            disabled={!elegido || llena}
            onClick={() => progreso.ir('cultivo', { cultivando: seleccionada.id })}
          >
            <PlacaVidrio tamano={230} etiqueta="Placa vacía" />
            <span className="a1-mesa__sembrar">
              {llena ? 'La mesa está llena' : elegido ? 'Cultivar acá' : 'Primero, una muestra'}
              {elegido && !llena && <small>{elegido.nombre}</small>}
            </span>
          </button>

          <div className="a1-mesa__hechas">
            {cultivos.length ? (
              <ul aria-label="Tus placas" className={cultivos.length > 4 ? 'a1-mesa__placas a1-mesa__placas--muchas' : 'a1-mesa__placas'}>
                {cultivos.map((c) => {
                  const a = ambientePorId(c.ambiente);
                  return (
                    <li key={c.id}>
                      <Placa placa={c} tamano={100} etiqueta={`Placa de ${a?.nombre}, ${temperaturaPorId(c.temp).nombre}${c.contaminada ? ', contaminada' : ''}`} />
                      <span>{a?.nombre}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <Mechero alto={190} />
            )}
          </div>
        </div>

        <nav className="a1-mesa__frente" aria-label="Qué hacer con tus placas">
          {cultivos.length >= 2 && <Accion icono="comparar" titulo="Comparar placas" onClick={() => progreso.ir('comparar')} />}
          {limpias.length > 0 && <Accion icono="antibioticos" titulo="Probar antibióticos" onClick={() => progreso.ir('antibioticos')} />}
        </nav>
      </div>

      <GloboMoli texto={moli} animo={animo} />
    </section>
  );
}
