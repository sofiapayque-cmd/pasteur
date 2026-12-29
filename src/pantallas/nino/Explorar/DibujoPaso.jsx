import Moli from '@/components/Moli';

/*
  Dibujitos de los pasos de cada laboratorio (ficha pública).
  Cada uno es un SVG simple de 100 × 100. En el paso de pensar aparece Umi.
*/
const AZUL = '#2F4A85';
const linea = { fill: 'none', stroke: AZUL, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' };

const DIBUJOS = {
  tubo: (
    <>
      <path d="M36 30h28v42a14 14 0 0 1-28 0z" fill="#FFFFFF" stroke={AZUL} strokeWidth="4" />
      <path d="M38 56h24v16a12 12 0 0 1-24 0z" fill="#8A6A4A" />
      <rect x="31" y="14" width="38" height="17" rx="5" fill="#F2B13B" />
    </>
  ),
  placa: (
    <>
      <circle cx="50" cy="50" r="38" fill="#F6E4BC" stroke={AZUL} strokeWidth="4" />
      <path d="M28 34h44L30 47h42L32 60h36L38 72h24" {...linea} stroke="#C9A85E" />
    </>
  ),
  colonias: (
    <>
      <circle cx="50" cy="50" r="38" fill="#F6E4BC" stroke={AZUL} strokeWidth="4" />
      <circle cx="37" cy="37" r="8" fill="#F2B13B" />
      <circle cx="61" cy="34" r="5" fill="#EF6F5E" />
      <circle cx="58" cy="56" r="10" fill="#F4A6BD" />
      <circle cx="35" cy="62" r="6" fill="#8ED5C3" />
      <circle cx="54" cy="76" r="4" fill="#F2B13B" />
    </>
  ),
  molecula: (
    <>
      <path d="M22 66C20 34 44 20 50 42s-14 38 6 40 32-22 22-54" {...linea} stroke="#8ED5C3" strokeWidth="11" />
      <circle cx="22" cy="66" r="7" fill={AZUL} />
      <circle cx="78" cy="28" r="7" fill={AZUL} />
    </>
  ),
  termometro: (
    <>
      <path d="M41 24a9 9 0 0 1 18 0v34a17 17 0 1 1-18 0z" fill="#FFFFFF" stroke={AZUL} strokeWidth="4" />
      <path d="M50 38v34" {...linea} stroke="#EF6F5E" strokeWidth="7" />
      <circle cx="50" cy="73" r="10" fill="#EF6F5E" />
      <path d="M70 24h10M70 36h7M70 48h10" {...linea} />
    </>
  ),
  desarmada: (
    <>
      <path d="M12 62c10-26 18-26 26-6s16 18 24-4 14-20 26-6" {...linea} stroke="#8ED5C3" strokeWidth="11" />
      <circle cx="12" cy="62" r="7" fill={AZUL} />
      <circle cx="88" cy="46" r="7" fill={AZUL} />
    </>
  ),
  celula: (
    <>
      <circle cx="50" cy="50" r="38" fill="#12162B" />
      <path d="M28 52c2-20 24-26 38-16s10 32-8 36-32-4-30-20z" fill="#5BD67F" opacity=".75" />
      <circle cx="50" cy="53" r="9" fill="#93AEEB" />
    </>
  ),
  microscopio: (
    <>
      <path d="M58 32c22 6 26 38 4 48M24 82h54M34 64h24" {...linea} strokeWidth="6" />
      <rect x="34" y="16" width="17" height="36" rx="6" transform="rotate(-18 42 34)" fill="#9C9CF5" stroke={AZUL} strokeWidth="4" />
    </>
  ),
  foto: (
    <>
      <rect x="16" y="20" width="68" height="62" rx="6" fill="#FFFFFF" stroke={AZUL} strokeWidth="4" />
      <rect x="24" y="28" width="52" height="38" rx="3" fill="#12162B" />
      <circle cx="42" cy="48" r="9" fill="#5BD67F" />
      <circle cx="60" cy="42" r="6" fill="#EF6F5E" />
    </>
  ),
};

export default function DibujoPaso({ tipo }) {
  if (tipo === 'umi') return <Moli animo="piensa" tamano={104} />;
  return (
    <svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true">
      {DIBUJOS[tipo]}
    </svg>
  );
}
