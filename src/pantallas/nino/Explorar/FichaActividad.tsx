import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cabecera from '@/components/Cabecera';
import FondoVivo from '@/components/FondoVivo';
import PieInstitucional from '@/components/PieInstitucional';
import { ACTIVIDADES } from '@/lib/contenido';

/*
  FICHA PÚBLICA DE UNA ACTIVIDAD.
  Es lo que ve alguien sin sesión en /explorar/aN. Está pensada para los chicos:
  de qué se trata en una frase, tres pasos y un solo botón grande. Lo de los
  adultos va abajo, en chico; los objetivos están en la guía docente.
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
        <section className="ficha-act__presentacion">
          <span className="panel__placa" style={{ background: actividad.placa }} aria-hidden="true" />
          <h1>{actividad.nombre}</h1>
          <p className="ficha-act__bajada">{actividad.bajada}</p>
          {!actividad.disponible && actividad.pausa && <p className="panel__pronto">{actividad.pausa}</p>}
        </section>

        <section className="tarjeta ficha-act__detalle" aria-labelledby="ficha-act-pasos">
          <h2 id="ficha-act-pasos">Qué vas a hacer</h2>
          <ol className="ficha-act__pasos">
            {actividad.pasos.map((paso, i) => (
              <li key={paso}>
                <span className="ficha-act__numero" style={{ background: actividad.color }} aria-hidden="true">
                  {i + 1}
                </span>
                {paso}
              </li>
            ))}
          </ol>
          <Link className="btn btn--primario btn--grande" href="/clase">
            Entrar con mi tarjeta
          </Link>
          <p className="ficha-act__ayuda">La tarjeta te la da tu maestra.</p>
        </section>

        <p className="ficha-act__adultos">
          <Link className="enlace" href="/maestra/entrar">
            Soy docente
          </Link>
          <Link className="enlace" href="/pedir-acceso">
            Pedir acceso para mi escuela
          </Link>
        </p>
      </div>
      <PieInstitucional />
    </main>
  );
}
