'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { salir } from '@/acciones/maestra';

/*
  Arriba a la derecha de las pantallas de la maestra: sus aulas y su cuenta.
  La cuenta es un <details>: al tocar el nombre aparece Salir, y se cierra
  tocando afuera. «Mis aulas» no se muestra si ya está adentro de sus aulas.
*/
export default function CuentaDocente({ nombre }: { nombre: string }) {
  const enAulas = usePathname().startsWith('/maestra/aulas');
  const cuenta = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function tocarAfuera(e: PointerEvent) {
      if (cuenta.current && !cuenta.current.contains(e.target as Node)) cuenta.current.open = false;
    }
    document.addEventListener('pointerdown', tocarAfuera);
    return () => document.removeEventListener('pointerdown', tocarAfuera);
  }, []);

  return (
    <div className="cuenta-docente">
      {!enAulas && (
        <Link className="enlace" href="/maestra/aulas">
          Mis aulas
        </Link>
      )}
      <details className="cuenta-docente__cuenta" ref={cuenta}>
        <summary aria-label={`Cuenta de ${nombre}`}>
          <span className="cuenta-docente__inicial" aria-hidden="true">
            {nombre.charAt(0).toUpperCase()}
          </span>
          <span className="cuenta-docente__nombre">{nombre}</span>
        </summary>
        <form action={salir} className="cuenta-docente__salir">
          <button className="btn btn--claro" type="submit">
            Salir
          </button>
        </form>
      </details>
    </div>
  );
}
