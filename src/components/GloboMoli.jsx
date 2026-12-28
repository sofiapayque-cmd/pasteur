'use client';

import { createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import Moli from './Moli';
import { useMediaQuery } from '@/lib/navegador';

/*
  Moli con su globo de diálogo (máximo dos líneas).

  · En pantallas grandes: abajo a la derecha, sobre el fondo.
  · En pantallas chicas (hasta 1100 de ancho o 740 de alto: la Ceibal de
    1024×600, o una compu con el navegador abierto) no sobra lugar abajo y el
    globo tapaba botones. Ahí Moli habla desde la cabecera de la actividad, en
    un hueco propio: siempre se lee y nunca tapa nada.

  MarcoActividad dibuja ese hueco y lo pasa por LugarMoli. Fuera de una
  actividad no hay hueco, y Moli se queda abajo a la derecha.
*/
export const LugarMoli = createContext(null);

const PANTALLA_CHICA = '(max-width: 1100px), (max-height: 740px)';

export default function GloboMoli({ texto, animo = 'feliz', tamano = 120 }) {
  const chica = useMediaQuery(PANTALLA_CHICA);
  const lugar = useContext(LugarMoli);
  const arriba = chica && lugar;

  const globo = (
    <div className={`globo-moli${arriba ? ' globo-moli--arriba' : ''}`} aria-live="polite">
      {texto && <p className="globo-moli__texto">{texto}</p>}
      <Moli animo={animo} estilo="plano" patas tamano={arriba ? 52 : chica ? Math.round(tamano * 0.72) : tamano} />
    </div>
  );
  return arriba ? createPortal(globo, lugar) : globo;
}
