/* Esquemas dibujados de la Sección 050. Los colores salen de css/temas.css */
const FIGURAS = {
  tramos: `<svg viewBox="0 0 900 250" role="img" aria-label="Red de distribución, acometida, medidor, alimentador, tablero, circuitos derivados y salidas">
    <g class="fg-eq"><path d="M60 40v150M35 60h50M42 78h36"/><rect x="235" y="85" width="74" height="84" rx="8"/><circle cx="272" cy="117" r="17"/><path d="M272 117l9-9M252 152h40"/><rect x="505" y="65" width="96" height="124" rx="8"/><path d="M522 88h62M522 112h24M560 112h24M522 136h24M560 136h24M522 160h24M560 160h24"/>
    <circle cx="800" cy="82" r="17"/><path d="M788 70l24 24M812 70l-24 24"/><rect x="781" y="153" width="38" height="38" rx="8"/><path d="M793 166v11M807 166v11"/></g>
    <path class="fg-c1" d="M78 60C130 85 170 125 235 127"/><path class="fg-c2" d="M309 127H505"/><path class="fg-c3" d="M601 112C680 112 700 82 783 82M601 136C680 136 700 172 781 172"/>
    <g class="fg-t"><text x="60" y="220">Red de</text><text x="60" y="238">distribución</text><text x="272" y="220">Caja con</text><text x="272" y="238">medidor</text><text x="553" y="220">Tablero</text><text x="800" y="220">Salidas</text></g>
    <g class="fg-n"><text class="t1" x="165" y="72">Acometida</text><text class="t2" x="407" y="112">Alimentador</text><text class="t3" x="690" y="58">Circuitos</text><text class="t3" x="690" y="76">derivados</text></g></svg>`,
  caida: `<svg viewBox="0 0 900 210" role="img" aria-label="Alimentador hasta 2,5 %, circuito derivado hasta 2,5 % y total hasta 4 %">
    <path class="fg-c2" d="M130 80H450"/><path class="fg-c3" d="M450 80H770"/>
    <g class="fg-eq"><rect x="66" y="50" width="64" height="60" rx="8"/><rect x="418" y="50" width="64" height="60" rx="8"/><circle cx="792" cy="80" r="22"/><path d="M784 72v15M800 72v15M130 142v22M770 142v22M130 153H770"/></g>
    <g class="fg-n"><text class="t2" x="274" y="62">Alimentador: máx. 2,5 %</text><text class="t3" x="626" y="62">Derivado: máx. 2,5 %</text></g>
    <g class="fg-t"><text x="98" y="36">Medidor</text><text x="450" y="36">Tablero</text><text x="792" y="36">Salida más alejada</text><text class="fg-g" x="450" y="190">Total: máx. 4 %</text></g></svg>`,
  nominal: `<svg viewBox="0 0 900 170" role="img" aria-label="Interruptor de 40 A y conductor de 36 A: la corriente nominal del circuito es 36 A">
    <g class="fg-eq"><rect x="60" y="45" width="190" height="70" rx="8"/><rect x="355" y="45" width="190" height="70" rx="8"/></g><rect class="fg-r" x="650" y="45" width="190" height="70" rx="8"/>
    <g class="fg-g2"><text x="155" y="80">40 A</text><text x="450" y="80">36 A</text><text class="osc" x="745" y="80">36 A</text><text x="302" y="80">y</text><text x="597" y="80">→</text></g>
    <g class="fg-t"><text x="155" y="142">Protección</text><text x="450" y="142">Conductores</text><text x="745" y="142">Rige el menor</text></g></svg>`
};
