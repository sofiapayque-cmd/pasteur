import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cabecera from '@/components/Cabecera';
import FondoVivo from '@/components/FondoVivo';
import PieInstitucional from '@/components/PieInstitucional';
import { ACTIVIDADES } from '@/lib/contenido';
import DibujoPaso from './DibujoPaso';

/*
  FICHA PÚBLICA DE UNA ACTIVIDAD.
  Es lo que ve alguien sin sesión en /explorar/aN. Está pensada para los chicos:
  de qué se trata en una frase, el camino del experimento en cuatro dibujos y
  un solo botón grande. Los docentes entran por el pie de la página.
  La actividad en sí no se arma ni se manda al navegador: para hacerla hay que
  entrar con la tarjeta o con la cuenta docente.
*/
export default function FichaActividad({ act }: { act: string }) {
  // pausa: texto opcional si alguna vez se vuelve a mostrar una actividad en pausa
  const actividad: ((typeof ACTIVIDADES)[number] & { pausa?: string }) | undefined = ACTIVIDADES.find((a) => a.id === act);
  if (!actividad) notFound();

  return (
    <main className="pantalla ficha-act" style={{ background: actividad.fondo }}>
      <FondoVivo semilla={11} opacidad={0.4} />
      <Cabecera volverA="/explorar" miga={`Laboratorio ${actividad.numero}`} />
      <div className="ficha-act__cuerpo">
        <h1>{actividad.nombre}</h1>
        <p className="ficha-act__bajada">{actividad.bajada}</p>
        {!actividad.disponible && actividad.pausa && <p className="panel__pronto">{actividad.pausa}</p>}

        <ol className="ficha-act__pasos" aria-label="Qué vas a hacer">
          {actividad.pasos.map((paso) => (
            <li key={paso.texto}>
              <span className="ficha-act__dibujo" aria-hidden="true">
                <DibujoPaso tipo={paso.dibujo} />
              </span>
              {paso.texto}
            </li>
          ))}
        </ol>

        <Link className="btn btn--primario btn--grande" href="/clase">
          Entrar con mi tarjeta
        </Link>
        <p className="ficha-act__ayuda">La tarjeta te la da tu maestra.</p>
      </div>
      <PieInstitucional />
    </main>
  );
}
