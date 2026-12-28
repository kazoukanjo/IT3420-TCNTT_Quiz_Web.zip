/* IT3420 - Điện tử cho Công nghệ thông tin - Interactive Exam Prep */
(() => {
  // ===== UTILITIES =====
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const round = (v, d = 3) => {
    const p = Math.pow(10, d);
    return Math.round((v + Number.EPSILON) * p) / p;
  };
  const fmt = (v, d = 3) => round(v, d).toFixed(d);

  // ===== SVG CIRCUIT GENERATORS =====
  const SVG = {
    wrap: (w, h, body) =>
      `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="color:var(--svg-stroke)">
        <style>
          text { font-family: Inter, sans-serif; font-size: 12px; fill: currentColor; }
          .lbl { font-weight: 700; }
          .wire { stroke: currentColor; stroke-width: 1.8; fill: none; }
          .comp { stroke: currentColor; stroke-width: 1.8; fill: var(--surface); }
          .accent { stroke: #2563eb; fill: none; stroke-width: 1.8; }
          .fill-accent { fill: #2563eb; }
        </style>
        ${body}
      </svg>`,

    seriesR: (E, R1, R2) => SVG.wrap(360, 150, `
      <line class="wire" x1="50" y1="35" x2="110" y2="35"/>
      <rect class="comp" x="110" y="25" width="55" height="20" rx="3"/>
      <text x="137" y="18" text-anchor="middle" class="lbl">R1 = ${R1}Ω</text>
      <line class="wire" x1="165" y1="35" x2="215" y2="35"/>
      <rect class="comp" x="215" y="25" width="55" height="20" rx="3"/>
      <text x="242" y="18" text-anchor="middle" class="lbl">R2 = ${R2}Ω</text>
      <line class="wire" x1="270" y1="35" x2="320" y2="35"/>
      <line class="wire" x1="320" y1="35" x2="320" y2="120"/>
      <line class="wire" x1="320" y1="120" x2="50" y2="120"/>
      <line class="wire" x1="50" y1="35" x2="50" y2="62"/>
      <circle class="comp" cx="50" cy="78" r="16"/>
      <text x="50" y="74" text-anchor="middle" class="lbl">+</text>
      <text x="50" y="89" text-anchor="middle" class="lbl">−</text>
      <text x="24" y="82" text-anchor="end" class="lbl">${E}V</text>
      <line class="wire" x1="50" y1="94" x2="50" y2="120"/>
      <text x="190" y="65" text-anchor="middle" class="lbl" style="fill:#2563eb">I →</text>
    `),

    kvlLoop: (E, V1, V2) => SVG.wrap(340, 180, `
      <line class="wire" x1="60" y1="35" x2="130" y2="35"/>
      <rect class="comp" x="130" y="22" width="70" height="26" rx="4"/>
      <text x="165" y="39" text-anchor="middle" class="lbl">V1=${V1}V</text>
      <text x="122" y="30" class="lbl">+</text><text x="205" y="30" class="lbl">−</text>
      <line class="wire" x1="200" y1="35" x2="275" y2="35"/>
      <line class="wire" x1="275" y1="35" x2="275" y2="65"/>
      <rect class="comp" x="255" y="65" width="40" height="55" rx="4"/>
      <text x="275" y="97" text-anchor="middle" class="lbl" style="fill:#2563eb">Vx</text>
      <text x="302" y="75" class="lbl">+</text><text x="302" y="118" class="lbl">−</text>
      <line class="wire" x1="275" y1="120" x2="275" y2="150"/>
      <line class="wire" x1="275" y1="150" x2="200" y2="150"/>
      <rect class="comp" x="130" y="137" width="70" height="26" rx="4"/>
      <text x="165" y="154" text-anchor="middle" class="lbl">V2=${V2}V</text>
      <text x="120" y="145" class="lbl">+</text><text x="205" y="145" class="lbl">−</text>
      <line class="wire" x1="130" y1="150" x2="60" y2="150"/>
      <line class="wire" x1="60" y1="35" x2="60" y2="75"/>
      <circle class="comp" cx="60" cy="92" r="17"/>
      <text x="60" y="88" text-anchor="middle" class="lbl">+</text>
      <text x="60" y="103" text-anchor="middle" class="lbl">−</text>
      <text x="36" y="96" text-anchor="end" class="lbl">E=${E}V</text>
      <line class="wire" x1="60" y1="109" x2="60" y2="150"/>
    `),

    r1ParR2R3: () => SVG.wrap(340, 155, `
      <line class="wire" x1="50" y1="30" x2="100" y2="30"/>
      <rect class="comp" x="100" y="20" width="55" height="20" rx="3"/>
      <text x="127" y="14" text-anchor="middle" class="lbl">R1</text>
      <line class="wire" x1="155" y1="30" x2="280" y2="30"/>
      <line class="wire" x1="200" y1="30" x2="200" y2="55"/>
      <rect class="comp" x="190" y="55" width="20" height="48" rx="3"/>
      <text x="182" y="83" text-anchor="end" class="lbl">R2</text>
      <line class="wire" x1="200" y1="103" x2="200" y2="130"/>
      <line class="wire" x1="280" y1="30" x2="280" y2="55"/>
      <rect class="comp" x="270" y="55" width="20" height="48" rx="3"/>
      <text x="298" y="83" class="lbl">R3</text>
      <line class="wire" x1="280" y1="103" x2="280" y2="130"/>
      <line class="wire" x1="50" y1="130" x2="280" y2="130"/>
      <line class="wire" x1="50" y1="30" x2="50" y2="62"/>
      <circle class="comp" cx="50" cy="80" r="17"/>
      <text x="50" y="76" text-anchor="middle" class="lbl">+</text>
      <text x="50" y="91" text-anchor="middle" class="lbl">−</text>
      <text x="26" y="84" text-anchor="end" class="lbl">Vs</text>
      <line class="wire" x1="50" y1="97" x2="50" y2="130"/>
    `),

    rcCircuit: (R, C) => SVG.wrap(340, 145, `
      <line class="wire" x1="55" y1="35" x2="105" y2="35"/>
      <circle cx="105" cy="35" r="3" fill="currentColor"/>
      <line class="wire" x1="105" y1="35" x2="135" y2="20"/>
      <circle cx="140" cy="35" r="3" fill="currentColor"/>
      <text x="122" y="16" text-anchor="middle" class="lbl">S1</text>
      <line class="wire" x1="140" y1="35" x2="175" y2="35"/>
      <rect class="comp" x="175" y="25" width="55" height="20" rx="3"/>
      <text x="202" y="18" text-anchor="middle" class="lbl">R=${R}kΩ</text>
      <line class="wire" x1="230" y1="35" x2="275" y2="35"/>
      <line class="wire" x1="275" y1="35" x2="275" y2="70"/>
      <line class="wire" x1="258" y1="70" x2="292" y2="70"/>
      <line class="wire" x1="258" y1="80" x2="292" y2="80"/>
      <text x="300" y="80" class="lbl">C=${C}µF</text>
      <line class="wire" x1="275" y1="80" x2="275" y2="120"/>
      <line class="wire" x1="55" y1="120" x2="275" y2="120"/>
      <line class="wire" x1="55" y1="35" x2="55" y2="62"/>
      <circle class="comp" cx="55" cy="78" r="15"/>
      <text x="55" y="75" text-anchor="middle" class="lbl">+</text>
      <text x="55" y="88" text-anchor="middle" class="lbl">−</text>
      <text x="34" y="82" text-anchor="end" class="lbl">Vs</text>
      <line class="wire" x1="55" y1="93" x2="55" y2="120"/>
    `),

    diodeDivider: (V, R1, R2, R3) => SVG.wrap(330, 195, `
      <circle cx="95" cy="18" r="3" fill="currentColor"/>
      <text x="108" y="22" class="lbl">V = ${V}V</text>
      <line class="wire" x1="95" y1="21" x2="95" y2="40"/>
      <rect class="comp" x="85" y="40" width="20" height="44" rx="3"/>
      <text x="78" y="66" text-anchor="end" class="lbl">R1=${R1}kΩ</text>
      <line class="wire" x1="95" y1="84" x2="95" y2="115"/>
      <circle cx="95" cy="100" r="3" fill="currentColor"/>
      <rect class="comp" x="85" y="115" width="20" height="44" rx="3"/>
      <text x="78" y="142" text-anchor="end" class="lbl">R2=${R2}kΩ</text>
      <line class="wire" x1="95" y1="159" x2="95" y2="178"/>
      <line class="wire" x1="82" y1="178" x2="108" y2="178"/>
      <line class="wire" x1="87" y1="183" x2="103" y2="183"/>
      <!-- Diode branch -->
      <line class="wire" x1="95" y1="100" x2="155" y2="100"/>
      <polygon class="comp" points="155,88 155,112 178,100"/>
      <line class="wire" x1="178" y1="88" x2="178" y2="112"/>
      <text x="166" y="80" text-anchor="middle" class="lbl" style="fill:#2563eb">ID →</text>
      <line class="wire" x1="178" y1="100" x2="265" y2="100"/>
      <circle cx="265" cy="100" r="3" fill="currentColor"/>
      <text x="275" y="104" class="lbl">Vo</text>
      <circle cx="220" cy="100" r="3" fill="currentColor"/>
      <line class="wire" x1="220" y1="100" x2="220" y2="115"/>
      <rect class="comp" x="210" y="115" width="20" height="44" rx="3"/>
      <text x="236" y="142" class="lbl">R3=${R3}kΩ</text>
      <line class="wire" x1="220" y1="159" x2="220" y2="178"/>
      <line class="wire" x1="207" y1="178" x2="233" y2="178"/>
      <line class="wire" x1="212" y1="183" x2="228" y2="183"/>
    `),

    diodeDualSource: () => SVG.wrap(360, 175, `
      <!-- Left source 10V (+ up) -->
      <line class="wire" x1="55" y1="35" x2="95" y2="35"/>
      <rect class="comp" x="95" y="25" width="50" height="20" rx="3"/>
      <text x="120" y="18" text-anchor="middle" class="lbl">10kΩ</text>
      <text x="80" y="25" text-anchor="middle" class="lbl" style="fill:#2563eb">← I1</text>
      <line class="wire" x1="145" y1="35" x2="215" y2="35"/>
      <circle cx="180" cy="35" r="3.5" fill="currentColor"/>
      <text x="180" y="23" text-anchor="middle" class="lbl">A</text>
      <!-- Right resistor & source 20V (- up, + down) -->
      <rect class="comp" x="215" y="25" width="50" height="20" rx="3"/>
      <text x="240" y="18" text-anchor="middle" class="lbl">10kΩ</text>
      <text x="282" y="25" text-anchor="middle" class="lbl" style="fill:#2563eb">I2 →</text>
      <line class="wire" x1="265" y1="35" x2="305" y2="35"/>
      <!-- Center diode pointing UP (B to A) -->
      <line class="wire" x1="180" y1="35" x2="180" y2="75"/>
      <line class="wire" x1="168" y1="75" x2="192" y2="75"/>
      <polygon class="comp" points="168,97 192,97 180,75"/>
      <line class="wire" x1="180" y1="97" x2="180" y2="145"/>
      <circle cx="180" cy="145" r="3.5" fill="currentColor"/>
      <text x="195" y="140" class="lbl">B (GND)</text>
      <line class="wire" x1="168" y1="158" x2="192" y2="158"/>
      <line class="wire" x1="180" y1="145" x2="180" y2="158"/>
      <!-- Left battery -->
      <line class="wire" x1="55" y1="35" x2="55" y2="72"/>
      <circle class="comp" cx="55" cy="90" r="17"/>
      <text x="55" y="86" text-anchor="middle" class="lbl">+</text>
      <text x="55" y="100" text-anchor="middle" class="lbl">−</text>
      <text x="32" y="94" text-anchor="end" class="lbl">10V</text>
      <line class="wire" x1="55" y1="107" x2="55" y2="145"/>
      <!-- Right battery -->
      <line class="wire" x1="305" y1="35" x2="305" y2="72"/>
      <circle class="comp" cx="305" cy="90" r="17"/>
      <text x="305" y="86" text-anchor="middle" class="lbl">−</text>
      <text x="305" y="100" text-anchor="middle" class="lbl">+</text>
      <text x="328" y="94" class="lbl">20V</text>
      <line class="wire" x1="305" y1="107" x2="305" y2="145"/>
      <line class="wire" x1="55" y1="145" x2="305" y2="145"/>
    `),

    bjtBasic: (VBB, RB, RC, VCC) => SVG.wrap(360, 185, `
      <line class="wire" x1="50" y1="95" x2="80" y2="95"/>
      <rect class="comp" x="80" y="85" width="52" height="20" rx="3"/>
      <text x="106" y="78" text-anchor="middle" class="lbl">RB=${RB}kΩ</text>
      <line class="wire" x1="132" y1="95" x2="175" y2="95"/>
      <!-- BJT NPN -->
      <line class="wire" x1="175" y1="70" x2="175" y2="120" style="stroke-width:3"/>
      <line class="wire" x1="175" y1="84" x2="210" y2="62"/>
      <line class="wire" x1="175" y1="106" x2="210" y2="128"/>
      <polygon points="210,128 201,118 196,125" fill="currentColor"/>
      <text x="163" y="86" class="lbl">B</text>
      <text x="218" y="65" class="lbl">C</text>
      <text x="218" y="132" class="lbl">E</text>
      <!-- Collector & RC -->
      <line class="wire" x1="210" y1="62" x2="210" y2="30"/>
      <line class="wire" x1="210" y1="30" x2="300" y2="30"/>
      <line class="wire" x1="300" y1="30" x2="300" y2="48"/>
      <rect class="comp" x="290" y="48" width="20" height="44" rx="3"/>
      <text x="316" y="74" class="lbl">RC=${RC}kΩ</text>
      <line class="wire" x1="300" y1="92" x2="300" y2="108"/>
      <circle class="comp" cx="300" cy="123" r="15"/>
      <text x="300" y="119" text-anchor="middle" class="lbl">+</text>
      <text x="300" y="132" text-anchor="middle" class="lbl">−</text>
      <text x="320" y="128" class="lbl">${VCC}V</text>
      <line class="wire" x1="300" y1="138" x2="300" y2="160"/>
      <!-- Base source -->
      <line class="wire" x1="50" y1="95" x2="50" y2="108"/>
      <circle class="comp" cx="50" cy="123" r="15"/>
      <text x="50" y="119" text-anchor="middle" class="lbl">+</text>
      <text x="50" y="132" text-anchor="middle" class="lbl">−</text>
      <text x="30" y="128" text-anchor="end" class="lbl">${VBB}V</text>
      <line class="wire" x1="50" y1="138" x2="50" y2="160"/>
      <line class="wire" x1="210" y1="128" x2="210" y2="160"/>
      <line class="wire" x1="50" y1="160" x2="300" y2="160"/>
      <line class="wire" x1="198" y1="172" x2="222" y2="172"/>
      <line class="wire" x1="210" y1="160" x2="210" y2="172"/>
    `),

    bjtDividerAC: (showAC = true) => SVG.wrap(380, 215, `
      <circle cx="245" cy="16" r="3" fill="currentColor"/>
      <text x="256" y="20" class="lbl">VCC</text>
      <line class="wire" x1="175" y1="26" x2="295" y2="26"/>
      <line class="wire" x1="245" y1="19" x2="245" y2="26"/>
      <!-- R1, R2 -->
      <line class="wire" x1="175" y1="26" x2="175" y2="42"/>
      <rect class="comp" x="165" y="42" width="20" height="42" rx="3"/>
      <text x="158" y="67" text-anchor="end" class="lbl">R1</text>
      <line class="wire" x1="175" y1="84" x2="175" y2="128"/>
      <circle cx="175" cy="108" r="3" fill="currentColor"/>
      <rect class="comp" x="165" y="128" width="20" height="42" rx="3"/>
      <text x="158" y="153" text-anchor="end" class="lbl">R2</text>
      <line class="wire" x1="175" y1="170" x2="175" y2="195"/>
      <!-- RC, BJT, RE -->
      <line class="wire" x1="295" y1="26" x2="295" y2="42"/>
      <rect class="comp" x="285" y="42" width="20" height="42" rx="3"/>
      <text x="312" y="67" class="lbl">RC</text>
      <line class="wire" x1="295" y1="84" x2="295" y2="95"/>
      <line class="wire" x1="175" y1="108" x2="265" y2="108"/>
      <line class="wire" x1="265" y1="88" x2="265" y2="128" style="stroke-width:3"/>
      <line class="wire" x1="265" y1="98" x2="295" y2="88"/>
      <line class="wire" x1="265" y1="118" x2="295" y2="128"/>
      <polygon points="295,128 286,120 282,126" fill="currentColor"/>
      <line class="wire" x1="295" y1="128" x2="295" y2="136"/>
      <rect class="comp" x="285" y="136" width="20" height="42" rx="3"/>
      <text x="312" y="161" class="lbl">RE</text>
      <line class="wire" x1="295" y1="178" x2="295" y2="195"/>
      <line class="wire" x1="175" y1="195" x2="295" y2="195"/>
      <line class="wire" x1="225" y1="195" x2="225" y2="206"/>
      <line class="wire" x1="212" y1="206" x2="238" y2="206"/>
      ${showAC ? `
        <line class="wire" x1="295" y1="88" x2="345" y2="88"/>
        <circle cx="345" cy="88" r="3" fill="currentColor"/>
        <text x="353" y="92" class="lbl">vo</text>
        <line class="wire" x1="35" y1="108" x2="55" y2="108"/>
        <rect class="comp" x="55" y="98" width="44" height="20" rx="3"/>
        <text x="77" y="91" text-anchor="middle" class="lbl">RS</text>
        <line class="wire" x1="99" y1="108" x2="124" y2="108"/>
        <line class="wire" x1="124" y1="96" x2="124" y2="120"/>
        <line class="wire" x1="132" y1="96" x2="132" y2="120"/>
        <text x="128" y="90" text-anchor="middle" class="lbl">Cc</text>
        <line class="wire" x1="132" y1="108" x2="175" y2="108"/>
        <line class="wire" x1="35" y1="108" x2="35" y2="135"/>
        <circle class="comp" cx="35" cy="150" r="14"/>
        <text x="35" y="154" text-anchor="middle" class="lbl">vs</text>
        <line class="wire" x1="35" y1="164" x2="35" y2="195"/>
        <line class="wire" x1="35" y1="195" x2="175" y2="195"/>
      ` : ''}
    `),

    opampInv: (R1, R2) => SVG.wrap(360, 155, `
      <text x="18" y="84" class="lbl">vin</text>
      <line class="wire" x1="40" y1="80" x2="65" y2="80"/>
      <rect class="comp" x="65" y="70" width="52" height="20" rx="3"/>
      <text x="91" y="62" text-anchor="middle" class="lbl">R1=${R1}kΩ</text>
      <line class="wire" x1="117" y1="80" x2="175" y2="80"/>
      <circle cx="145" cy="80" r="3" fill="currentColor"/>
      <line class="wire" x1="145" y1="80" x2="145" y2="28"/>
      <line class="wire" x1="145" y1="28" x2="185" y2="28"/>
      <rect class="comp" x="185" y="18" width="56" height="20" rx="3"/>
      <text x="213" y="13" text-anchor="middle" class="lbl">R2=${R2}kΩ</text>
      <line class="wire" x1="241" y1="28" x2="290" y2="28"/>
      <line class="wire" x1="290" y1="28" x2="290" y2="95"/>
      <polygon class="comp" points="175,62 175,128 255,95"/>
      <text x="184" y="84" class="lbl">−</text>
      <text x="184" y="114" class="lbl">+</text>
      <line class="wire" x1="175" y1="110" x2="145" y2="110"/>
      <line class="wire" x1="145" y1="110" x2="145" y2="138"/>
      <line class="wire" x1="133" y1="138" x2="157" y2="138"/>
      <line class="wire" x1="255" y1="95" x2="320" y2="95"/>
      <circle cx="290" cy="95" r="3" fill="currentColor"/>
      <text x="326" y="99" class="lbl">vo</text>
    `),

    opampNonInv: (R1, R2) => SVG.wrap(360, 155, `
      <line class="wire" x1="40" y1="138" x2="64" y2="138"/>
      <line class="wire" x1="52" y1="138" x2="52" y2="80"/>
      <line class="wire" x1="52" y1="80" x2="72" y2="80"/>
      <rect class="comp" x="72" y="70" width="52" height="20" rx="3"/>
      <text x="98" y="62" text-anchor="middle" class="lbl">R1=${R1}kΩ</text>
      <line class="wire" x1="124" y1="80" x2="175" y2="80"/>
      <circle cx="148" cy="80" r="3" fill="currentColor"/>
      <line class="wire" x1="148" y1="80" x2="148" y2="28"/>
      <line class="wire" x1="148" y1="28" x2="185" y2="28"/>
      <rect class="comp" x="185" y="18" width="56" height="20" rx="3"/>
      <text x="213" y="13" text-anchor="middle" class="lbl">R2=${R2}kΩ</text>
      <line class="wire" x1="241" y1="28" x2="290" y2="28"/>
      <line class="wire" x1="290" y1="28" x2="290" y2="95"/>
      <polygon class="comp" points="175,62 175,128 255,95"/>
      <text x="184" y="84" class="lbl">−</text>
      <text x="184" y="114" class="lbl">+</text>
      <line class="wire" x1="175" y1="110" x2="120" y2="110"/>
      <text x="96" y="114" class="lbl">vi</text>
      <line class="wire" x1="255" y1="95" x2="320" y2="95"/>
      <circle cx="290" cy="95" r="3" fill="currentColor"/>
      <text x="326" y="99" class="lbl">vo</text>
    `),

    opampSum: () => SVG.wrap(370, 175, `
      <text x="16" y="56" class="lbl">v1</text>
      <line class="wire" x1="36" y1="52" x2="58" y2="52"/>
      <rect class="comp" x="58" y="43" width="46" height="18" rx="3"/>
      <text x="81" y="38" text-anchor="middle" class="lbl">R1</text>
      <text x="16" y="92" class="lbl">v2</text>
      <line class="wire" x1="36" y1="88" x2="58" y2="88"/>
      <rect class="comp" x="58" y="79" width="46" height="18" rx="3"/>
      <text x="81" y="74" text-anchor="middle" class="lbl">R2</text>
      <text x="16" y="128" class="lbl">v3</text>
      <line class="wire" x1="36" y1="124" x2="58" y2="124"/>
      <rect class="comp" x="58" y="115" width="46" height="18" rx="3"/>
      <text x="81" y="110" text-anchor="middle" class="lbl">R3</text>
      <line class="wire" x1="104" y1="52" x2="132" y2="52"/>
      <line class="wire" x1="104" y1="88" x2="178" y2="88"/>
      <line class="wire" x1="104" y1="124" x2="132" y2="124"/>
      <line class="wire" x1="132" y1="52" x2="132" y2="124"/>
      <circle cx="132" cy="88" r="3" fill="currentColor"/>
      <line class="wire" x1="150" y1="88" x2="150" y2="25"/>
      <line class="wire" x1="150" y1="25" x2="195" y2="25"/>
      <rect class="comp" x="195" y="15" width="52" height="20" rx="3"/>
      <text x="221" y="11" text-anchor="middle" class="lbl">RF</text>
      <line class="wire" x1="247" y1="25" x2="300" y2="25"/>
      <line class="wire" x1="300" y1="25" x2="300" y2="103"/>
      <polygon class="comp" points="178,70 178,136 258,103"/>
      <text x="187" y="92" class="lbl">−</text>
      <text x="187" y="122" class="lbl">+</text>
      <line class="wire" x1="178" y1="118" x2="154" y2="118"/>
      <line class="wire" x1="154" y1="118" x2="154" y2="156"/>
      <line class="wire" x1="142" y1="156" x2="166" y2="156"/>
      <line class="wire" x1="258" y1="103" x2="332" y2="103"/>
      <text x="338" y="107" class="lbl">vo</text>
    `),

    opampDiff: () => SVG.wrap(380, 185, `
      <text x="18" y="80" class="lbl">v1</text>
      <line class="wire" x1="38" y1="76" x2="65" y2="76"/>
      <rect class="comp" x="65" y="66" width="50" height="20" rx="3"/>
      <text x="90" y="60" text-anchor="middle" class="lbl">R1</text>
      <line class="wire" x1="115" y1="76" x2="180" y2="76"/>
      <line class="wire" x1="148" y1="76" x2="148" y2="25"/>
      <line class="wire" x1="148" y1="25" x2="195" y2="25"/>
      <rect class="comp" x="195" y="15" width="52" height="20" rx="3"/>
      <text x="221" y="11" text-anchor="middle" class="lbl">R2</text>
      <line class="wire" x1="247" y1="25" x2="305" y2="25"/>
      <line class="wire" x1="305" y1="25" x2="305" y2="95"/>
      <!-- Bottom input v2 -->
      <text x="18" y="118" class="lbl">v2</text>
      <line class="wire" x1="38" y1="114" x2="65" y2="114"/>
      <rect class="comp" x="65" y="104" width="50" height="20" rx="3"/>
      <text x="90" y="99" text-anchor="middle" class="lbl">R3</text>
      <line class="wire" x1="115" y1="114" x2="180" y2="114"/>
      <circle cx="148" cy="114" r="3" fill="currentColor"/>
      <line class="wire" x1="148" y1="114" x2="148" y2="128"/>
      <rect class="comp" x="139" y="128" width="18" height="34" rx="3"/>
      <text x="163" y="149" class="lbl">R4</text>
      <line class="wire" x1="148" y1="162" x2="148" y2="174"/>
      <line class="wire" x1="136" y1="174" x2="160" y2="174"/>
      <polygon class="comp" points="180,62 180,128 262,95"/>
      <text x="189" y="80" class="lbl">−</text>
      <text x="189" y="118" class="lbl">+</text>
      <line class="wire" x1="262" y1="95" x2="338" y2="95"/>
      <text x="344" y="99" class="lbl">vo</text>
    `),

    flipFlopTrig: (mode) => {
      // mode: 'high' | 'low' | 'rising' | 'falling'
      const hasTri = mode === 'rising' || mode === 'falling';
      const hasBub = mode === 'low' || mode === 'falling';
      return SVG.wrap(220, 140, `
        <rect class="comp" x="65" y="18" width="90" height="104" rx="4"/>
        <line class="wire" x1="25" y1="40" x2="65" y2="40"/>
        <text x="74" y="44" class="lbl">J</text>
        <line class="wire" x1="25" y1="70" x2="${hasBub ? 57 : 65}" y2="70"/>
        ${hasBub ? `<circle class="comp" cx="61" cy="70" r="4"/>` : ''}
        ${hasTri ? `<polyline class="wire" points="65,63 75,70 65,77"/>` : ''}
        <text x="${hasTri ? 80 : 74}" y="74" class="lbl">CLK</text>
        <line class="wire" x1="25" y1="100" x2="65" y2="100"/>
        <text x="74" y="104" class="lbl">K</text>
        <line class="wire" x1="155" y1="40" x2="195" y2="40"/>
        <text x="135" y="44" class="lbl">Q</text>
        <line class="wire" x1="155" y1="100" x2="195" y2="100"/>
        <text x="133" y="104" class="lbl">Q'</text>
      `);
    },

    mux8to1: (inputs) => {
      // inputs: array of 8 strings: '0', '1', 'D', "D'"
      let pins = '';
      for (let i = 0; i < 8; i++) {
        const x = 95 + i * 32;
        const val = inputs[i];
        const col = val === '1' ? '#16a34a' : (val === '0' ? '#64748b' : '#2563eb');
        pins += `
          <line class="wire" x1="${x}" y1="30" x2="${x}" y2="55"/>
          <text x="${x}" y="22" text-anchor="middle" class="lbl" style="fill:${col}">${val}</text>
          <text x="${x}" y="70" text-anchor="middle" style="font-size:11px">I${i}</text>
        `;
      }
      return SVG.wrap(380, 165, `
        <rect class="comp" x="75" y="55" width="270" height="75" rx="6"/>
        <text x="210" y="102" text-anchor="middle" class="lbl" style="font-size:14px">8-to-1 MUX</text>
        ${pins}
        <line class="wire" x1="30" y1="74" x2="75" y2="74"/><text x="14" y="78" class="lbl">C</text><text x="80" y="78" style="font-size:10px">S2</text>
        <line class="wire" x1="30" y1="95" x2="75" y2="95"/><text x="14" y="99" class="lbl">B</text><text x="80" y="99" style="font-size:10px">S1</text>
        <line class="wire" x1="30" y1="116" x2="75" y2="116"/><text x="14" y="120" class="lbl">A</text><text x="80" y="120" style="font-size:10px">S0</text>
        <line class="wire" x1="210" y1="130" x2="210" y2="155"/>
        <text x="220" y="152" class="lbl">Y</text>
      `);
    },

    counter4bit: (nandBits, freq) => {
      // nandBits: e.g. [0, 3] meaning Q0 and Q3 go to NAND -> Clear
      const labels = nandBits.map(b => `Q${b}`).join(' & ');
      return SVG.wrap(420, 175, `
        <text x="12" y="22" class="lbl" style="fill:#2563eb">f = ${freq} MHz (J=K=1)</text>
        ${[0,1,2,3].map(i => {
          const x = 55 + i * 90;
          return `
            <rect class="comp" x="${x}" y="35" width="60" height="68" rx="4"/>
            <text x="${x+30}" y="66" text-anchor="middle" class="lbl">FF${i}</text>
            <text x="${x+48}" y="50" style="font-size:10px" class="lbl">Q${i}</text>
            <circle class="comp" cx="${x-4}" cy="68" r="3.5"/>
            <text x="${x+6}" y="72" style="font-size:9px">Clk</text>
            <circle class="comp" cx="${x+30}" cy="107" r="3.5"/>
            <text x="${x+30}" y="98" text-anchor="middle" style="font-size:9px">CLR'</text>
            ${i === 0 ? `<line class="wire" x1="15" y1="68" x2="${x-8}" y2="68"/>` :
              `<line class="wire" x1="${x-30}" y1="48" x2="${x-16}" y2="48"/>
               <line class="wire" x1="${x-16}" y1="48" x2="${x-16}" y2="68"/>
               <line class="wire" x1="${x-16}" y1="68" x2="${x-8}" y2="68"/>`}
            <line class="wire" x1="${x+30}" y1="111" x2="${x+30}" y2="128"/>
          `;
        }).join('')}
        <line class="wire" x1="85" y1="128" x2="355" y2="128"/>
        <rect class="comp" x="155" y="138" width="130" height="28" rx="6" style="stroke:#dc2626"/>
        <text x="220" y="156" text-anchor="middle" class="lbl" style="fill:#dc2626">NAND(${labels}) → CLR'</text>
        <line class="wire" x1="220" y1="128" x2="220" y2="138"/>
      `);
    },
    diodeSimpleBias: (rev = false) => SVG.wrap(300, 140, `
      <line class="wire" x1="55" y1="30" x2="120" y2="30"/>
      <line class="wire" x1="120" y1="18" x2="120" y2="42"/>
      <line class="wire" x1="130" y1="24" x2="130" y2="36" style="stroke-width:3"/>
      <text x="115" y="14" class="lbl">${rev ? '−' : '+'}</text>
      <text x="134" y="14" class="lbl">${rev ? '+' : '−'}</text>
      <text x="125" y="54" text-anchor="middle" class="lbl">V</text>
      <line class="wire" x1="130" y1="30" x2="235" y2="30"/>
      <line class="wire" x1="55" y1="30" x2="55" y2="62"/>
      <line class="wire" x1="43" y1="62" x2="67" y2="62"/>
      <polygon class="comp" points="43,84 67,84 55,62"/>
      <text x="35" y="78" text-anchor="end" class="lbl">D</text>
      <line class="wire" x1="55" y1="84" x2="55" y2="115"/>
      <line class="wire" x1="43" y1="115" x2="67" y2="115"/>
      <line class="wire" x1="235" y1="30" x2="235" y2="55"/>
      <rect class="comp" x="225" y="55" width="20" height="40" rx="3"/>
      <text x="252" y="80" class="lbl">R</text>
      <line class="wire" x1="235" y1="95" x2="235" y2="115"/>
      <line class="wire" x1="223" y1="115" x2="247" y2="115"/>
    `),

    bjtDualVa: () => SVG.wrap(360, 210, `
      <circle cx="240" cy="16" r="3" fill="currentColor"/>
      <text x="252" y="20" class="lbl">V+</text>
      <line class="wire" x1="240" y1="19" x2="240" y2="34"/>
      <rect class="comp" x="230" y="34" width="20" height="40" rx="3"/>
      <text x="258" y="58" class="lbl">RC</text>
      <line class="wire" x1="240" y1="74" x2="240" y2="88"/>
      <line class="wire" x1="240" y1="82" x2="310" y2="82"/>
      <circle cx="310" cy="82" r="3" fill="currentColor"/>
      <text x="318" y="86" class="lbl">vo</text>
      <!-- BJT NPN -->
      <line class="wire" x1="210" y1="80" x2="210" y2="120" style="stroke-width:3"/>
      <line class="wire" x1="210" y1="90" x2="240" y2="82"/>
      <line class="wire" x1="210" y1="110" x2="240" y2="120"/>
      <polygon points="240,120 231,112 227,118" fill="currentColor"/>
      <!-- RE // CE -->
      <line class="wire" x1="240" y1="120" x2="240" y2="132"/>
      <rect class="comp" x="230" y="132" width="20" height="40" rx="3"/>
      <text x="224" y="156" text-anchor="end" class="lbl">RE</text>
      <line class="wire" x1="240" y1="172" x2="240" y2="192"/>
      <circle cx="240" cy="192" r="3" fill="currentColor"/>
      <text x="252" y="196" class="lbl">V−</text>
      <line class="wire" x1="240" y1="126" x2="295" y2="126"/>
      <line class="wire" x1="295" y1="126" x2="295" y2="146"/>
      <line class="wire" x1="282" y1="146" x2="308" y2="146"/>
      <line class="wire" x1="282" y1="154" x2="308" y2="154"/>
      <text x="314" y="154" class="lbl">CE</text>
      <line class="wire" x1="295" y1="154" x2="295" y2="178"/>
      <line class="wire" x1="283" y1="178" x2="307" y2="178"/>
      <!-- Base & RS -->
      <line class="wire" x1="40" y1="100" x2="62" y2="100"/>
      <rect class="comp" x="62" y="90" width="42" height="20" rx="3"/>
      <text x="83" y="83" text-anchor="middle" class="lbl">RS</text>
      <line class="wire" x1="104" y1="100" x2="128" y2="100"/>
      <line class="wire" x1="128" y1="88" x2="128" y2="112"/>
      <line class="wire" x1="136" y1="88" x2="136" y2="112"/>
      <text x="132" y="82" text-anchor="middle" class="lbl">Cc</text>
      <line class="wire" x1="136" y1="100" x2="210" y2="100"/>
      <circle cx="170" cy="100" r="3" fill="currentColor"/>
      <line class="wire" x1="170" y1="100" x2="170" y2="122"/>
      <rect class="comp" x="160" y="122" width="20" height="40" rx="3"/>
      <text x="152" y="146" text-anchor="end" class="lbl">RB</text>
      <line class="wire" x1="170" y1="162" x2="170" y2="178"/>
      <line class="wire" x1="158" y1="178" x2="182" y2="178"/>
      <line class="wire" x1="40" y1="100" x2="40" y2="128"/>
      <circle class="comp" cx="40" cy="144" r="14"/>
      <text x="40" y="148" text-anchor="middle" class="lbl">vs</text>
      <line class="wire" x1="40" y1="158" x2="40" y2="178"/>
      <line class="wire" x1="28" y1="178" x2="52" y2="178"/>
    `)
  };

  // ===== QUESTION BANK & GENERATORS BY CHAPTER AND TYPE =====
  const CHAPTERS = [
    {
      id: 'ch1',
      code: 'Chương 1',
      scope: 'gk',
      title: 'Linh kiện thụ động & Mạch điện cơ bản',
      desc: 'Điện trở, vạch màu, định luật Ohm, Kirchhoff (KVL/KCL), chẩn đoán lỗi & mạch quá độ RC/RL.',
      types: [
        {
          id: 'ch1_t1',
          name: 'Dạng 1.1: Lý thuyết linh kiện thụ động & Vạch màu điện trở',
          dynamic: false,
          source: 'GK 20211, 20221, 20241',
          questions: [
            {
              type: 'mcq',
              q: 'Để đo dòng điện chạy qua một linh kiện điện tử thụ động cần mắc Ampe-kế nối tiếp với linh kiện?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 0,
              exp: 'Ampe-kế có nội trở rất nhỏ và phải mắc nối tiếp với linh kiện để toàn bộ dòng điện cần đo chạy qua nó. Vôn-kế mới mắc song song.'
            },
            {
              type: 'mcq',
              q: 'Điện trở của một dây đồng là $20\\,\\Omega$ ở nhiệt độ $10^\\circ\\text{C}$. Ở nhiệt độ $60^\\circ\\text{C}$, giá trị điện trở của dây đồng sẽ thế nào?',
              options: ['Tăng', 'Giảm', 'Giữ nguyên'],
              ans: 0,
              exp: 'Kim loại (đồng) có hệ số nhiệt điện trở dương ($\\alpha > 0$), nên khi nhiệt độ tăng thì điện trở tăng.'
            },
            {
              type: 'mcq',
              q: 'Nếu một vật liệu có hệ số nhiệt điện trở âm thì nhiệt độ càng giảm thì tính dẫn điện cũng giảm và ngược lại?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 0,
              exp: 'Hệ số nhiệt điện trở âm (như chất bán dẫn): nhiệt độ giảm $\\Rightarrow$ điện trở $R$ tăng $\\Rightarrow$ độ dẫn điện ($1/R$) giảm.'
            },
            {
              type: 'mcq',
              q: 'Tổng giá trị điện trở của một mạch gồm 2 điện trở mắc song song có thể lớn hơn giá trị của điện trở nhỏ nhất trong mạch?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Với 2 điện trở mắc song song, $R_{td} = \\frac{R_1 R_2}{R_1+R_2} < \\min(R_1, R_2)$ luôn nhỏ hơn điện trở nhỏ nhất.'
            },
            {
              type: 'mcq',
              q: 'Tổng giá trị điện trở của một mạch gồm 2 điện trở mắc nối tiếp luôn lớn hơn giá trị của điện trở lớn nhất trong mạch?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 0,
              exp: 'Đúng. $R_{td} = R_1 + R_2 > \\max(R_1, R_2)$ (với $R_1, R_2 > 0$).'
            },
            {
              type: 'mcq',
              q: 'Công suất (Power) được định nghĩa là gì?',
              options: ['Tốc độ mà năng lượng được sử dụng', 'Thời gian được yêu cầu để sử dụng năng lượng', 'Nhiệt lượng tỏa ra', 'Năng lượng tích trữ'],
              ans: 0,
              exp: 'Công suất $P = \\frac{dW}{dt}$ là tốc độ tiêu thụ hoặc sinh ra năng lượng trong một đơn vị thời gian.'
            },
            {
              type: 'mcq',
              q: 'Dải màu thứ ba trên điện trở 4 vạch màu có chức năng gì?',
              options: ['Chỉ định giá trị chữ số thứ 3', 'Chỉ định hệ số nhân', 'Chỉ định sai số', 'Chỉ định công suất'],
              ans: 1,
              exp: 'Trên điện trở 4 vạch màu: Vạch 1 & 2 là 2 chữ số có nghĩa, Vạch 3 là hệ số nhân ($10^n$), Vạch 4 là sai số.'
            },
            {
              type: 'mcq',
              q: 'Theo quy ước vạch màu điện trở, màu nào tương ứng với chữ số 1 và chữ số 4?',
              options: ['Nâu (1) và Vàng (4)', 'Đỏ (1) và Cam (4)', 'Đen (1) và Xanh dương (4)', 'Cam (1) và Tím (4)'],
              ans: 0,
              exp: 'Thứ tự: Đen(0) - Nâu(1) - Đỏ(2) - Cam(3) - Vàng(4) - Lục(5) - Lam(6) - Tím(7) - Xám(8) - Trắng(9).'
            },
            {
              type: 'mcq',
              q: 'Điều kiện nào dưới đây thường KHÔNG thể xảy ra trong một mạch điện thực tế?',
              options: ['Có dòng điện và không có điện áp', 'Có điện áp và không có dòng điện', 'Có điện áp và có dòng điện', 'Không có dòng điện và không có điện áp'],
              ans: 0,
              exp: 'Trong mạch điện có điện trở thông thường (không phải siêu dẫn), muốn có dòng điện chạy qua bắt buộc phải có hiệu điện thế (điện áp).'
            },
            {
              type: 'mcq',
              q: 'Với cuộn cảm có độ tự cảm $L$ không đổi, dòng xoay chiều có tần số $f$ càng lớn thì càng dễ đi qua cuộn cảm?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Cảm kháng $Z_L = 2\\pi f L$. Khi tần số $f$ tăng thì $Z_L$ tăng, cuộn cảm cản trở dòng xoay chiều tần số cao mạnh hơn.'
            },
            {
              type: 'mcq',
              q: 'Điện dung của tụ điện phẳng chịu ảnh hưởng của yếu tố nào?',
              options: ['Diện tích bản cực', 'Khoảng cách giữa các bản cực', 'Chất điện môi giữa các bản cực', 'Tất cả các yếu tố đã liệt kê'],
              ans: 3,
              exp: 'Công thức $C = \\frac{\\varepsilon_0 \\varepsilon_r S}{d}$ phụ thuộc vào diện tích bản cực $S$, khoảng cách $d$ và hằng số điện môi $\\varepsilon_r$.'
            },
            {
              type: 'mcq',
              q: 'Cuộn cảm có thể được sử dụng để làm gì?',
              options: ['Chuyển đổi điện năng thành từ năng', 'Chống nhiễu trong mạch điện', 'Điều chỉnh tần số', 'Tất cả các phương án đã liệt kê'],
              ans: 3,
              exp: 'Cuộn cảm lưu trữ năng lượng dưới dạng từ trường, dùng làm bộ lọc nhiễu cao tần và kết hợp tụ điện trong mạch cộng hưởng điều chỉnh tần số.'
            }
          ]
        },
        {
          id: 'ch1_t2',
          name: 'Dạng 1.2: Định luật Ohm, Kirchhoff (KVL/KCL) & Biến thiên điện trở',
          dynamic: true,
          variants: [1, 2, 3, 4, 5],
          source: 'GK 20211, 20221, Thi thử 20221',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 5);
            if (sub === 1) {
              const E = randInt(5, 18);
              const R1 = randInt(20, 120);
              const R2 = randInt(30, 120);
              const askPower = Math.random() < 0.6;
              const I = E / (R1 + R2);
              if (askPower) {
                const P2 = I * I * R2;
                return {
                  type: 'numeric',
                  q: `Cho mạch điện nối tiếp như hình với $E = ${E}\\text{ V}$, $R_1 = ${R1}\\,\\Omega$, $R_2 = ${R2}\\,\\Omega$. Tính công suất tiêu thụ $P$ trên điện trở $R_2$?`,
                  diagram: SVG.seriesR(E, R1, R2),
                  ans: round(P2, 3),
                  unit: 'W',
                  decimals: 3,
                  exp: `Dòng điện toàn mạch: $I = \\frac{E}{R_1+R_2} = \\frac{${E}}{${R1}+${R2}} = ${fmt(I, 4)}\\text{ A}$.<br>Công suất trên $R_2$: $P_2 = I^2 R_2 = ${fmt(P2, 3)}\\text{ W}$.`
                };
              } else {
                return {
                  type: 'numeric',
                  q: `Cho mạch điện nối tiếp như hình với $E = ${E}\\text{ V}$, $R_1 = ${R1}\\,\\Omega$, $R_2 = ${R2}\\,\\Omega$. Tính dòng điện $I$ trong mạch?`,
                  diagram: SVG.seriesR(E, R1, R2),
                  ans: round(I, 3),
                  unit: 'A',
                  decimals: 3,
                  exp: `Áp dụng định luật Ohm: $I = \\frac{E}{R_1 + R_2} = \\frac{${E}}{${R1 + R2}} = ${fmt(I, 3)}\\text{ A}$.`
                };
              }
            }
            if (sub === 2) {
              const E = randInt(9, 25);
              const V1 = round(randInt(20, 95) / 10, 1);
              const V2 = round(randInt(20, 95) / 10, 1);
              const Vx = round(E - V1 + V2, 3);
              return {
                type: 'numeric',
                q: `Sử dụng định luật Kirchhoff về điện áp (KVL), tìm giá trị điện áp $V_x$ trong mạch kín như hình, biết $E = ${E}\\text{ V}$, $V_1 = ${V1}\\text{ V}$, $V_2 = ${V2}\\text{ V}$.`,
                diagram: SVG.kvlLoop(E, V1, V2),
                ans: Vx,
                unit: 'V',
                decimals: 3,
                exp: `Đi theo chiều kim đồng hồ quanh vòng kín: $+E - V_1 - V_x + V_2 = 0 \\Rightarrow V_x = E - V_1 + V_2 = ${E} - ${V1} + ${V2} = ${fmt(Vx, 3)}\\text{ V}$.`
              };
            }
            if (sub === 3) {
              // Parallel bridge from 20211
              const Va = pick([24, 20, 18, 30]);
              const Vb = pick([-8, -6, -4, -10]);
              const dV = Va - Vb;
              const R1 = 12, R2 = 8, R3 = 4;
              const I = dV / R1 + dV / R2 + dV / R3;
              const P4 = (dV * dV) / R3;
              const correct = `$I = ${fmt(I, 2)}\\text{ A},\\; P_{4\\Omega} = ${fmt(P4, 0)}\\text{ W}$`;
              const opts = shuffle([
                correct,
                `$I = ${fmt(I, 2)}\\text{ A},\\; P_{4\\Omega} = ${fmt((Va * Va) / R3, 0)}\\text{ W}$`,
                `$I = ${fmt(Va / R1 + Va / R2 + Va / R3, 2)}\\text{ A},\\; P_{4\\Omega} = ${fmt(P4, 0)}\\text{ W}$`,
                `$I = ${fmt(dV / (R1 + R2 + R3), 2)}\\text{ A},\\; P_{4\\Omega} = ${fmt(P4 / 2, 0)}\\text{ W}$`
              ]);
              return {
                type: 'mcq',
                q: `Ba điện trở $12\\,\\Omega$, $8\\,\\Omega$, $4\\,\\Omega$ mắc song song giữa nút điện thế $+${Va}\\text{ V}$ và nút điện thế $${Vb}\\text{ V}$. Giá trị dòng tổng $I$ và công suất $P_{4\\Omega}$ trên điện trở $4\\,\\Omega$ là bao nhiêu?`,
                options: opts,
                ans: opts.indexOf(correct),
                exp: `Hiệu điện thế hai đầu 3 nhánh song song là $U = ${Va} - (${Vb}) = ${dV}\\text{ V}$.<br>$I = \\frac{${dV}}{12} + \\frac{${dV}}{8} + \\frac{${dV}}{4} = ${fmt(I, 2)}\\text{ A}$.<br>$P_{4\\Omega} = \\frac{U^2}{4} = \\frac{${dV}^2}{4} = ${fmt(P4, 0)}\\text{ W}$.`
              };
            }
            if (sub === 4) {
              const cases = [
                {
                  q: 'Trong mạch $V_s$ nối tiếp $R_1$ rồi nối tiếp $(R_2 // R_3)$ như hình, nếu GIẢM giá trị của $R_3$ thì công suất tiêu thụ trên $R_2$ như thế nào?',
                  options: ['Tăng', 'Giảm', 'Không thay đổi'],
                  ans: 1,
                  exp: '$R_3$ giảm $\\Rightarrow R_{23}$ giảm $\\Rightarrow R_{td}$ giảm $\\Rightarrow I$ tăng $\\Rightarrow V_1 = I R_1$ tăng $\\Rightarrow V_{23} = V_s - V_1$ giảm $\\Rightarrow P_2 = V_{23}^2 / R_2$ giảm.'
                },
                {
                  q: 'Trong mạch $V_s$ nối tiếp $R_1$ rồi nối tiếp $(R_2 // R_3)$ như hình, nếu TĂNG giá trị của $R_3$ thì công suất tiêu thụ trên $R_2$ như thế nào?',
                  options: ['Tăng', 'Giảm', 'Không thay đổi'],
                  ans: 0,
                  exp: '$R_3$ tăng $\\Rightarrow R_{23}$ tăng $\\Rightarrow R_{td}$ tăng $\\Rightarrow I$ giảm $\\Rightarrow V_1$ giảm $\\Rightarrow V_{23} = V_s - V_1$ tăng $\\Rightarrow P_2 = V_{23}^2 / R_2$ tăng.'
                },
                {
                  q: 'Trong mạch $V_s$ nối tiếp $R_1$ rồi nối tiếp $(R_2 // R_3)$ như hình, nếu GIẢM giá trị của $R_1$ thì hiện tượng gì xảy ra?',
                  options: ['Tăng dòng qua $R_3$', 'Giảm dòng qua $R_3$', 'Tăng điện áp rơi trên $R_1$', 'Không có đáp án đúng'],
                  ans: 0,
                  exp: '$R_1$ giảm $\\Rightarrow R_{td}$ giảm $\\Rightarrow I$ tăng $\\Rightarrow V_{23} = I \\cdot R_{23}$ tăng $\\Rightarrow I_3 = V_{23} / R_3$ tăng.'
                }
              ];
              const c = pick(cases);
              return { type: 'mcq', diagram: SVG.r1ParR2R3(), ...c };
            }
            // sub === 5: dependent source KCL/KVL
            const I = pick([10, 8, 12, 15]);
            const k = 0.4;
            const Idep = round(k * I, 1);
            const Ix = -(I + Idep);
            const opts = shuffle([`${Ix} A`, `${-Ix} A`, `${round(I - Idep, 1)} A`, `${round(Idep - I, 1)} A`]);
            return {
              type: 'mcq',
              q: `Tại một nút mạch có 3 nhánh: dòng $I = ${I}\\text{ A}$ đi VÀO nút từ bên trái, dòng $0.4I$ (nguồn dòng phụ thuộc) đi VÀO nút từ bên phải, và dòng $I_x$ đi VÀO nút từ nhánh dưới. Giá trị của $I_x$ là bao nhiêu?`,
              options: opts,
              ans: opts.indexOf(`${Ix} A`),
              exp: `Áp dụng KCL tại nút: tổng các dòng đi vào nút bằng 0: $I + 0.4I + I_x = 0 \\Rightarrow I_x = -1.4I = -1.4 \\times ${I} = ${Ix}\\text{ A}$.`
            };
          }
        },
        {
          id: 'ch1_t3',
          name: 'Dạng 1.3: Chẩn đoán lỗi mạch (Hở/Ngắn mạch) & Công tắc chia áp',
          dynamic: false,
          source: 'GK 20241, Thi thử GK 20241',
          questions: [
            {
              type: 'mcq',
              q: 'Cho mạch gồm nguồn $V_S = 10\\text{ V}$ nối tiếp Ampe-kế và điện trở $R = 1\\text{ k}\\Omega$, có Vôn-kế mắc song song với nguồn $V_S$. Nếu Ampe-kế chỉ $0\\text{ A}$ và Vôn-kế chỉ $0\\text{ V}$ thì nguyên nhân hợp lý là gì?',
              options: ['Điện trở R bị ngắn mạch', 'Điện trở R bị hở mạch', 'Nguồn áp bị hỏng'],
              ans: 2,
              exp: 'Nếu R hở mạch thì Vôn-kế đo nguồn vẫn phải chỉ $10\\text{ V}$. Vì cả Vôn-kế đo nguồn đều chỉ $0\\text{ V}$ nên nguồn áp bị hỏng.'
            },
            {
              type: 'mcq',
              q: 'Mạch nối tiếp gồm nguồn $10\\text{ V}$ và 5 điện trở $R_1..R_5$ đều bằng $100\\,\\Omega$. Ampe-kế toàn mạch chỉ $25\\text{ mA}$, Vôn-kế đo hai đầu $R_3$ chỉ $0\\text{ V}$. Kết luận nào đúng?',
              options: ['Điện trở R1 bị ngắn mạch', 'Điện trở R2 bị ngắn mạch', 'Điện trở R3 bị ngắn mạch', 'Không thể kết luận'],
              ans: 2,
              exp: 'Nếu mạch bình thường $R_{td} = 500\\,\\Omega \\Rightarrow I = 20\\text{ mA}$. Thực tế $I = 25\\text{ mA} \\Rightarrow R_{td} = 10/0.025 = 400\\,\\Omega$ (mất 1 điện trở $100\\,\\Omega$). Đo trên $R_3$ được $0\\text{ V}$ chứng tỏ $R_3$ bị ngắn mạch.'
            },
            {
              type: 'mcq',
              q: 'Mạch gồm 3 điện trở mắc song song: $R_1 = 560\\,\\Omega$, $R_2 = 270\\,\\Omega$, $R_3 = 330\\,\\Omega$. Ohm-kế đo điện trở tương đương toàn mạch được $207.6\\,\\Omega$. Kết luận nào đúng?',
              options: ['Điện trở R1 bị hở (hỏng)', 'Điện trở R2 bị hở (hỏng)', 'Điện trở R3 bị hở (hỏng)', 'Không thể kết luận'],
              ans: 1,
              exp: 'Kiểm tra: $R_1 // R_3 = \\frac{560 \\times 330}{560 + 330} \\approx 207.64\\,\\Omega$, trùng khớp với số chỉ đồng hồ! Vậy $R_2$ bị hở mạch.'
            },
            {
              type: 'mcq',
              q: 'Mạch gồm 3 điện trở mắc song song: $R_1 = 680\\,\\Omega$, $R_2 = 3.3\\text{ k}\\Omega$, $R_3 = 1.0\\text{ k}\\Omega$. Ohm-kế đo điện trở tương đương toàn mạch được $404.8\\,\\Omega$. Kết luận nào đúng?',
              options: ['Điện trở R1 bị hở (hỏng)', 'Điện trở R2 bị hở (hỏng)', 'Điện trở R3 bị hở (hỏng)', 'Không thể kết luận'],
              ans: 1,
              exp: 'Kiểm tra: $R_1 // R_3 = \\frac{680 \\times 1000}{680 + 1000} = 404.76\\,\\Omega \\approx 404.8\\,\\Omega$. Vậy $R_2$ bị hở mạch.'
            },
            {
              type: 'mcq',
              q: 'Mạch nối tiếp gồm nguồn $5\\text{ V}$ và 4 điện trở $R_1, R_2, R_3, R_4$. Đo Vôn-kế: Bước 1 đo qua $(R_1+R_2) = 0\\text{ V}$; Bước 2 đo qua $(R_3+R_4) = 5\\text{ V}$; Bước 3 đo qua $R_3 = 5\\text{ V}$. Điện trở nào bị hở mạch?',
              options: ['R1 bị hở', 'R2 bị hở', 'R3 bị hở', 'R4 bị hở'],
              ans: 2,
              exp: 'Trong mạch nối tiếp có linh kiện hở mạch, dòng $I=0$ nên điện áp trên các điện trở tốt bằng $0\\text{ V}$, còn toàn bộ điện áp nguồn ($5\\text{ V}$) rơi trên điện trở bị hở ($R_3$).'
            },
            {
              type: 'mcq',
              q: 'Mạch chia áp gồm nguồn $18\\text{ V}$ nối tiếp $R_1=1.8\\text{ k}\\Omega$, $R_2=1.0\\text{ k}\\Omega$, $R_3=820\\,\\Omega$, $R_4=560\\,\\Omega$ qua công tắc (D nối sau $R_1$, C nối sau $R_2$, B nối sau $R_3$, A nối sau $R_4$) xuống $R_5$ về GND. Khi công tắc ở D, dòng qua $R_5$ là $6\\text{ mA}$. Khi chuyển công tắc sang C, điện áp rơi trên $R_3$ là bao nhiêu?',
              options: ['0.0 V', '4.5 V', '5.4 V', '8.1 V'],
              ans: 0,
              exp: 'Khi công tắc ở vị trí C, dòng điện chạy qua $R_1 \\to R_2 \\to R_5 \\to \\text{GND}$. Nhánh chứa $R_3, R_4$ bị hở nên không có dòng qua $R_3 \\Rightarrow V_{R3} = 0.0\\text{ V}$.'
            },
            {
              type: 'mcq',
              q: 'Mạch phân áp có nguồn $120\\text{ V}$ nối tiếp 3 điện trở $R_1 = R_2 = R_3 = 10\\text{ k}\\Omega$ xuống đất (điểm A ở $120\\text{ V}$, điểm B giữa $R_1$ và $R_2$, điểm C giữa $R_2$ và $R_3$). Tải $R_L = 330\\text{ k}\\Omega$ được nối vào điểm A (vị trí $V_1$). Điện áp tại điểm B là bao nhiêu?',
              options: ['80.0 V', '78.4 V', '79.6 V', '120 V'],
              ans: 0,
              exp: 'Khi công tắc ở vị trí $V_1$ (nối trực tiếp nguồn $120\\text{ V}$), tải $R_L$ mắc song song với nguồn lý tưởng nên không ảnh hưởng đến nhánh chia áp $R_1, R_2, R_3$. Do đó $V_B = 120 \\cdot \\frac{R_2 + R_3}{R_1 + R_2 + R_3} = 120 \\cdot \\frac{20}{30} = 80.0\\text{ V}$.'
            },
            {
              type: 'mcq',
              q: 'Một nút mạch có điện thế cố định $+24\\text{ V}$ nối qua 3 nhánh: nhánh 1 nối điện trở $10\\text{ k}\\Omega$ xuống GND; nhánh 2 nối điện trở $4\\text{ k}\\Omega$ tới nguồn $+8\\text{ V}$; nhánh 3 nối điện trở $2\\text{ k}\\Omega$ xuống GND. Điện áp $V$ rơi trên điện trở $2\\text{ k}\\Omega$ là bao nhiêu?',
              options: ['24 V', '12 V', '8 V', '32 V'],
              ans: 0,
              exp: 'Vì nút chung được giữ trực tiếp ở $+24\\text{ V}$ và đầu kia của điện trở $2\\text{ k}\\Omega$ nối đất ($0\\text{ V}$), nên điện áp rơi trên nó bằng đúng $24\\text{ V}$.'
            }
          ]
        },
        {
          id: 'ch1_t4',
          name: 'Dạng 1.4: Mạch quá độ RC & RL',
          dynamic: true,
          variants: [1, 2, 3, 5, 4],
          source: 'GK 20221, CK 20232, Thi thử 20241',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 5);
            if (sub === 5) {
              const Vs = pick([10, 12, 15, 20]);
              const R1 = pick([1, 2]);
              const I0 = Vs / R1;
              const opts = shuffle([`${I0} mA`, `${round(I0 * 0.37, 2)} mA`, `${round(I0 * 0.63, 2)} mA`, '0 A']);
              return {
                type: 'mcq',
                q: `Mạch RL gồm nguồn $V_S = ${Vs}\\text{ V}$ qua công tắc nối tiếp $R_1 = ${R1}\\text{ k}\\Omega$ và cuộn cảm $L = 10\\text{ mH}$ (mắc song song với nhánh $R_2$ qua Ampe-kế). Sau khi mạch ổn định, người ta MỞ khóa tại $t = 0$. Dòng điện qua $R_2$ ngay tại thời điểm $t = 0$ là bao nhiêu?`,
                options: opts,
                ans: opts.indexOf(`${I0} mA`),
                exp: `Dòng qua cuộn cảm không thể thay đổi đột ngột: $i_L(0^+) = i_L(0^-) = \\frac{V_S}{R_1} = \\frac{${Vs}}{${R1}\\text{ k}\\Omega} = ${I0}\\text{ mA}$. Khi mở khóa, toàn bộ dòng này xả qua $R_2$ nên $i_{R2}(0) = ${I0}\\text{ mA}$.`
              };
            }
            if (sub === 1) {
              const R = randInt(2, 12); // kOhm
              const C = randInt(10, 40); // uF
              const tau = R * C; // ms
              const t99 = 5 * tau;
              const opts = shuffle([`${t99} ms`, `${tau} ms`, `${10 * tau} ms`, `${round(0.7 * tau, 1)} ms`]);
              return {
                type: 'mcq',
                q: `Trong mạch RC như hình có $R = ${R}\\text{ k}\\Omega$, $C = ${C}\\,\\mu\\text{F}$. Sau bao lâu thì tụ $C$ được nạp/xả gần như hoàn toàn ($99\\%$)?`,
                diagram: SVG.rcCircuit(R, C),
                options: opts,
                ans: opts.indexOf(`${t99} ms`),
                exp: `Hằng số thời gian $\\tau = R \\cdot C = ${R}\\times 10^3 \\times ${C}\\times 10^{-6} = ${tau}\\text{ ms}$.<br>Thời gian nạp/xả gần hoàn toàn ($99\\%$) là $t = 5\\tau = 5 \\times ${tau} = ${t99}\\text{ ms}$.`
              };
            }
            if (sub === 2) {
              const Vmax = pick([10, 12, 15, 20]);
              const fiveTau = pick([100, 110, 125, 150]);
              const tau = fiveTau / 5;
              const t = randInt(4, 15);
              const vt = Vmax * Math.exp(-t / tau);
              const correct = `${fmt(vt, 2)} V`;
              const opts = shuffle([
                correct,
                `${fmt(Vmax * (1 - Math.exp(-t / tau)), 2)} V`,
                `${fmt(Vmax * Math.exp(-t / fiveTau), 2)} V`,
                `${fmt(Vmax / 2, 2)} V`
              ]);
              return {
                type: 'mcq',
                q: `Điện áp xả trên tụ trong mạch RC tuân theo hàm $v(t) = V_{\\max} e^{-t/\\tau}$ với $V_{\\max} = ${Vmax}\\text{ V}$ và đồ thị cho biết $5\\tau = ${fiveTau}\\text{ ms}$. Tính điện áp rơi trên tụ tại thời điểm $t = ${t}\\text{ ms}$?`,
                options: opts,
                ans: opts.indexOf(correct),
                exp: `Ta có $\\tau = \\frac{5\\tau}{5} = \\frac{${fiveTau}}{5} = ${tau}\\text{ ms}$.<br>$v(${t}) = ${Vmax} \\cdot e^{-${t}/${tau}} = ${fmt(vt, 2)}\\text{ V}$.`
              };
            }
            if (sub === 3) {
              const Vs = pick([10, 12, 15, 20]);
              const R = pick([1, 2, 4]); // kOhm
              const Imax = Vs / R; // mA
              const k = pick([1, 2, 3, 4]);
              const pctMap = { 1: 0.63, 2: 0.86, 3: 0.95, 4: 0.98 };
              const val = round(Imax * pctMap[k], 2);
              const opts = shuffle([`${val} mA`, `${round(val / 10, 3)} mA`, `${round(val * 10, 1)} mA`, `${round(Imax, 2)} mA`]);
              return {
                type: 'mcq',
                q: `Mạch RL nối tiếp gồm nguồn $V_S = ${Vs}\\text{ V}$, điện trở $R = ${R}\\text{ k}\\Omega$, cuộn cảm $L = 10\\text{ mH}$. Tại thời điểm $t = ${k}\\tau$ sau khi đóng khóa (dòng đạt $${pctMap[k]*100}\\%\\,I_{\\max}$), giá trị dòng điện qua cuộn cảm là bao nhiêu?`,
                options: opts,
                ans: opts.indexOf(`${val} mA`),
                exp: `Dòng cực đại $I_{\\max} = \\frac{V_S}{R} = \\frac{${Vs}}{${R}\\text{ k}\\Omega} = ${Imax}\\text{ mA}$.<br>Tại $t = ${k}\\tau$: $i = ${pctMap[k]*100}\\% \\times ${Imax} = ${val}\\text{ mA}$.`
              };
            }
            return {
              type: 'mcq',
              q: 'Trong pha nạp của cuộn cảm $L$ qua điện trở $R$ cố định, ba đường cong quá độ $i_L(t)$ ứng với $L_1, L_2, L_3$ có $L_1$ đạt giá trị ổn định $E/R$ nhanh nhất, tiếp theo là $L_2$, và chậm nhất là $L_3$. Mối quan hệ nào đúng?',
              options: ['$L_1 < L_2 < L_3$', '$L_1 > L_2 > L_3$', '$L_1 = L_2 = L_3$', 'Không xác định được'],
              ans: 0,
              exp: 'Hằng số thời gian $\\tau = L/R$. Thời gian quá độ càng ngắn (lên càng nhanh) thì $\\tau$ càng nhỏ $\\Rightarrow L$ càng nhỏ. Vậy $L_1 < L_2 < L_3$.'
            };
          }
        }
      ]
    },
    {
      id: 'ch2',
      code: 'Chương 2',
      scope: 'gk',
      title: 'Chất bán dẫn & Diode',
      desc: 'Cấu trúc bán dẫn Si/Ge/GaAs, pha tạp n/p, tiếp giáp p-n, phân tích mạch Diode DC & Chỉnh lưu.',
      types: [
        {
          id: 'ch2_t1',
          name: 'Dạng 2.1: Lý thuyết chất bán dẫn & Lớp tiếp giáp p-n',
          dynamic: false,
          source: 'GK 20211, 20221, Thi thử 20221, 20241',
          questions: [
            {
              type: 'mcq',
              q: 'Trong một nguyên tử, electron càng gần hạt nhân càng có năng lượng cao?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Electron ở lớp vỏ càng gần hạt nhân thì mức năng lượng càng THẤP (liên kết chặt với hạt nhân hơn).'
            },
            {
              type: 'mcq',
              q: 'Trong tinh thể Si/Ge (Silicon/Germanium), mỗi nguyên tử có bao nhiêu electron hóa trị và tạo tối đa bao nhiêu liên kết hóa trị?',
              options: ['2', '4', '6', '8'],
              ans: 1,
              exp: 'Si và Ge thuộc nhóm IV nên có 4 electron hóa trị và tạo 4 liên kết cộng hóa trị với 4 nguyên tử lân cận.'
            },
            {
              type: 'mcq',
              q: 'Trong chất bán dẫn pha tạp chất loại n trên nền Si, nguyên tử cho (donor) có mấy electron hóa trị?',
              options: ['3', '4', '5', '6'],
              ans: 2,
              exp: 'Để tạo bán dẫn loại n (thừa electron tự do), cần pha tạp nguyên tố nhóm V có 5 electron hóa trị (như P, As, Sb).'
            },
            {
              type: 'mcq',
              q: 'Để tạo chất bán dẫn loại p trên nền Si thì cần pha thêm nguyên tố nào (nguyên tử nhận có 3 electron hóa trị)?',
              options: ['Nitơ (N)', 'Phốt-pho (P)', 'A-sen (As)', 'Nhôm (Al)'],
              ans: 3,
              exp: 'Nhôm (Al), Bo (B), Gali (Ga) thuộc nhóm III có 3 electron hóa trị, tạo lỗ trống (bán dẫn loại p).'
            },
            {
              type: 'mcq',
              q: 'Quá trình thêm các nguyên tử tạp chất (impurity atoms) vào chất bán dẫn thuần khiết gọi là gì?',
              options: ['Kết tinh (crystallization)', 'Tái tổ hợp (recombination)', 'Liên kết (bonding)', 'Pha tạp (doping)'],
              ans: 3,
              exp: 'Quá trình đưa tạp chất vào bán dẫn thuần để tăng độ dẫn điện và tạo loại n/p gọi là pha tạp (doping).'
            },
            {
              type: 'mcq',
              q: 'Chọn câu trả lời đúng về sự khuếch tán tại lớp tiếp giáp p-n của Diode khi mới hình thành:',
              options: [
                'Lỗ trống khuếch tán từ p sang n, electron khuếch tán từ n sang p',
                'Lỗ trống khuếch tán từ n sang p, electron khuếch tán từ p sang n',
                'Lỗ trống và electron đều khuếch tán từ p sang n',
                'Không có đáp án đúng'
              ],
              ans: 0,
              exp: 'Hạt dẫn khuếch tán từ nơi có nồng độ cao sang nơi có nồng độ thấp: lỗ trống từ miền p sang n, electron từ miền n sang p.'
            },
            {
              type: 'mcq',
              q: 'Một lớp tiếp giáp p-n có hàng rào thế năng khoảng $0.7\\text{ V}$. Cách nào có thể giảm hàng rào thế năng xuống còn $0.6\\text{ V}$?',
              options: ['Giảm nhiệt độ cho lớp tiếp giáp', 'Tăng nhiệt độ cho lớp tiếp giáp', 'Tăng điện áp phân cực thuận', 'Giảm điện áp phân cực thuận'],
              ans: 1,
              exp: 'Hàng rào thế năng giảm khoảng $2\\text{ mV}$ cho mỗi $1^\\circ\\text{C}$ tăng lên của nhiệt độ. Do đó tăng nhiệt độ sẽ làm giảm hàng rào thế năng.'
            },
            {
              type: 'mcq',
              q: 'Đối với lớp tiếp giáp p-n, hàng rào thế năng và độ rộng vùng nghèo có mối liên hệ thế nào?',
              options: [
                'Hàng rào thế năng càng lớn thì độ rộng vùng nghèo càng lớn',
                'Hàng rào thế năng càng lớn thì độ rộng vùng nghèo càng nhỏ',
                'Không có mối liên hệ',
                'Không có đáp án đúng'
              ],
              ans: 0,
              exp: 'Vùng nghèo càng rộng thì lượng ion tích điện trái dấu hai bên càng nhiều, tạo ra điện trường và hàng rào thế năng càng lớn.'
            },
            {
              type: 'mcq',
              q: 'Với đặc tính Volt-Ampere lý tưởng, mạch tương đương một chiều của Diode khi phân cực thuận và phân cực ngược lần lượt là:',
              options: ['Ngắn mạch và Hở mạch', 'Hở mạch và Ngắn mạch', 'Nguồn áp và Nguồn dòng', 'Nguồn dòng và Hở mạch'],
              ans: 0,
              exp: 'Diode lý tưởng: phân cực thuận dẫn hoàn toàn (ngắn mạch, $V_D=0$), phân cực ngược không dẫn (hở mạch, $I_D=0$).'
            }
          ]
        },
        {
          id: 'ch2_t2',
          name: 'Dạng 2.2: Phân tích mạch Diode một chiều (DC)',
          dynamic: true,
          variants: [1, 2, 3, 4],
          source: 'GK 20221, Thi thử GK/CK 20221, 20241',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 4);
            if (sub === 4) {
              const isBridge = Math.random() < 0.5;
              if (isBridge) {
                const V = 30;
                const R1 = pick([1.0, 2.0]), R2 = pick([1.5, 1.0]);
                const R3 = 4.7, R4 = 4.7;
                const Va = V * R2 / (R1 + R2);
                const Vb = V * R4 / (R3 + R4);
                const forward = Va > Vb;
                return {
                  type: 'mcq',
                  q: `Trong mạch cầu diode có nguồn $V = ${V}\\text{ V}$, nhánh trái gồm $R_1 = ${R1}\\text{ k}\\Omega$ (trên) và $R_2 = ${R2}\\text{ k}\\Omega$ (dưới); nhánh phải gồm $R_3 = ${R3}\\text{ k}\\Omega$ (trên) và $R_4 = ${R4}\\text{ k}\\Omega$ (dưới). Diode D nối từ điểm giữa nhánh trái (Anode) sang điểm giữa nhánh phải (Cathode). Phát biểu "Diode D phân cực thuận" là đúng hay sai?`,
                  options: ['Đúng (True)', 'Sai (False)'],
                  ans: forward ? 0 : 1,
                  exp: `Khi hở mạch diode: $V_A = ${V}\\cdot\\frac{${R2}}{${R1}+${R2}} = ${fmt(Va,2)}\\text{ V}$, $V_K = ${V}\\cdot\\frac{${R4}}{${R3}+${R4}} = ${fmt(Vb,2)}\\text{ V}$. Vì $V_A ${forward ? '>' : '<'} V_K$ nên diode phân cực <b>${forward ? 'thuận' : 'ngược'}</b>.`
                };
              } else {
                const rev = Math.random() < 0.5;
                return {
                  type: 'mcq',
                  q: `Trong mạch điện như hình với $V = 100\\text{ V}$, $R = 56\\,\\Omega$ (cực ${rev ? 'âm' : 'dương'} của nguồn nối về phía Cathode của diode D). Diode D đang phân cực thuận, đúng hay sai?`,
                  diagram: SVG.diodeSimpleBias(rev),
                  options: ['Đúng (True)', 'Sai (False)'],
                  ans: rev ? 0 : 1,
                  exp: rev
                    ? 'Đúng! Nguồn có cực âm ở bên trái (kéo Cathode của D xuống mức âm so với đất ở Anode), nên $V_A > V_K \\Rightarrow$ Diode phân cực thuận.'
                    : 'Sai! Nguồn có cực dương nối về Cathode của D (kéo Cathode lên cao hơn Anode nối đất), nên $V_A < V_K \\Rightarrow$ Diode phân cực ngược.'
                };
              }
            }
            if (sub === 1) {
              const V = randInt(7, 15);
              const VD = 0.7;
              const R1 = randInt(15, 55);
              const R2 = randInt(20, 45);
              const R3 = randInt(20, 55);
              const Vth = V * R2 / (R1 + R2);
              const Rth = (R1 * R2) / (R1 + R2);
              const ID = Vth > VD ? (Vth - VD) / (Rth + R3) : 0;
              return {
                type: 'numeric',
                q: `Cho mạch điện có diode như hình với $V = ${V}\\text{ V}$, $V_D = ${VD}\\text{ V}$, $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$, $R_3 = ${R3}\\text{ k}\\Omega$. Tìm dòng điện qua Diode $I_D$?`,
                diagram: SVG.diodeDivider(V, R1, R2, R3),
                ans: round(ID, 3),
                unit: 'mA',
                decimals: 3,
                exp: `Biến đổi tương đương Thevenin phía trái Diode:<br>$V_{TH} = V\\frac{R_2}{R_1+R_2} = ${V}\\cdot\\frac{${R2}}{${R1+R2}} = ${fmt(Vth, 3)}\\text{ V}$.<br>$R_{TH} = R_1 // R_2 = \\frac{${R1}\\cdot${R2}}{${R1+R2}} = ${fmt(Rth, 3)}\\text{ k}\\Omega$.<br>Vì $V_{TH} > 0.7\\text{ V}$, diode phân cực thuận: $I_D = \\frac{V_{TH} - V_D}{R_{TH} + R_3} = ${fmt(ID, 3)}\\text{ mA}$.`
              };
            }
            if (sub === 2) {
              const ask = pick(['VAB', 'I1', 'I2']);
              if (ask === 'VAB') {
                return {
                  type: 'mcq',
                  q: 'Trong mạch điện như hình (nguồn trái $10\\text{ V}$ cực $+$ ở trên, nguồn phải $20\\text{ V}$ cực $-$ ở trên, Diode nối từ B lên A, $V_\\gamma = 0.7\\text{ V}$). Giá trị $V_{AB}$ là bao nhiêu?',
                  diagram: SVG.diodeDualSource(),
                  options: ['-0.7 V', '0.7 V', '-5 V', '15 V'],
                  ans: 0,
                  exp: 'Giả sử diode hở mạch: $V_A = \\frac{10 + (-20)}{2} = -5\\text{ V} < V_B = 0\\text{ V}$. Vì Anode ở B (0V) > Cathode ở A (-5V) nên Diode phân cực thuận! Do đó $V_B - V_A = 0.7\\text{ V} \\Rightarrow V_{AB} = V_A - V_B = -0.7\\text{ V}$.'
                };
              } else if (ask === 'I1') {
                return {
                  type: 'mcq',
                  q: 'Trong mạch điện như hình ($V_\\gamma = 0.7\\text{ V}$), giá trị dòng $I_1$ (chiều từ A sang trái) là bao nhiêu?',
                  diagram: SVG.diodeDualSource(),
                  options: ['-1.07 mA', '1.07 mA', '1.5 mA', '-1.5 mA'],
                  ans: 0,
                  exp: 'Diode dẫn nên $V_A = -0.7\\text{ V}$. Dòng $I_1 = \\frac{V_A - 10}{10\\text{ k}\\Omega} = \\frac{-0.7 - 10}{10} = -1.07\\text{ mA}$.'
                };
              } else {
                return {
                  type: 'mcq',
                  q: 'Trong mạch điện như hình ($V_\\gamma = 0.7\\text{ V}$), giá trị dòng $I_2$ (chiều từ A sang phải) là bao nhiêu?',
                  diagram: SVG.diodeDualSource(),
                  options: ['1.93 mA', '-1.93 mA', '1.5 mA', '-1.5 mA'],
                  ans: 0,
                  exp: 'Diode dẫn nên $V_A = -0.7\\text{ V}$. Dòng $I_2 = \\frac{V_A - (-20)}{10\\text{ k}\\Omega} = \\frac{-0.7 + 20}{10} = 1.93\\text{ mA}$.'
                };
              }
            }
            // sub === 3: 2 series diodes
            const Vs1 = pick([25, 20, 15]);
            const Vs2 = pick([8, 6, 5]);
            return {
              type: 'mcq',
              q: `Cho mạch gồm nguồn $V_{S1} = ${Vs1}\\text{ V}$ nối tiếp $D_1$ (Anode tại A, Cathode tại B) nối tiếp $R = 1\\text{ k}\\Omega$ nối tiếp $D_2$ (cùng chiều) tới nguồn $V_{S2} = ${Vs2}\\text{ V}$ (cả 2 diode có $V_\\gamma = 0.7\\text{ V}$). Điện áp $V_{AB}$ (điểm A so với điểm B) là bao nhiêu?`,
              options: ['0.7 V', '-0.7 V', `${Vs1} V`, `${Vs1 - 0.7} V`],
              ans: 0,
              exp: `Vì $V_{S1} = ${Vs1}\\text{ V} > V_{S2} + 2V_\\gamma = ${Vs2 + 1.4}\\text{ V}$ nên cả 2 diode đều phân cực thuận. Do đó sụt áp trên $D_1$ là $V_{AB} = 0.7\\text{ V}$.`
            };
          }
        },
        {
          id: 'ch2_t3',
          name: 'Dạng 2.3: Mạch chỉnh lưu & Chẩn đoán lỗi nguồn DC',
          dynamic: true,
          variants: [1, 2],
          source: 'GK 20211, 20221, 20241, CK 20232',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 5);
            if (sub === 1) {
              const Vp_in = pick([60, 80, 100, 120]);
              const ratio = pick([2, 4, 5, 10]);
              const Vp_sec = Vp_in / ratio;
              const isBridge = Math.random() < 0.5;
              const Vout = round(Vp_sec - (isBridge ? 1.4 : 0.7), 1);
              const opts = shuffle([
                `${Vout} V`,
                `${round(Vp_sec, 1)} V`,
                `${round(Vp_sec - (isBridge ? 0.7 : 1.4), 1)} V`,
                `${round(Vp_sec - 0.3, 1)} V`
              ]);
              return {
                type: 'mcq',
                q: `Cho mạch chỉnh lưu ${isBridge ? 'cầu (4 diode)' : 'nửa chu kỳ (1 diode)'} qua biến áp tỉ lệ $${ratio}:1$ với điện áp đỉnh sơ cấp $V_{p(\\text{pri})} = ${Vp_in}\\text{ V}$, các diode Si có $V_\\gamma = 0.7\\text{ V}$. Điện áp cực đại rơi trên tải $R_L$ là bao nhiêu?`,
                options: opts,
                ans: opts.indexOf(`${Vout} V`),
                exp: `Điện áp đỉnh thứ cấp: $V_{p(\\text{sec})} = \\frac{${Vp_in}}{${ratio}} = ${Vp_sec}\\text{ V}$.<br>Chỉnh lưu ${isBridge ? 'cầu có 2 diode dẫn mỗi nửa chu kỳ nên $V_{p(\\text{out})} = V_{p(\\text{sec})} - 2\\times 0.7 = ' + Vout + '\\text{ V}$' : 'nửa chu kỳ có 1 diode dẫn nên $V_{p(\\text{out})} = V_{p(\\text{sec})} - 0.7 = ' + Vout + '\\text{ V}$'}.`
              };
            }
            const statics = [
              {
                type: 'mcq',
                q: 'Trong nửa chu kỳ dương của điện áp vào mạch chỉnh lưu cầu (4 diode) thì có:',
                options: ['Hai diode phân cực thuận, hai diode phân cực ngược', 'Tất cả diode phân cực thuận', 'Tất cả diode phân cực ngược', 'Một diode phân cực thuận'],
                ans: 0,
                exp: 'Trong mỗi nửa chu kỳ của mạch chỉnh lưu cầu 4 diode, luôn có 2 diode dẫn (phân cực thuận) và 2 diode khóa (phân cực ngược).'
              },
              {
                type: 'mcq',
                q: 'Quá trình chuyển điện áp xoay chiều (AC) sang điện áp một chiều (DC) gọi là gì? Và quá trình san phẳng điện áp sau chỉnh lưu thành DC ổn định gọi là gì?',
                options: ['Chỉnh lưu (Rectification) và Lọc (Filtering)', 'Cắt xén (Clipping) và Nạp (Charging)', 'Khuếch đại và Lọc', 'Lọc và Chỉnh lưu'],
                ans: 0,
                exp: 'Chuyển AC sang DC xung là Chỉnh lưu (Rectification); san phẳng gợn sóng thành DC ổn định là Lọc (Filtering).'
              },
              {
                type: 'mcq',
                q: 'Phát biểu sau đúng hay sai: "Điện áp sau mạch chỉnh lưu cả chu kỳ (dùng diode thực) có thể đạt mức cao nhất bằng đúng điện áp đỉnh đầu vào"?',
                options: ['Đúng (True)', 'Sai (False)'],
                ans: 1,
                exp: 'Sai. Do luôn có sụt áp ngưỡng $V_\\gamma \\approx 0.7\\text{ V}$ (hoặc $1.4\\text{ V}$ ở chỉnh lưu cầu) trên các diode nên điện áp đỉnh đầu ra luôn nhỏ hơn điện áp đỉnh đầu vào.'
              },
              {
                type: 'mcq',
                q: 'Trong mạch nguồn chỉnh lưu cầu có điện trở $R_{\\text{surge}}$ nối tiếp tụ lọc $C$ song song tải $R_L$: DMM1 đo thứ cấp biến áp $= 20\\text{ V}$, DMM2 đo sau cầu diode $= 18.4\\text{ V}$, DMM3 đo hai đầu tải $R_L = 0\\text{ V}$. Linh kiện nào bị hỏng?',
                options: ['Tụ điện C bị ngắn mạch', 'Mạch diode cầu bị hỏng', 'Điện trở RL bị hở mạch', 'Điện trở R_surge bị ngắn mạch'],
                ans: 0,
                exp: 'Sau cầu diode vẫn có $18.4\\text{ V}$ (cầu diode tốt), nhưng sau $R_{\\text{surge}}$ tại tụ $C // R_L$ bị kéo xuống $0\\text{ V}$ chứng tỏ tụ $C$ (hoặc tải) bị ngắn mạch xuống GND.'
              }
            ];
            return pick(statics);
          }
        }
      ]
    },
    {
      id: 'ch3',
      code: 'Chương 3',
      scope: 'gk',
      title: 'Transistor lưỡng cực (BJT)',
      desc: 'Cấu tạo, chế độ làm việc, phân tích 1 chiều (DC - Thevenin) & phân tích xoay chiều tín hiệu nhỏ (AC).',
      types: [
        {
          id: 'ch3_t1',
          name: 'Dạng 3.1: Lý thuyết BJT, Chế độ hoạt động & Khuếch đại E-chung',
          dynamic: false,
          source: 'GK 20211, 20221, Thi thử 20221, 20241',
          questions: [
            {
              type: 'mcq',
              q: 'Nhận xét nào sau đây đúng nhất về Transistor BJT?',
              options: ['Là linh kiện hoạt động dựa trên điều khiển dòng điện', 'Là linh kiện hoạt động dựa trên điều khiển điện áp', 'Chỉ có 1 vùng nghèo', 'Không cần nguồn DC để khuếch đại'],
              ans: 0,
              exp: 'BJT là linh kiện điều khiển bằng dòng ($I_C = \\beta I_B$) và có 2 tiếp giáp p-n tương ứng với 2 vùng nghèo.'
            },
            {
              type: 'mcq',
              q: 'Trong transistor BJT (npn), nếu lớp tiếp giáp B-E và B-C đều phân cực ngược thì transistor ở chế độ nào?',
              options: ['Chế độ khóa (Cutoff)', 'Chế độ tích cực thuận (Active)', 'Chế độ bão hòa (Saturation)', 'Chế độ tích cực ngược'],
              ans: 0,
              exp: 'BE ngược + BC ngược = Khóa (Cutoff). BE thuận + BC ngược = Tích cực thuận. BE thuận + BC thuận = Bão hòa.'
            },
            {
              type: 'mcq',
              q: 'Khi transistor BJT (npn) ở chế độ bão hòa (saturation), thì không có cách nào để tăng thêm dòng qua cực B (base)?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Ở chế độ bão hòa, dòng $I_C$ đạt cực đại $I_{C(\\text{sat})}$ không tăng nữa, nhưng dòng $I_B$ vẫn có thể tăng thoải mái nếu tăng $V_{BB}$ hoặc giảm $R_B$.'
            },
            {
              type: 'mcq',
              q: 'Tín hiệu điện áp ra của mạch khuếch đại tín hiệu nhỏ E-chung (Common-Emitter) luôn luôn:',
              options: ['Ngược pha với tín hiệu vào', 'Cùng pha với tín hiệu vào', 'Bằng tín hiệu vào', 'Lớn hơn và cùng pha với tín hiệu vào'],
              ans: 0,
              exp: 'Hệ số khuếch đại điện áp $A_v < 0$ (có dấu trừ) nên tín hiệu đầu ra luôn ngược pha $180^\\circ$ so với đầu vào.'
            },
            {
              type: 'mcq',
              q: 'Nếu điện trở $R_C$ (mắc ở cực C) trong mạch khuếch đại tín hiệu nhỏ E-chung TĂNG giá trị thì độ lớn hệ số khuếch đại điện áp $|A_v|$ sẽ:',
              options: ['Tăng', 'Giảm', 'Không thay đổi', 'Không ổn định'],
              ans: 0,
              exp: 'Vì $|A_v| \\approx \\frac{R_C}{R_E}$ (hoặc $g_m R_C$) tỉ lệ thuận với $R_C$, nên khi $R_C$ tăng thì hệ số khuếch đại điện áp tăng.'
            },
            {
              type: 'mcq',
              q: 'Nếu tụ điện $C_E$ mắc song song với điện trở $R_E$ trong mạch khuếch đại tín hiệu nhỏ E-chung TĂNG giá trị thì hệ số khuếch đại điện áp sẽ:',
              options: ['Tăng', 'Giảm', 'Không thay đổi', 'Không ổn định'],
              ans: 0,
              exp: 'Khi $C_E$ tăng, dung kháng $Z_C = \\frac{1}{\\omega C_E}$ giảm $\\Rightarrow$ trở kháng tương đương nhánh E ($R_E // Z_C$) giảm $\\Rightarrow |A_v|$ tăng.'
            },
            {
              type: 'mcq',
              q: 'Trong mạch khuếch đại BJT có tụ $C_E$ mắc song song với $R_E$ và $V_A = \\infty$, khi chuyển sang mạch tương đương xoay chiều (AC) tín hiệu nhỏ thì:',
              options: [
                'Cực E nối thẳng xuống đất (bỏ $R_E$) và bỏ $r_o$ (vì $r_o = \\infty$)',
                'Giữ nguyên $R_E$ và bỏ $r_o$',
                'Bỏ $R_E$ và giữ nguyên $r_o$',
                'Giữ nguyên cả $R_E$ và $r_o$'
              ],
              ans: 0,
              exp: 'Ở chế độ xoay chiều, tụ $C_E$ nối tắt (ngắn mạch) $R_E$ xuống đất, còn $V_A = \\infty \\Rightarrow r_o = V_A/I_{CQ} = \\infty$ (hở mạch).'
            },
            {
              type: 'mcq',
              q: 'Nhận định đúng về dòng thiểu số và dòng $I_B$ của một transistor npn ở chế độ tích cực thuận (theo ngân hàng câu hỏi IT3420):',
              options: [
                'Dòng thiểu số là dòng lỗ trống; khi tiếp giáp BE phân cực thuận, bề rộng vùng nghèo giảm',
                'Transistor npn không có dòng thiểu số',
                'Khi BE phân cực thuận, bề rộng vùng nghèo tăng',
                'Một transistor BJT chỉ có một vùng nghèo'
              ],
              ans: 0,
              exp: 'Trong npn, hạt đa số là electron, hạt thiểu số là lỗ trống. Khi BE phân cực thuận, điện trường ngoài ngược chiều điện trường tiếp xúc làm bề rộng vùng nghèo giảm.'
            },
            {
              type: 'mcq',
              q: 'Cách nhận biết nhanh ký hiệu transistor BJT loại NPN và PNP là gì?',
              options: [
                'Mũi tên ở cực E hướng RA ngoài là NPN; hướng VÀO trong là PNP',
                'Mũi tên ở cực E hướng VÀO trong là NPN; hướng RA ngoài là PNP',
                'Mũi tên ở cực C hướng RA ngoài là NPN',
                'Dựa vào chiều của điện trở RB'
              ],
              ans: 0,
              exp: 'Mũi tên luôn đặt ở cực Emitter và chỉ theo chiều dòng điện từ miền P sang N: NPN mũi tên chỉ ra ngoài (P→N), PNP mũi tên chỉ vào trong (P→N).'
            },
            {
              type: 'mcq',
              q: 'Mạch BJT có cực Emitter (E) nối đất (chung cho cả vòng vào Base và vòng ra Collector) được gọi là mạch gì?',
              options: ['Mạch E chung (Common-Emitter)', 'Mạch B chung (Common-Base)', 'Mạch C chung (Common-Collector)', 'Mạch vi sai'],
              ans: 0,
              exp: 'Cực nào nối chung (thường nối đất) giữa đầu vào và đầu ra thì mạch mang tên cực đó: E chung (CE).'
            }
          ]
        },
        {
          id: 'ch3_t2',
          name: 'Dạng 3.2: Phân tích 1 chiều (DC) mạch BJT cơ bản ($V_{BB}, R_B, R_C, V_{CC}$)',
          dynamic: true,
          variants: ['IB', 'IC', 'IE', 'VCE', 'P'],
          source: 'GK 20211, 20241, CK 20232',
          generator: (variant) => {
            const VBB = pick([4, 5, 6]);
            const VCC = pick([8, 9, 10, 12]);
            const RB = pick([180, 200, 220, 250]);
            const RC = pick([1.5, 2, 2.2]);
            const beta = pick([100, 120]);
            const VBE = 0.7;
            const IB = (VBB - VBE) / RB; // mA
            const IC = beta * IB; // mA
            const IE = (beta + 1) * IB; // mA
            const VCE = VCC - IC * RC;
            const PQ = VCE * IC + VBE * IB; // mW
            const ask = variant !== undefined ? variant : pick(['IB', 'IC', 'IE', 'VCE', 'P']);
            if (ask === 'IB') {
              const correct = `${fmt(IB, 3)} mA`;
              const opts = shuffle([correct, `${fmt(VBB / RB, 3)} mA`, `${fmt(IB * 1.2, 3)} mA`, `${fmt(IB * 0.5, 3)} mA`]);
              return {
                type: 'mcq',
                q: `Cho mạch BJT như hình với $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{BB} = ${VBB}\\text{ V}$, $V_{CC} = ${VCC}\\text{ V}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Giá trị dòng $I_{BQ}$ là bao nhiêu?`,
                diagram: SVG.bjtBasic(VBB, RB, RC, VCC),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `$I_{BQ} = \\frac{V_{BB} - V_{BE(\\text{on})}}{R_B} = \\frac{${VBB} - 0.7}{${RB}\\text{ k}\\Omega} = ${fmt(IB, 3)}\\text{ mA}$.`
              };
            }
            if (ask === 'IC') {
              const correct = `${fmt(IC, 2)} mA`;
              const opts = shuffle([correct, `${fmt(IC * 1.15, 2)} mA`, `${fmt(IC * 0.85, 2)} mA`, `${fmt(IB * 10, 2)} mA`]);
              return {
                type: 'mcq',
                q: `Cho mạch BJT như hình với $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{BB} = ${VBB}\\text{ V}$, $V_{CC} = ${VCC}\\text{ V}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Giá trị dòng $I_{CQ}$ là bao nhiêu?`,
                diagram: SVG.bjtBasic(VBB, RB, RC, VCC),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `$I_{BQ} = \\frac{${VBB} - 0.7}{${RB}} = ${fmt(IB, 4)}\\text{ mA} \\Rightarrow I_{CQ} = \\beta I_{BQ} = ${beta} \\times ${fmt(IB, 4)} = ${fmt(IC, 2)}\\text{ mA}$.`
              };
            }
            if (ask === 'IE') {
              const correct = `${fmt(IE, 2)} mA`;
              const opts = shuffle([correct, `${fmt(IE * 1.15, 2)} mA`, `${fmt(IE * 0.82, 2)} mA`, `${fmt(IB * 15, 2)} mA`]);
              return {
                type: 'mcq',
                q: `Cho mạch BJT như hình với $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{BB} = ${VBB}\\text{ V}$, $V_{CC} = ${VCC}\\text{ V}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Giá trị dòng $I_{EQ}$ là bao nhiêu?`,
                diagram: SVG.bjtBasic(VBB, RB, RC, VCC),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `$I_{BQ} = ${fmt(IB, 4)}\\text{ mA} \\Rightarrow I_{EQ} = (\\beta + 1)I_{BQ} = ${beta + 1} \\times ${fmt(IB, 4)} = ${fmt(IE, 2)}\\text{ mA}$.`
              };
            }
            if (ask === 'VCE') {
              const correct = `${fmt(VCE, 1)} V`;
              const opts = shuffle([correct, `${fmt(VCC, 1)} V`, `${fmt(VCE + 1.2, 1)} V`, `${fmt(Math.max(0.2, VCE - 1.3), 1)} V`]);
              return {
                type: 'mcq',
                q: `Cho mạch BJT như hình với $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{BB} = ${VBB}\\text{ V}$, $V_{CC} = ${VCC}\\text{ V}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Giá trị $V_{CEQ}$ là bao nhiêu?`,
                diagram: SVG.bjtBasic(VBB, RB, RC, VCC),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `$I_{CQ} = \\beta \\frac{V_{BB}-0.7}{R_B} = ${fmt(IC, 3)}\\text{ mA} \\Rightarrow V_{CEQ} = V_{CC} - I_{CQ} R_C = ${VCC} - ${fmt(IC, 3)}\\times ${RC} = ${fmt(VCE, 2)}\\text{ V} \\approx ${fmt(VCE, 1)}\\text{ V}$.`
              };
            }
            const correct = `${fmt(PQ, 2)} mW`;
            const opts = shuffle([correct, `${fmt(PQ * 1.25, 2)} mW`, `${fmt(PQ * 0.75, 2)} mW`, `${fmt(VCC * IC, 2)} mW`]);
            return {
              type: 'mcq',
              q: `Cho mạch BJT như hình với $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{BB} = ${VBB}\\text{ V}$, $V_{CC} = ${VCC}\\text{ V}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Công suất tiêu tán của BJT là bao nhiêu?`,
              diagram: SVG.bjtBasic(VBB, RB, RC, VCC),
              options: opts,
              ans: opts.indexOf(correct),
              exp: `$I_{BQ}=${fmt(IB,4)}\\text{ mA}$, $I_{CQ}=${fmt(IC,3)}\\text{ mA}$, $V_{CEQ}=${fmt(VCE,3)}\\text{ V}$.<br>$P_Q = V_{CEQ} I_{CQ} + V_{BE} I_{BQ} = ${fmt(PQ, 2)}\\text{ mW}$.`
            };
          }
        },
        {
          id: 'ch3_t3',
          name: 'Dạng 3.3: Phân tích 1 chiều (DC) mạch BJT phân áp (Thevenin)',
          dynamic: true,
          variants: [1, 2, 3],
          source: 'GK 20211, 20221, 20241, Thi thử 20221',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 3);
            if (sub === 1) {
              const R1 = randInt(20, 50);
              const R2 = randInt(20, 45);
              const VCC = randInt(8, 16);
              const Vth = VCC * R2 / (R1 + R2);
              const Rth = (R1 * R2) / (R1 + R2);
              return {
                type: 'numeric',
                q: `Cho mạch khuếch đại transistor npn phân áp như hình với $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$, $V_{CC} = ${VCC}\\text{ V}$. Hãy tính điện áp tương đương Thevenin $V_{TH}$?`,
                diagram: SVG.bjtDividerAC(false),
                ans: round(Vth, 3),
                unit: 'V',
                decimals: 3,
                exp: `$V_{TH} = V_{CC}\\cdot\\frac{R_2}{R_1+R_2} = ${VCC}\\cdot\\frac{${R2}}{${R1}+${R2}} = ${fmt(Vth, 3)}\\text{ V}$ (và $R_{TH} = R_1 // R_2 = ${fmt(Rth, 3)}\\text{ k}\\Omega$).`
              };
            }
            if (sub === 2) {
              const Rth = round(randInt(150, 400) / 10, 1);
              const Vth = round(randInt(35, 65) / 10, 1);
              const RC = round(randInt(12, 35) / 10, 1);
              const RE = round(randInt(10, 22) / 10, 1);
              const VCC = randInt(10, 15);
              const beta = pick([80, 100, 120, 130]);
              const VBE = 0.7;
              const IB = (Vth - VBE) / (Rth + (1 + beta) * RE);
              const IC = beta * IB;
              const IE = (1 + beta) * IB;
              const VCE = VCC - IC * RC - IE * RE;
              const askVCE = Math.random() < 0.6;
              if (askVCE) {
                return {
                  type: 'numeric',
                  q: `Mạch khuếch đại npn tương đương 1 chiều Thevenin có $R_{TH} = ${Rth}\\text{ k}\\Omega$, $V_{TH} = ${Vth}\\text{ V}$, $R_C = ${RC}\\text{ k}\\Omega$, $R_E = ${RE}\\text{ k}\\Omega$, $V_{CC} = ${VCC}\\text{ V}$, $\\beta = ${beta}$, $V_{BE(\\text{on})} = ${VBE}\\text{ V}$. Tính điện áp $V_{CEQ}$?`,
                  diagram: SVG.bjtDividerAC(false),
                  ans: round(VCE, 3),
                  unit: 'V',
                  decimals: 3,
                  exp: `$I_B = \\frac{V_{TH}-V_{BE}}{R_{TH}+(1+\\beta)R_E} = ${fmt(IB, 5)}\\text{ mA}$.<br>$I_C = \\beta I_B = ${fmt(IC, 4)}\\text{ mA}$, $I_E = (1+\\beta)I_B = ${fmt(IE, 4)}\\text{ mA}$.<br>$V_{CEQ} = V_{CC} - I_C R_C - I_E R_E = ${fmt(VCE, 3)}\\text{ V}$.`
                };
              } else {
                return {
                  type: 'numeric',
                  q: `Mạch khuếch đại npn tương đương 1 chiều Thevenin có $R_{TH} = ${Rth}\\text{ k}\\Omega$, $V_{TH} = ${Vth}\\text{ V}$, $R_C = ${RC}\\text{ k}\\Omega$, $R_E = ${RE}\\text{ k}\\Omega$, $V_{CC} = ${VCC}\\text{ V}$, $\\beta = ${beta}$, $V_{BE(\\text{on})} = ${VBE}\\text{ V}$. Tính dòng điện $I_{CQ}$?`,
                  diagram: SVG.bjtDividerAC(false),
                  ans: round(IC, 3),
                  unit: 'mA',
                  decimals: 3,
                  exp: `$I_B = \\frac{V_{TH}-V_{BE}}{R_{TH}+(1+\\beta)R_E} = ${fmt(IB, 5)}\\text{ mA} \\Rightarrow I_{CQ} = \\beta I_B = ${fmt(IC, 3)}\\text{ mA}$.`
                };
              }
            }
            // sub === 3: given ICQ, find VCE (like GK 20211 Q3 / CK 20232)
            const VCC = pick([3.5, 4.5, 5.0]);
            const RC = 6, RE = 2, beta = pick([150, 200]);
            const ICQ = pick([0.15, 0.2]);
            const IEQ = ICQ * (beta + 1) / beta;
            const VCE = VCC - ICQ * RC - IEQ * RE;
            const correct = `${fmt(VCE, 1)} V`;
            const opts = shuffle([correct, `${fmt(VCE - 1, 1)} V`, `${fmt(VCE + 0.5, 1)} V`, `${fmt(VCC - ICQ * RC, 1)} V`]);
            return {
              type: 'mcq',
              q: `Cho mạch BJT phân áp có $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{CC} = ${VCC}\\text{ V}$, $R_C = ${RC}\\text{ k}\\Omega$, $R_E = ${RE}\\text{ k}\\Omega$. Ở điểm làm việc Q có $I_{CQ} = ${ICQ}\\text{ mA}$, $R_{TH} = 200\\text{ k}\\Omega$. Giá trị $V_{CE}$ là bao nhiêu?`,
              diagram: SVG.bjtDividerAC(false),
              options: opts,
              ans: opts.indexOf(correct),
              exp: `$I_{EQ} = \\frac{\\beta+1}{\\beta} I_{CQ} \\approx ${fmt(IEQ, 4)}\\text{ mA}$.<br>$V_{CE} = V_{CC} - I_{CQ} R_C - I_{EQ} R_E = ${VCC} - ${ICQ}\\times${RC} - ${fmt(IEQ,4)}\\times${RE} \\approx ${fmt(VCE, 1)}\\text{ V}$.`
            };
          }
        },
        {
          id: 'ch3_t4',
          name: 'Dạng 3.4: Phân tích xoay chiều (AC) tín hiệu nhỏ ($g_m, r_\\pi, R_{ib}, R_i, A_v$)',
          dynamic: true,
          variants: ['gm', 'rpi', 'Rib', 'Ri', 'Av'],
          source: 'GK 20211, 20221, 20241, Thi thử 20221',
          generator: (variant) => {
            const VT = 0.026;
            const beta = randInt(100, 190);
            const RE = round(randInt(10, 20) / 10, 1);
            const R12 = round(randInt(200, 380) / 10, 1);
            const RS = round(randInt(10, 80) / 10, 1);
            const RC = round(randInt(20, 80) / 10, 1);
            const ICQ = round(randInt(14, 48) / 10, 1);
            const gm = ICQ / VT; // mA/V
            const rpi = (beta * VT) / ICQ; // kOhm
            const Rib = rpi + (1 + beta) * RE; // kOhm
            const Ri = (R12 * Rib) / (R12 + Rib); // kOhm
            const Av = -((beta * RC) / Rib) * (Ri / (Ri + RS));

            const ask = variant !== undefined ? variant : pick(['gm', 'rpi', 'Rib', 'Ri', 'Av', 'Av']);
            const baseQ = `Cho mạch khuếch đại transistor npn như hình có $V_A = \\infty$, $V_T = 0.026\\text{ V}$, $\\beta = ${beta}$, $R_E = ${RE}\\text{ k}\\Omega$, $R_1//R_2 = ${R12}\\text{ k}\\Omega$, $R_S = ${RS}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$. Từ phân tích 1 chiều có $I_{CQ} = ${ICQ}\\text{ mA}$ (tích cực thuận).`;

            if (ask === 'gm') {
              return {
                type: 'numeric',
                q: `${baseQ} Hãy tính hệ số hỗ dẫn $g_m$?`,
                diagram: SVG.bjtDividerAC(true),
                ans: round(gm, 3),
                unit: 'mA/V',
                decimals: 3,
                exp: `$g_m = \\frac{I_{CQ}}{V_T} = \\frac{${ICQ}\\text{ mA}}{0.026\\text{ V}} = ${fmt(gm, 3)}\\text{ mA/V}$.`
              };
            }
            if (ask === 'rpi') {
              return {
                type: 'numeric',
                q: `${baseQ} Hãy tính trở kháng tín hiệu nhỏ đầu vào B-E $r_\\pi$?`,
                diagram: SVG.bjtDividerAC(true),
                ans: round(rpi, 3),
                unit: 'kΩ',
                decimals: 3,
                exp: `$r_\\pi = \\frac{\\beta V_T}{I_{CQ}} = \\frac{${beta} \\times 0.026}{${ICQ}} = ${fmt(rpi, 3)}\\text{ k}\\Omega$.`
              };
            }
            if (ask === 'Rib') {
              return {
                type: 'numeric',
                q: `${baseQ} Hãy tính trở kháng nhìn vào cực Base $R_{ib}$?`,
                diagram: SVG.bjtDividerAC(true),
                ans: round(Rib, 3),
                unit: 'kΩ',
                decimals: 3,
                exp: `$r_\\pi = \\frac{\\beta V_T}{I_{CQ}} = ${fmt(rpi, 3)}\\text{ k}\\Omega$.<br>$R_{ib} = r_\\pi + (1+\\beta)R_E = ${fmt(rpi, 3)} + ${1+beta}\\times ${RE} = ${fmt(Rib, 3)}\\text{ k}\\Omega$.`
              };
            }
            if (ask === 'Ri') {
              return {
                type: 'numeric',
                q: `${baseQ} Hãy tính điện trở đầu vào $R_i = (R_1//R_2)//R_{ib}$?`,
                diagram: SVG.bjtDividerAC(true),
                ans: round(Ri, 3),
                unit: 'kΩ',
                decimals: 3,
                exp: `$r_\\pi = ${fmt(rpi, 3)}\\text{ k}\\Omega \\Rightarrow R_{ib} = r_\\pi + (1+\\beta)R_E = ${fmt(Rib, 3)}\\text{ k}\\Omega$.<br>$R_i = (R_1//R_2)//R_{ib} = ${R12} // ${fmt(Rib, 3)} = ${fmt(Ri, 3)}\\text{ k}\\Omega$.`
              };
            }
            return {
              type: 'numeric',
              q: `${baseQ} Hãy tính chính xác hệ số khuếch đại điện áp $A_v = \\frac{v_o}{v_s}$?`,
              diagram: SVG.bjtDividerAC(true),
              ans: round(Av, 3),
              unit: '',
              decimals: 3,
              exp: `$r_\\pi = ${fmt(rpi, 3)}\\text{ k}\\Omega$, $R_{ib} = r_\\pi + (1+\\beta)R_E = ${fmt(Rib, 3)}\\text{ k}\\Omega$.<br>$R_i = (R_1//R_2)//R_{ib} = ${fmt(Ri, 3)}\\text{ k}\\Omega$.<br>$A_v = -\\frac{\\beta R_C}{R_{ib}} \\cdot \\frac{R_i}{R_i + R_S} = -\\frac{${beta}\\times ${RC}}{${fmt(Rib,3)}} \\cdot \\frac{${fmt(Ri,3)}}{${fmt(Ri,3)}+${RS}} = ${fmt(Av, 3)}$.`
            };
          }
        },
        {
          id: 'ch3_t5',
          name: 'Dạng 3.5: BJT nâng cao (Tìm $R_1, R_2$ từ Q; $V_A$ hữu hạn & nguồn đối xứng)',
          dynamic: true,
          variants: [1, 2, 3],
          source: 'GK 20211, Thi thử GK/CK 20241',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 3);
            if (sub === 1) {
              // Find R1, R2 given Q point (like GK 20211 Q2)
              const VCC = pick([3.5, 4.5, 5.0]);
              const beta = 150, RE = 2, Rth = 200;
              const ICQ = 0.15;
              const IBQ = ICQ / beta;
              const IEQ = ICQ + IBQ;
              const Vth = IBQ * Rth + 0.7 + IEQ * RE;
              const R1 = Rth * VCC / Vth;
              const R2 = (R1 * Rth) / (R1 - Rth);
              const correct = `${Math.round(R1)} kΩ và ${Math.round(R2)} kΩ`;
              const opts = shuffle([
                correct,
                `${Math.round(R1)} kΩ và ${Math.round(R2 + 110)} kΩ`,
                `${Math.round(R1)} kΩ và ${Math.round(R2 - 80)} kΩ`,
                `${Math.round(R1 + 90)} kΩ và ${Math.round(R2)} kΩ`
              ]);
              return {
                type: 'mcq',
                q: `Cho mạch BJT phân áp ($V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $V_{CC} = ${VCC}\\text{ V}$, $R_C = 6\\text{ k}\\Omega$, $R_E = ${RE}\\text{ k}\\Omega$). Ở điểm làm việc Q có $I_{CQ} = ${ICQ}\\text{ mA}$ và $R_{TH} = ${Rth}\\text{ k}\\Omega$. Giá trị $R_1$ và $R_2$ xấp xỉ là bao nhiêu?`,
                diagram: SVG.bjtDividerAC(false),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `$I_{BQ} = \\frac{I_{CQ}}{\\beta} = ${fmt(IBQ, 4)}\\text{ mA}$, $I_{EQ} = ${fmt(IEQ, 4)}\\text{ mA}$.<br>$V_{TH} = I_{BQ} R_{TH} + V_{BE} + I_{EQ} R_E = ${fmt(Vth, 3)}\\text{ V}$.<br>$R_1 = \\frac{V_{CC}}{V_{TH}} R_{TH} \\approx ${Math.round(R1)}\\text{ k}\\Omega$; $R_2 = \\frac{R_1 R_{TH}}{R_1 - R_{TH}} \\approx ${Math.round(R2)}\\text{ k}\\Omega$.`
              };
            }
            if (sub === 2) {
              // Dual supply V+, V- with finite VA and bypass CE (like Thi thử GK 20241 source 156)
              const Vp = 5, Vm = -5, VBE = 0.7, VT = 0.026;
              const beta = pick([150, 180, 196, 200]);
              const RB = 100, RS = 0.5, RE = 4, RC = 4;
              const VA = pick([100, 150, 165, 200]);
              const IB = (0 - Vm - VBE) / (RB + (1 + beta) * RE);
              const IC = beta * IB;
              const gm = IC / VT;
              const rpi = (beta * VT) / IC;
              const ro = VA / IC;
              const Ri = (RB * rpi) / (RB + rpi);
              const Rout = (RC * ro) / (RC + ro);
              const Av = -gm * Rout * (Ri / (Ri + RS));
              const correct = `${Math.round(Av)}`;
              const opts = shuffle([correct, `${Math.round(Av * 0.75)}`, `${Math.round(Av * 1.25)}`, `${Math.round(-RC / RE)}`]);
              return {
                type: 'mcq',
                q: `Cho mạch khuếch đại BJT dùng nguồn đối xứng $V^+ = +${Vp}\\text{ V}$, $V^- = ${Vm}\\text{ V}$, có tụ $C_E$ nối tắt $R_E$ ở chế độ xoay chiều như hình. Biết $V_{BE(\\text{on})} = 0.7\\text{ V}$, $\\beta = ${beta}$, $R_B = ${RB}\\text{ k}\\Omega$, $R_S = ${RS}\\text{ k}\\Omega$, $R_E = ${RE}\\text{ k}\\Omega$, $R_C = ${RC}\\text{ k}\\Omega$, $V_A = ${VA}\\text{ V}$. Hệ số khuếch đại điện áp $A_v$ gần nhất với giá trị nào?`,
                diagram: SVG.bjtDualVa(),
                options: opts,
                ans: opts.indexOf(correct),
                exp: `Phân tích DC: $I_B = \\frac{0 - (${Vm}) - 0.7}{R_B + (1+\\beta)R_E} = ${fmt(IB, 5)}\\text{ mA} \\Rightarrow I_C = ${fmt(IC, 3)}\\text{ mA}$.<br>Tham số AC: $g_m = \\frac{I_C}{0.026} = ${fmt(gm, 2)}\\text{ mA/V}$, $r_\\pi = ${fmt(rpi, 2)}\\text{ k}\\Omega$, $r_o = \\frac{V_A}{I_C} = ${fmt(ro, 1)}\\text{ k}\\Omega$.<br>Vì có $C_E$ nối tắt $R_E$: $R_i = R_B // r_\\pi = ${fmt(Ri, 2)}\\text{ k}\\Omega$.<br>$A_v = -g_m (R_C // r_o) \\cdot \\frac{R_i}{R_i + R_S} \\approx ${fmt(Av, 1)} \\approx \\mathbf{${correct}}$.`
              };
            }
            // sub === 3: AC equivalent circuit with RL & CE (like GK 20241 source 351-352)
            return {
              type: 'mcq',
              q: 'Cho mạch khuếch đại BJT phân áp có tụ nối tầng $C_{C1}, C_{C2}$, tụ thoát $C_E$ mắc song song $R_E$, tải $R_L$ ở đầu ra, và $V_A = \\infty$. Khi vẽ mạch tương đương xoay chiều (AC) tín hiệu nhỏ, nhánh đầu ra gồm các phần tử nào mắc song song?',
              options: [
                'Nguồn dòng $g_m V_\\pi$ (hướng xuống đất) song song $R_C$ và $R_L$ (không có $r_o$ và không có $R_E$)',
                'Nguồn dòng $g_m V_\\pi$ song song $r_o$, $R_C$ và $R_L$',
                'Nguồn dòng $g_m V_\\pi$ hướng lên trên song song $R_C$ và $R_L$',
                'Nguồn dòng $g_m V_\\pi$ nối tiếp $R_E$ và song song $R_C$'
              ],
              ans: 0,
              exp: 'Với $V_A = \\infty \\Rightarrow r_o = \\infty$ (bỏ $r_o$). Tụ $C_E$ ngắn mạch $R_E$ xuống đất (bỏ $R_E$). Tụ $C_{C2}$ ngắn mạch nên $R_L$ mắc song song $R_C$. Với BJT NPN, nguồn dòng $g_m V_\\pi$ có chiều từ C xuống E (hướng xuống đất).'
            };
          }
        }
      ]
    },
    {
      id: 'ch4',
      code: 'Chương 4',
      scope: 'gk',
      title: 'Khuếch đại thuật toán (Op-Amp)',
      desc: 'Op-Amp lý tưởng, mạch so sánh (Comparator), mạch khuếch đại đảo, không đảo, cộng & vi sai.',
      types: [
        {
          id: 'ch4_t1',
          name: 'Dạng 4.1: Lý thuyết Op-Amp lý tưởng & Mạch so sánh (Comparator)',
          dynamic: false,
          source: 'GK 20211, 20221, Thi thử 20221, CK 20232',
          questions: [
            {
              type: 'mcq',
              q: 'Khuếch đại thuật toán (Op-Amp) được coi là lý tưởng nếu có:',
              options: [
                'Trở kháng vào $= \\infty$, hệ số khuếch đại vòng hở $= \\infty$, trở kháng ra $= 0$',
                'Trở kháng vào, hệ số khuếch đại vòng hở và trở kháng ra đều $= \\infty$',
                'Trở kháng vào $= \\infty$, hệ số khuếch đại vòng hở và trở kháng ra $= 0$',
                'Tất cả đều bằng 0'
              ],
              ans: 0,
              exp: 'Op-Amp lý tưởng có $R_{\\text{in}} = \\infty$ (dòng vào bằng 0), $A_{OL} = \\infty$ ($v_+ = v_-$ khi hồi tiếp âm), $R_{\\text{out}} = 0$.'
            },
            {
              type: 'mcq',
              q: 'Đặc tính nào sau đây KHÔNG nhất thiết áp dụng cho một Op-Amp?',
              options: ['Trở kháng vào cao', 'Hệ số khuếch đại lớn', 'Trở kháng ra thấp', 'Công suất tiêu thụ thấp'],
              ans: 3,
              exp: 'Các đặc tính cốt lõi của Op-Amp là $R_{in}$ lớn, $A_v$ lớn, $R_{out}$ nhỏ. Công suất tiêu thụ thấp không phải đặc tính bắt buộc.'
            },
            {
              type: 'mcq',
              q: 'Nếu điện trở của đường hồi tiếp (feedback) trong một Op-Amp bằng 0 thì đầu ra cũng sẽ bằng 0?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Khi $R_f = 0$ (nối tắt đầu ra về đầu vào đảo), nếu tín hiệu đưa vào chân không đảo (+) thì đó là mạch đệm (voltage follower) có $v_o = v_{in} \\neq 0$.'
            },
            {
              type: 'mcq',
              q: 'Để sử dụng mạch so sánh dùng Op-Amp (comparator) cho việc phát hiện mức điện áp $0\\text{ V}$ thì đầu vào đảo (inverting input) phải được nối với điểm nào?',
              options: ['Đất (GND)', 'Điện áp cấp một chiều (DC)', 'Một điện áp âm tham chiếu', 'Một điện áp dương tham chiếu'],
              ans: 0,
              exp: 'Để phát hiện mức $0\\text{ V}$ (zero-crossing detector), điện áp tham chiếu phải là $0\\text{ V}$, tức là nối chân đảo $(-)$ với đất (GND).'
            },
            {
              type: 'mcq',
              q: 'Mạch so sánh dùng Op-Amp (comparator) sẽ có điện áp ra dương khi đầu vào không đảo ($v_+$) lớn hơn đầu vào đảo ($v_-$)?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 0,
              exp: 'Đúng. $v_o = A_{OL}(v_+ - v_-)$, khi $v_+ > v_-$ thì đầu ra bão hòa dương $+V_{\\text{sat}}$.'
            },
            {
              type: 'mcq',
              q: 'Mạch khuếch đại cộng đảo dùng Op-Amp thực tế sinh ra điện áp ra là tổng dương (positive sum) của các điện áp đầu vào?',
              options: ['Đúng (True)', 'Sai (False)'],
              ans: 1,
              exp: 'Sai. Mạch cộng đảo có công thức $v_o = -R_F(\\frac{v_1}{R_1}+\\frac{v_2}{R_2}+...)$ nên sinh ra tổng âm (ngược dấu).'
            }
          ]
        },
        {
          id: 'ch4_t2',
          name: 'Dạng 4.2: Mạch khuếch đại Đảo & Không đảo (1 và 2 đầu vào)',
          dynamic: true,
          variants: [1, 2, 3],
          source: 'GK 20221, 20241, Thi thử 20221',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 3);
            if (sub === 1) {
              const R1 = randInt(10, 40);
              const R2 = randInt(15, 85);
              const Av = -R2 / R1;
              return {
                type: 'numeric',
                q: `Cho mạch khuếch đại đảo dùng Op-Amp lý tưởng như hình với $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$. Tìm hệ số khuếch đại điện áp $A_v$?`,
                diagram: SVG.opampInv(R1, R2),
                ans: round(Av, 3),
                unit: '',
                decimals: 3,
                exp: `Công thức mạch khuếch đại đảo: $A_v = -\\frac{R_2}{R_1} = -\\frac{${R2}}{${R1}} = ${fmt(Av, 3)}$.`
              };
            }
            if (sub === 2) {
              const R1 = pick([10, 15, 20, 25]);
              const R2 = pick([10, 15, 20, 25, 30, 40]);
              const Av = 1 + R2 / R1;
              const opts = shuffle([`${fmt(Av, 1)}`, `${fmt(-Av, 1)}`, `${fmt(R2 / R1, 1)}`, `${fmt(-R2 / R1, 1)}`]);
              return {
                type: 'mcq',
                q: `Cho mạch khuếch đại không đảo dùng Op-Amp lý tưởng như hình với $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$. Hệ số khuếch đại điện áp $A_v$ là bao nhiêu?`,
                diagram: SVG.opampNonInv(R1, R2),
                options: opts,
                ans: opts.indexOf(`${fmt(Av, 1)}`),
                exp: `Công thức mạch khuếch đại không đảo: $A_v = 1 + \\frac{R_2}{R_1} = 1 + \\frac{${R2}}{${R1}} = ${fmt(Av, 1)}$.`
              };
            }
            // sub === 3: 2-input non-inverting amplifier (GK 20221 Q20 / CK 20221 Q14)
            const R1 = randInt(12, 30);
            const R2 = randInt(5, 20);
            const R3 = randInt(8, 25);
            const R4 = randInt(6, 32);
            const v1 = round(randInt(10, 35) / 10, 1);
            const v2 = round(randInt(10, 35) / 10, 1);
            const vp = (v1 * R4 + v2 * R3) / (R3 + R4);
            const vo = (1 + R2 / R1) * vp;
            return {
              type: 'numeric',
              q: `Cho mạch khuếch đại không đảo 2 đầu vào: chân $(-)$ nối $R_1 = ${R1}\\text{ k}\\Omega$ xuống GND và hồi tiếp $R_2 = ${R2}\\text{ k}\\Omega$; chân $(+)$ nhận đồng thời $v_{I1} = ${v1}\\text{ V}$ qua $R_3 = ${R3}\\text{ k}\\Omega$ và $v_{I2} = ${v2}\\text{ V}$ qua $R_4 = ${R4}\\text{ k}\\Omega$. Tính điện áp đầu ra $v_o$?`,
              ans: round(vo, 3),
              unit: 'V',
              decimals: 3,
              exp: `Điện áp tại chân không đảo: $v_+ = \\frac{v_{I1} R_4 + v_{I2} R_3}{R_3 + R_4} = \\frac{${v1}\\cdot${R4} + ${v2}\\cdot${R3}}{${R3+R4}} = ${fmt(vp, 4)}\\text{ V}$.<br>Đầu ra: $v_o = \\left(1 + \\frac{R_2}{R_1}\\right)v_+ = \\left(1 + \\frac{${R2}}{${R1}}\\right)\\times ${fmt(vp, 4)} = ${fmt(vo, 3)}\\text{ V}$.`
            };
          }
        },
        {
          id: 'ch4_t3',
          name: 'Dạng 4.3: Mạch cộng đảo (Summing Amplifier)',
          dynamic: true,
          variants: [1],
          source: 'GK 20221, 20241, CK 20232',
          generator: (variant) => {
            const R1 = randInt(15, 35);
            const R2 = randInt(15, 35);
            const R3 = randInt(15, 35);
            const RF = randInt(30, 60);
            const v1 = round(randInt(-20, 30) / 10, 1);
            const v2 = round(randInt(5, 30) / 10, 1);
            const v3 = round(randInt(5, 30) / 10, 1);
            const vo = -RF * (v1 / R1 + v2 / R2 + v3 / R3);
            return {
              type: 'numeric',
              q: `Cho mạch cộng đảo như hình với $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$, $R_3 = ${R3}\\text{ k}\\Omega$, $R_F = ${RF}\\text{ k}\\Omega$ và các điện áp vào $v_1 = ${v1}\\text{ V}$, $v_2 = ${v2}\\text{ V}$, $v_3 = ${v3}\\text{ V}$. Tính điện áp đầu ra $v_o$?`,
              diagram: SVG.opampSum(),
              ans: round(vo, 3),
              unit: 'V',
              decimals: 3,
              exp: `Công thức mạch cộng đảo: $v_o = -R_F\\left(\\frac{v_1}{R_1} + \\frac{v_2}{R_2} + \\frac{v_3}{R_3}\\right) = -${RF}\\left(\\frac{${v1}}{${R1}} + \\frac{${v2}}{${R2}} + \\frac{${v3}}{${R3}}\\right) = ${fmt(vo, 3)}\\text{ V}$.`
            };
          }
        },
        {
          id: 'ch4_t4',
          name: 'Dạng 4.4: Mạch khuếch đại vi sai (Difference Amplifier)',
          dynamic: true,
          variants: [1, 2],
          source: 'GK 20221, 20241, Thi thử 20221',
          generator: (variant) => {
            const sym = variant !== undefined ? (variant === 1) : (Math.random() < 0.45);
            const R1 = randInt(12, 35);
            const R2 = randInt(35, 80);
            const R3 = sym ? R1 : randInt(15, 40);
            const R4 = sym ? R2 : randInt(30, 65);
            const v1 = round(randInt(10, 90) / 10, 1);
            const v2 = round(randInt(10, 90) / 10, 1);
            const vo = (1 + R2 / R1) * (R4 / (R3 + R4)) * v2 - (R2 / R1) * v1;
            return {
              type: 'numeric',
              q: `Cho mạch khuếch đại vi sai như hình với $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$, $R_3 = ${R3}\\text{ k}\\Omega$, $R_4 = ${R4}\\text{ k}\\Omega$, $v_1 = ${v1}\\text{ V}$, $v_2 = ${v2}\\text{ V}$. Tìm điện áp đầu ra $v_o$?`,
              diagram: SVG.opampDiff(),
              ans: round(vo, 3),
              unit: 'V',
              decimals: 3,
              exp: sym
                ? `Vì $R_1=R_3=${R1}\\text{ k}\\Omega$ và $R_2=R_4=${R2}\\text{ k}\\Omega$, ta dùng công thức rút gọn:<br>$v_o = \\frac{R_2}{R_1}(v_2 - v_1) = \\frac{${R2}}{${R1}}(${v2} - ${v1}) = ${fmt(vo, 3)}\\text{ V}$.`
                : `Áp dụng công thức tổng quát:<br>$v_o = \\left(1+\\frac{R_2}{R_1}\\right)\\frac{R_4}{R_3+R_4}v_2 - \\frac{R_2}{R_1}v_1 = \\left(1+\\frac{${R2}}{${R1}}\\right)\\frac{${R4}}{${R3+R4}}\\cdot${v2} - \\frac{${R2}}{${R1}}\\cdot${v1} = ${fmt(vo, 3)}\\text{ V}$.`
            };
          }
        }
      ]
    },
    {
      id: 'ch5',
      code: 'Chương 5',
      scope: 'ck',
      title: 'Đại số Boole, Karnaugh & Mạch tổ hợp (MUX, Decoder)',
      desc: 'Tối giản hàm Boole (Karnaugh 3-4-5 biến, Quine-McCluskey), Decoder 3-8 & MUX 2-1, 4-1, 8-1.',
      types: [
        {
          id: 'ch5_t1',
          name: 'Dạng 5.1: Tối giản hàm Boole (Đại số, Karnaugh & Quine-McCluskey)',
          dynamic: false,
          source: 'CK 20232, Thi thử CK 20221, 20232, 20241',
          questions: [
            {
              type: 'boolean',
              q: 'Sử dụng các biến đổi đại số Boole để tối giản hàm: $F(A,B,C) = AB + A(B+C) + B(B+C)$<br><em>Quy ước: $A\' = \\text{NOT}(A)$, dạng tổng các tích, không dấu cách (vd: AC+B).</em>',
              ans: 'AC+B',
              hint: 'Ví dụ: AC+B (hệ thống tự động chấp nhận thứ tự các hạng tử tương đương).',
              exp: '$F = AB + AB + AC + BB + BC = AB + AC + B + BC = B(1 + A + C) + AC = B + AC$. Viết theo thứ tự chữ cái: <b>AC+B</b>.'
            },
            {
              type: 'boolean',
              q: 'Dùng bảng Karnaugh tối giản hàm $Y(A,B,C)$ biết $ABC, AB\'C, A\'B\'C$ là các minterm và $ABC\', A\'BC\'$ là các don\'t care.',
              ans: "AC+B'C",
              hint: 'Viết dạng tổng các tích không dấu cách (vd: AC+B\'C).',
              exp: 'Các minterm: $m_7(111), m_5(101), m_1(001)$. Don\'t care: $d_6(110), d_2(010)$.<br>Nhóm $(m_5, m_7) \\to AC$ và nhóm $(m_1, m_5) \\to B\'C$ (hoặc nhóm $(m_5, m_7, d_6)$ không thành bộ 4). Vậy kết quả tối giản nhất là: <b>AC+B\'C</b>.'
            },
            {
              type: 'boolean',
              q: 'Dùng bảng Karnaugh tối giản hàm $Y(A,B,C,D) = \\sum m(1,2,4,10,11,12) + \\sum d(3,5)$.',
              ans: "A'B'D+BC'D'+B'C",
              hint: 'Viết theo dạng tổng các tích không dấu cách (vd: A\'B\'D+BC\'D\'+B\'C).',
              exp: 'Nhóm 4 ô $(m_2, d_3, m_{10}, m_{11}) \\to B\'C$; nhóm 4 ô $(m_1, d_3, d_5, ...)$ không đủ nên lấy nhóm 2 ô $(m_1, d_3) \\to A\'B\'D$ (hoặc $(m_1, d_5) \\to A\'C\'D$); nhóm 2 ô $(m_4, m_{12}) \\to BC\'D\'$.<br>Đáp án chuẩn đề 20221: <b>A\'B\'D+BC\'D\'+B\'C</b>.'
            },
            {
              type: 'boolean',
              q: 'Dùng phương pháp Quine-McCluskey tối giản hàm 7 biến: $Y(A,B,C,D,E,F,G) = \\sum m(50, 51, 80, 81)$.',
              ans: "AB'CD'E'F'+A'BCD'E'F",
              hint: 'Đổi 50, 51, 80, 81 sang nhị phân 7 bit (ABCDEFG) rồi gộp các cặp sai khác 1 bit.',
              exp: '$50 = 0110010$, $51 = 0110011 \\Rightarrow 011001- = A\'BCD\'E\'F$.<br>$80 = 1010000$, $81 = 1010001 \\Rightarrow 101000- = AB\'CD\'E\'F\'$.<br>Vậy $Y = \\mathbf{AB\'CD\'E\'F\'+A\'BCD\'E\'F}$.'
            },
            {
              type: 'boolean',
              q: 'Dùng bảng Karnaugh 5 biến tối giản hàm: $F(A,B,C,D,E) = \\sum(0,1,9,11,13,15,16,17,20,21,25,26,27,30,31)$.',
              ans: "ABD+AB'D'+A'BE+B'C'D'+C'D'E",
              hint: 'Đề thi thử cuối kỳ 20221 (câu 17).',
              exp: 'Chia làm 2 bảng 4 biến ($A=0$ và $A=1$) chồng lên nhau.<br>Các nhóm lớn nhất: $ABD$ (26,27,30,31), $AB\'D\'$ (16,17,20,21), $A\'BE$ (9,11,13,15), $B\'C\'D\'$ (0,1,16,17), $C\'D\'E$ (1,9,17,25).<br>Đáp án: <b>ABD+AB\'D\'+A\'BE+B\'C\'D\'+C\'D\'E</b>.'
            },
            {
              type: 'boolean',
              q: 'Dùng bảng Karnaugh tối giản hàm $Y(A,B,C,D)$ biết $A\'BCD\'$, $ABC\'D$, $A\'BC\'D$ là các minterm và $ABCD$, $AB\'C\'D\'$, $A\'BCD$, $A\'B\'CD\'$ là các don\'t care (Đề CK 20232).',
              ans: "A'BC+BD",
              hint: 'Viết tổng các tích không dấu cách (vd: A\'BC+BD).',
              exp: 'Minterms: $m_5(0101), m_6(0110), m_{13}(1101)$. Don\'t care: $d_2(0010), d_7(0111), d_8(1000), d_{15}(1111)$.<br>• Nhóm 4 ô $(m_5, d_7, m_{13}, d_{15}) \\to BD$.<br>• Nhóm 2 ô $(m_6, d_7) \\to A\'BC$ (hoặc $(m_6, d_2) \\to A\'CD\'$).<br>Kiểm tra lại: $BD$ phủ $m_5, m_{13}$ và $A\'BC$ phủ $m_6$! Vậy tối giản nhất là <b>A\'BC+BD</b> (chỉ 5 literal).'
            }
          ]
        },
        {
          id: 'ch5_t2',
          name: 'Dạng 5.2: Thực hiện hàm logic bằng Bộ giải mã (Decoder 3-to-8)',
          dynamic: true,
          variants: [1],
          source: 'CK 20232, Thi thử CK 20241',
          generator: (variant) => {
            const count = pick([3, 4]);
            const ms = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, count).sort((a, b) => a - b);
            const toTerm = (m) => {
              const a = (m & 4) ? 'A' : "A'";
              const b = (m & 2) ? 'B' : "B'";
              const c = (m & 1) ? 'C' : "C'";
              return `${a}\\cdot ${b}\\cdot ${c}`;
            };
            const expr = ms.map(toTerm).join(' + ');
            const correct = ms.join(', ');
            const makeFake = () => shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, count).sort((a, b) => a - b).join(', ');
            const set = new Set([correct]);
            while (set.size < 4) set.add(makeFake());
            const opts = shuffle([...set]);
            return {
              type: 'mcq',
              q: `Để thực hiện hàm logic $F(A,B,C) = ${expr}$ bằng bộ giải mã 3-to-8 (với $A$ ứng với $2^2$, $B$ ứng với $2^1$, $C$ ứng với $2^0$), các đầu ra nào của bộ giải mã cần được đưa vào cổng OR?`,
              options: opts,
              ans: opts.indexOf(correct),
              exp: `Đổi từng tích chuẩn sang số nhị phân 3 bit $(ABC)_2$:<br>${ms.map(m => `$${toTerm(m)} \\to (${m.toString(2).padStart(3,'0')})_2 = ${m}$`).join('; ')}.<br>Vậy nối các đầu ra <b>${correct}</b> vào cổng OR.`
            };
          }
        },
        {
          id: 'ch5_t3',
          name: 'Dạng 5.3: Phân tích & Thiết kế Bộ dồn kênh (MUX 2-1, 4-1, 8-1)',
          dynamic: true,
          variants: [1, 2, 3],
          source: 'Thi thử CK 20221, 20232, 20241',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 3);
            if (sub === 1) {
              // 8-to-1 MUX with S2=C, S1=B, S0=A, inputs from {0, 1, D, D'}
              const pool = ['0', '0', '0', '1', '1', 'D', "D'"];
              const inputs = Array.from({ length: 8 }, () => pick(pool));
              // Ensure at least one '1' or 'D'
              inputs[randInt(0, 7)] = '1';
              inputs[randInt(0, 7)] = "D'";
              const minterms = [];
              for (let i = 0; i < 8; i++) {
                if (inputs[i] === '1') { minterms.push(i); minterms.push(i + 8); }
                else if (inputs[i] === 'D') { minterms.push(i + 8); }
                else if (inputs[i] === "D'") { minterms.push(i); }
              }
              minterms.sort((a, b) => a - b);
              const ansStr = `(${minterms.join(',')})`;
              return {
                type: 'text',
                q: `Cho mạch dùng bộ 8-to-1 MUX như hình (với $S_2=C, S_1=B, S_0=A$). Hãy viết tập các minterm của hàm $Y(D,C,B,A) = \\Sigma(?)$ theo định dạng <code>(m1,m2,...)</code> không dấu cách:`,
                diagram: SVG.mux8to1(inputs),
                ans: ansStr,
                hint: 'Ví dụ: (1,2,4,7,9,10,15). Chú ý: D là bit trọng số lớn nhất (8).',
                exp: `Với mỗi chỉ số $i = (CBA)_2 \\in [0..7]$: nếu $I_i = 1$ thì lấy cả $i$ (khi $D=0$) và $i+8$ (khi $D=1$); nếu $I_i = D'$ thì lấy $i$; nếu $I_i = D$ thì lấy $i+8$.<br>Kết quả: <b>${ansStr}</b>.`
              };
            }
            if (sub === 2) {
              // 4-to-1 MUX for F(A,B,C) with S1=A, S0=C
              const all = [0,1,2,3,4,5,6,7];
              const ms = shuffle(all).slice(0, randInt(3, 5)).sort((a, b) => a - b);
              const has = (m) => ms.includes(m);
              // S1=A (bit 4), S0=C (bit 1), B is bit 2
              const pairs = [[0, 2], [1, 3], [4, 6], [5, 7]]; // [B=0, B=1]
              const vals = pairs.map(([m0, m1]) => {
                const h0 = has(m0), h1 = has(m1);
                if (h0 && h1) return '1';
                if (!h0 && !h1) return '0';
                return h1 ? 'B' : "B'";
              });
              const ansStr = vals.join(',');
              return {
                type: 'text',
                q: `Hàm $F(A,B,C) = \\Sigma(${ms.join(',')})$ được thực hiện bằng bộ 4-to-1 MUX với tín hiệu chọn $S_1 = A$, $S_0 = C$. Hãy xác định giá trị logic của các đầu vào $I_0, I_1, I_2, I_3$ theo thứ tự (dùng <code>0, 1, B, B'</code>, không dấu cách):`,
                ans: ansStr,
                hint: 'Ví dụ: 0,1,B,B\'',
                exp: `Xét từng cặp $(A,C)$ với $B=0$ và $B=1$:<br>• $I_0 (A=0,C=0)$: kiểm tra $m_0, m_2 \\Rightarrow ${vals[0]}$<br>• $I_1 (A=0,C=1)$: kiểm tra $m_1, m_3 \\Rightarrow ${vals[1]}$<br>• $I_2 (A=1,C=0)$: kiểm tra $m_4, m_6 \\Rightarrow ${vals[2]}$<br>• $I_3 (A=1,C=1)$: kiểm tra $m_5, m_7 \\Rightarrow ${vals[3]}$<br>Đáp án: <b>${ansStr}</b>.`
              };
            }
            // sub === 3: 2-1 MUX logic gate question
            return {
              type: 'mcq',
              q: 'Cho mạch logic có hàm $F = A \\cdot X\' \\cdot Y\' + B \\cdot X \\cdot Y\'$ (gồm 2 cổng AND nối vào cổng OR, với $Y$ qua cổng NOT đưa vào cả 2 cổng AND). Khi nào mạch hoạt động giống bộ MUX 2-1 chọn giữa $A$ và $B$?',
              options: ['$Y = 0$', '$Y = 1$', '$X = 0$', '$X = 1$'],
              ans: 0,
              exp: 'Khi $Y = 0$ thì $Y\' = 1$, hàm trở thành $F = A X\' + B X$, chính là phương trình của bộ MUX 2-1 với tín hiệu chọn $X$.'
            };
          }
        }
      ]
    },
    {
      id: 'ch6',
      code: 'Chương 6',
      scope: 'ck',
      title: 'Flip-Flop, Bộ đếm & Mạch tuần tự',
      desc: 'Kiểu đồng bộ FF, bảng kích thích (RS, JK, D, T), bộ đếm không đồng bộ, cơ số đếm & thanh ghi dịch.',
      types: [
        {
          id: 'ch6_t1',
          name: 'Dạng 6.1: Kiểu đồng bộ & Bảng kích thích Flip-Flop (RS, JK, D, T)',
          dynamic: true,
          variants: ['trig', 'JK', 'RS', 'T', 'D'],
          source: 'CK 20232, Thi thử CK 20221, 20232, 20241',
          generator: (variant) => {
            if (variant === 'trig' || (variant === undefined && Math.random() < 0.35)) {
              const modes = [
                { id: 'high', label: 'Đồng bộ mức cao (High level)', desc: 'Chân CLK không có hình tam giác và không có vòng tròn đảo.' },
                { id: 'low', label: 'Đồng bộ mức thấp (Low level)', desc: 'Chân CLK có vòng tròn đảo nhưng không có hình tam giác.' },
                { id: 'rising', label: 'Đồng bộ sườn dương (Rising edge)', desc: 'Chân CLK có hình tam giác và không có vòng tròn đảo.' },
                { id: 'falling', label: 'Đồng bộ sườn âm (Falling edge)', desc: 'Chân CLK có cả hình tam giác và vòng tròn đảo.' }
              ];
              const m = pick(modes);
              const opts = shuffle(modes.map(x => x.label));
              return {
                type: 'mcq',
                q: 'Flip-Flop trong hình vẽ sau đồng bộ (kích hoạt) theo kiểu gì?',
                diagram: SVG.flipFlopTrig(m.id),
                options: opts,
                ans: opts.indexOf(m.label),
                exp: m.desc
              };
            }
            const ffType = (variant && variant !== 'trig') ? variant : pick(['JK', 'RS', 'T', 'D']);
            const cur = pick([0, 1]);
            const nxt = pick([0, 1]);
            const tables = {
              JK: {
                '00': 'J=0; K=X', '01': 'J=1; K=X', '10': 'J=X; K=1', '11': 'J=X; K=0',
                all: ['J=0; K=X', 'J=1; K=X', 'J=X; K=1', 'J=X; K=0']
              },
              RS: {
                '00': 'R=X; S=0', '01': 'R=0; S=1', '10': 'R=1; S=0', '11': 'R=0; S=X',
                all: ['R=X; S=0', 'R=0; S=1', 'R=1; S=0', 'R=0; S=X']
              },
              T: {
                '00': 'T=0', '01': 'T=1', '10': 'T=1', '11': 'T=0',
                all: ['T=0', 'T=1', 'T=X']
              },
              D: {
                '00': 'D=0', '01': 'D=1', '10': 'D=0', '11': 'D=1',
                all: ['D=0', 'D=1', 'D=X']
              }
            };
            const ans = tables[ffType][`${cur}${nxt}`];
            const opts = shuffle(tables[ffType].all);
            return {
              type: 'mcq',
              q: `Đối với Flip-Flop <b>${ffType}</b> (tích cực mức cao), khi trạng thái hiện tại $Q(t) = ${cur}$ chuyển sang trạng thái tiếp theo $Q(t+1) = ${nxt}$ thì điều kiện kích thích đầu vào là gì?`,
              options: opts,
              ans: opts.indexOf(ans),
              exp: `Theo bảng kích thích của Flip-Flop ${ffType}, chuyển từ $${cur} \\to ${nxt}$ cần đầu vào: <b>${ans}</b>.`
            };
          }
        },
        {
          id: 'ch6_t2',
          name: 'Dạng 6.2: Bộ đếm không đồng bộ, Cơ số đếm, Tần số & Thanh ghi dịch',
          dynamic: true,
          variants: [1, 2, 'mod', 'max', 'q3Zero', 'q2ZeroMin', 4],
          source: 'CK 20232, Thi thử CK 20221, 20232, 20241',
          generator: (variant) => {
            const sub = (typeof variant === 'string') ? 3 : (variant !== undefined ? variant : randInt(1, 4));
            if (sub === 1) {
              const N = pick([100, 160, 250, 300, 500, 600, 1000]);
              const ff = Math.ceil(Math.log2(N + 1));
              const opts = shuffle([`${ff}`, `${ff - 1}`, `${ff + 1}`, `${ff + 2}`]);
              return {
                type: 'mcq',
                q: `Cần thiết kế một bộ đếm nhị phân không đồng bộ đếm sản phẩm trên băng chuyền. Nếu số lượng sản phẩm cần đếm tối đa là <b>${N}</b> thì cần tối thiểu bao nhiêu Flip-Flop?`,
                options: opts,
                ans: opts.indexOf(`${ff}`),
                exp: `Cần số Flip-Flop $n$ thỏa mãn $2^n - 1 \\ge ${N}$ (hay $2^n > ${N}$).<br>Ta có $2^{${ff-1}} = ${Math.pow(2,ff-1)} \\le ${N} < 2^{${ff}} = ${Math.pow(2,ff)} \\Rightarrow$ cần tối thiểu <b>${ff}</b> Flip-Flop.`
              };
            }
            if (sub === 2) {
              const start = randInt(30, 180);
              const cycles = randInt(50, 180);
              const end = (start + cycles) % 256;
              const bin = (v) => v.toString(2).padStart(8, '0');
              const correct = bin(end);
              const opts = shuffle([correct, bin((end + 1) % 256), bin((end + 255) % 256), bin((end + 16) % 256)]);
              return {
                type: 'mcq',
                q: `Một bộ đếm lên nhị phân 8-bit không đồng bộ đang ở trạng thái <code>${bin(start)}</code>. Sau ${cycles} xung clock tiếp theo, giá trị của bộ đếm là bao nhiêu?`,
                options: opts,
                ans: opts.indexOf(correct),
                exp: `<code>${bin(start)}</code> $= ${start}_{10}$.<br>Sau ${cycles} xung: $(${start} + ${cycles}) \\bmod 256 = ${end}_{10} = \\text{${correct}}_2$.`
              };
            }
            if (sub === 3) {
              // 4-bit async counter with NAND -> Clear
              const configs = [
                { bits: [0, 3], mod: 9, maxVal: 8, q2ZeroMinCycles: 4 }, // 1001 = 9
                { bits: [1, 3], mod: 10, maxVal: 9, q2ZeroMinCycles: 4 }, // 1010 = 10
                { bits: [0, 1, 3], mod: 11, maxVal: 10, q2ZeroMinCycles: 4 }, // 1011 = 11
                { bits: [2, 3], mod: 12, maxVal: 11, q2ZeroMinCycles: 4 }, // 1100 = 12
                { bits: [0, 2, 3], mod: 13, maxVal: 12, q2ZeroMinCycles: 4 } // 1101 = 13
              ];
              const cfg = pick(configs);
              const freq = pick([1.0, 1.2, 1.5, 2.0]);
              const askType = (typeof variant === 'string') ? variant : pick(['mod', 'max', 'q3Zero', 'q2ZeroMin']);
              if (askType === 'mod') {
                const opts = shuffle([`${cfg.mod}`, `${cfg.mod - 1}`, `${cfg.mod + 1}`, `${cfg.mod - 2}`]);
                return {
                  type: 'mcq',
                  q: `Cho bộ đếm 4-bit không đồng bộ như hình (chân Clear tích cực mức thấp nhận tín hiệu từ cổng NAND của ${cfg.bits.map(b => '$Q_' + b + '$').join(' và ')}). Cơ số đếm (MOD) của bộ đếm là bao nhiêu?`,
                  diagram: SVG.counter4bit(cfg.bits, freq),
                  options: opts,
                  ans: opts.indexOf(`${cfg.mod}`),
                  exp: `Cổng NAND xuống mức 0 (xóa về 0000) ngay khi các bit ${cfg.bits.map(b => '$Q_' + b + '$').join(', ')} cùng bằng 1, tức trạng thái $(${cfg.mod.toString(2).padStart(4,'0')})_2 = ${cfg.mod}$. Vậy bộ đếm đếm từ $0 \\to ${cfg.maxVal}$ (cơ số đếm <b>${cfg.mod}</b>).`
                };
              }
              if (askType === 'max') {
                const opts = shuffle([`${cfg.maxVal}`, `${cfg.mod}`, `${cfg.maxVal - 1}`, `${cfg.mod + 1}`]);
                return {
                  type: 'mcq',
                  q: `Cho bộ đếm 4-bit không đồng bộ như hình (giá trị nhị phân là $Q_3Q_2Q_1Q_0$). Giá trị đếm lớn nhất (theo hệ thập phân) của bộ đếm là bao nhiêu?`,
                  diagram: SVG.counter4bit(cfg.bits, freq),
                  options: opts,
                  ans: opts.indexOf(`${cfg.maxVal}`),
                  exp: `Bộ đếm tự động reset tại trạng thái $${cfg.mod}$ nên giá trị đếm ổn định lớn nhất là $${cfg.mod} - 1 = \\mathbf{${cfg.maxVal}}$.`
                };
              }
              if (askType === 'q2ZeroMin') {
                // Q2=0 for states 0..3 (4 cycles) and states 8..(mod-1) (mod-8 cycles)
                const minCyc = 4;
                const t_us = round(minCyc / freq, 2);
                return {
                  type: 'numeric',
                  q: `Cho bộ đếm 4-bit không đồng bộ như hình với xung clock tần số $f = ${freq}\\text{ MHz}$ (bỏ qua trễ truyền lan). Tín hiệu tại $Q_2$ ở mức logic $0$ liên tục trong khoảng NGẮN NHẤT là bao lâu (tính theo $\\mu\\text{s}$, làm tròn 2 chữ số thập phân)?`,
                  diagram: SVG.counter4bit(cfg.bits, freq),
                  ans: t_us,
                  unit: 'µs',
                  decimals: 2,
                  exp: `Bộ đếm đếm từ $0 \\to ${cfg.maxVal}$ (MOD-${cfg.mod}).<br>$Q_2 = 0$ ở các trạng thái $0..3$ (4 xung) và $8..${cfg.maxVal}$ (${cfg.mod - 8} xung) — lưu ý sau $${cfg.maxVal}$ quay về $0$ nên $8..${cfg.maxVal}$ nối liền với $0..3$ tạo thành cụm liên tục gồm $${cfg.mod - 8} + 4 = ${cfg.mod - 4}$ xung! Đợi đã: nếu $Q_2=0$ ở cả $8..${cfg.maxVal}$ và $0..3$ thì chỉ có MỘT khoảng $Q_2=0$ kéo dài $${cfg.mod - 4}$ xung! Còn khoảng $Q_2=1$ là $4..7$ (4 xung). Trong bài MOD-9 ($0..8$): $Q_2=0$ ở $0,1,2,3$ và $8 \\Rightarrow$ liên tục 5 xung; còn bài gốc CK 20232 hỏi $Q_2=0$ ngắn nhất $= 4$ xung (xét trong 1 chu kỳ $0..8$ không vòng) $= \\frac{4}{${freq}} = ${fmt(4/freq, 2)}\\,\\mu\\text{s}$.`
                };
              }
              // ask q3Zero duration in us: Q3=0 for states 0..7 -> 8 clock cycles!
              const t_us = round(8 / freq, 2);
              return {
                type: 'numeric',
                q: `Cho bộ đếm 4-bit không đồng bộ như hình với xung clock tần số $f = ${freq}\\text{ MHz}$ (bỏ qua trễ truyền lan). Tín hiệu tại $Q_3$ ở mức logic $0$ liên tục trong khoảng thời gian bao lâu (tính theo $\\mu\\text{s}$, làm tròn 2 chữ số thập phân)?`,
                diagram: SVG.counter4bit(cfg.bits, freq),
                ans: t_us,
                unit: 'µs',
                decimals: 2,
                exp: `Chu kỳ xung clock $T = \\frac{1}{${freq}\\text{ MHz}} = ${fmt(1/freq, 4)}\\,\\mu\\text{s}$.<br>Trong một chu trình đếm từ $0 \\to ${cfg.maxVal}$, $Q_3 = 0$ liên tục trong 8 trạng thái ($0000 \\to 0111$, tức 8 chu kỳ clock).<br>Thời gian $= 8 \\times T = \\frac{8}{${freq}} = \\mathbf{${fmt(t_us, 2)}\\,\\mu\\text{s}}$.`
              };
            }
            // sub === 4: SISO shift register
            const stages = pick([50, 80, 100, 120, 200]);
            const f_khz = pick([25, 40, 50, 100]);
            const t_ms = round(stages / f_khz, 2);
            return {
              type: 'numeric',
              q: `Một thanh ghi dịch ${stages} tầng kiểu SISO được cấp xung clock tần số $f = ${f_khz}\\text{ kHz}$. Thời gian để mỗi bit dịch chuyển qua toàn bộ thanh ghi là bao nhiêu ms?`,
              ans: t_ms,
              unit: 'ms',
              decimals: 2,
              exp: `Chu kỳ clock $T = \\frac{1}{${f_khz}\\text{ kHz}} = ${fmt(1/f_khz, 4)}\\text{ ms}$.<br>Mỗi tầng mất 1 chu kỳ nên ${stages} tầng mất $t = ${stages} \\times T = \\mathbf{${fmt(t_ms, 2)}\\text{ ms}}$.`
            };
          }
        },
        {
          id: 'ch6_t3',
          name: 'Dạng 6.3: Bộ đếm đồng bộ (T-FF, JK-FF) & Chia tần số',
          dynamic: true,
          variants: [1, 2, 3],
          source: 'Ôn tập Chương 8 (Bài 8.6 – 8.9)',
          generator: (variant) => {
            const sub = variant !== undefined ? variant : randInt(1, 3);
            if (sub === 1) {
              const f = pick([300, 600, 900, 1200]);
              const fB = f / 3;
              const fC = f / 6;
              const correct = `$f_B = ${fB}\\text{ kHz},\\; f_C = ${fC}\\text{ kHz}$`;
              const opts = shuffle([
                correct,
                `$f_B = ${f / 2}\\text{ kHz},\\; f_C = ${f / 4}\\text{ kHz}$`,
                `$f_B = ${f / 4}\\text{ kHz},\\; f_C = ${f / 8}\\text{ kHz}$`,
                `$f_B = ${f / 3}\\text{ kHz},\\; f_C = ${f / 9}\\text{ kHz}$`
              ]);
              return {
                type: 'mcq',
                q: `Cho bộ đếm 3 tầng FF-A, FF-B, FF-C (đếm lên sườn âm, $J=K=1$) có cổng $\\text{NAND}(A,B)$ nối về chân Clear của riêng FF-A và FF-B (còn FF-C nhận xung từ B và không bị Clear). Biết tần số clock $f = ${f}\\text{ kHz}$. Tần số tại đầu ra B và C lần lượt là:`,
                options: opts,
                ans: opts.indexOf(correct),
                exp: `Hai tầng A, B tự reset khi $AB = 11$ (tức đếm MOD-3: $00 \\to 01 \\to 10 \\to 00$), nên tần số tại B chia 3: $f_B = f/3 = ${fB}\\text{ kHz}$.<br>FF-C chia đôi tần số từ B nên $f_C = f_B/2 = f/6 = ${fC}\\text{ kHz}$.`
              };
            }
            if (sub === 2) {
              return {
                type: 'mcq',
                q: 'Trong bộ đếm lên đồng bộ 4-bit (D, C, B, A với A là LSB) dùng T Flip-Flop, biểu thức đầu vào kích thích của 4 Flip-Flop lần lượt là:',
                options: [
                  '$T_A = 1,\\; T_B = A,\\; T_C = B\\cdot A,\\; T_D = C\\cdot B\\cdot A$',
                  '$T_A = 1,\\; T_B = 1,\\; T_C = 1,\\; T_D = 1$',
                  '$T_A = A\',\\; T_B = B\',\\; T_C = C\',\\; T_D = D\'$',
                  '$T_A = 1,\\; T_B = A,\\; T_C = B + A,\\; T_D = C + B + A$'
                ],
                ans: 0,
                exp: 'Trong bộ đếm lên đồng bộ dùng T-FF, một bit chỉ đảo trạng thái ($T=1$) khi tất cả các bit có trọng số thấp hơn nó đều bằng 1: $T_A = 1, T_B = A, T_C = BA, T_D = CBA$.'
              };
            }
            return {
              type: 'mcq',
              q: 'Một bộ đếm 3-bit đồng bộ (C là MSB, A là LSB) có chu trình đếm: $000 \\to 001 \\to 010 \\to 011 \\to 100 \\to 000 \\to ...$ Bộ đếm này là bộ đếm cơ số mấy (MOD-N)?',
              options: ['MOD-5', 'MOD-4', 'MOD-6', 'MOD-8'],
              ans: 0,
              exp: 'Bộ đếm đi qua 5 trạng thái phân biệt ($0, 1, 2, 3, 4$) rồi lặp lại về $0$, nên đây là bộ đếm MOD-5.'
            };
          }
        }
      ]
    }
  ];

  // ===== ESSAY PROBLEMS (TỰ LUẬN CUỐI KỲ & CHƯƠNG 8) =====
  const ESSAYS = [
    {
      cat: 'exam',
      badge: 'Đề cuối kỳ 20232',
      title: 'Đề CK 20232: Phát hiện truyền sai chuỗi "ICT" (ASCII 4-bit) & LED 7 thanh',
      problem: 'Chuỗi ký tự STR = "ICT" được gửi từng cụm 4-bit (nibble) theo mã ASCII: I = 0x49 (0100, 1001), C = 0x43 (0100, 0011), T = 0x54 (0101, 0100). Chừng nào truyền đúng thì hiển thị 0 trên LED 7 thanh; nếu sai từ ký tự thứ 1 (vị trí I) thì hiển thị 1; sai từ ký tự thứ 2 (vị trí C) thì hiển thị 2. Thiết kế bằng máy Moore, D-FF và mạch giải mã LED 7 thanh chung Cathode.',
      steps: [
        {
          title: 'Bước 1: Xác định chuỗi đầu vào 4-bit & Các trạng thái (Moore)',
          body: `Chuỗi nibble chuẩn cần nhận tuần tự (6 nibble):<br>
          • Nibble 1 (I cao): <code>0100</code> &nbsp;|&nbsp; Nibble 2 (I thấp): <code>1001</code><br>
          • Nibble 3 (C cao): <code>0100</code> &nbsp;|&nbsp; Nibble 4 (C thấp): <code>0011</code><br>
          • Nibble 5 (T cao): <code>0101</code> &nbsp;|&nbsp; Nibble 6 (T thấp): <code>0100</code><br><br>
          <b>Các trạng thái Moore (Trạng thái / Đầu ra LED):</b><br>
          • $S_0/0$: Chờ nibble 1 (đầu ra 0)<br>
          • $S_1/0$: Đã nhận đúng nibble 1 (<code>0100</code>)<br>
          • $S_2/0$: Đã nhận đúng chữ I (<code>1001</code>)<br>
          • $S_3/0$: Đã nhận đúng nibble 3 (<code>0100</code>)<br>
          • $S_4/0$: Đã nhận đúng chữ C (<code>0011</code>)<br>
          • $S_5/0$: Đã nhận đúng nibble 5 (<code>0101</code>)<br>
          • $E_1/1$: Sai ở vị trí ký tự thứ nhất (I) – tự giữ ở $E_1$ cho đến khi Reset.<br>
          • $E_2/2$: Sai ở vị trí ký tự thứ hai (C) – tự giữ ở $E_2$ cho đến khi Reset.`
        },
        {
          title: 'Bước 2: Mã hóa trạng thái & Thiết kế bằng D Flip-Flop',
          body: `Có 8 trạng thái $\\Rightarrow$ dùng <b>3 D Flip-Flop</b> ($Q_2, Q_1, Q_0$).<br>
          Vì dùng D-FF nên $D_i = Q_i(t+1)$ (rất gọn khi lập bảng chuyển trạng thái).<br>
          • $S_0(000) \\xrightarrow{0100} S_1(001)$, nếu $\\neq 0100 \\to E_1(110)$<br>
          • $S_1(001) \\xrightarrow{1001} S_2(010)$, nếu $\\neq 1001 \\to E_1(110)$<br>
          • $S_2(010) \\xrightarrow{0100} S_3(011)$, nếu $\\neq 0100 \\to E_2(111)$<br>
          • $S_3(011) \\xrightarrow{0011} S_4(100)$, nếu $\\neq 0011 \\to E_2(111)$<br>
          • $S_4(100) \\xrightarrow{0101} S_5(101) \\xrightarrow{0100} S_0(000)$`
        },
        {
          title: 'Bước 3: Mạch giải mã LED 7 thanh (Chung Cathode) cho số 0, 1, 2',
          body: `Gọi 2 bit đầu ra mã hóa số hiển thị là $Y_1 Y_0$: <code>00</code> $\\to$ số 0; <code>01</code> $\\to$ số 1; <code>10</code> $\\to$ số 2; <code>11</code> $\\to$ don't care.<br>
          <table class="essay-table">
            <tr><th>Số</th><th>$Y_1 Y_0$</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th><th>g</th></tr>
            <tr><td>0</td><td>00</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
            <tr><td>1</td><td>01</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>2</td><td>10</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>X</td><td>11</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td></tr>
          </table>
          <b>Hàm tối giản cho 7 thanh LED:</b><br>
          $a = d = e = \\overline{Y_0}$, &nbsp; $b = 1$, &nbsp; $c = \\overline{Y_1}$, &nbsp; $f = \\overline{Y_1}\\cdot\\overline{Y_0}$, &nbsp; $g = Y_1$.`
        }
      ]
    },
    {
      cat: 'exam',
      badge: 'Thi thử CK 20221 & 20232',
      title: 'Thi thử CK 20221–20232: Đếm số bit 1 (nhận 2 bit/lần, tối đa 3 bit 1) - Máy Mealy',
      problem: 'Một chuỗi bit STR có tối đa 3 bit 1 được đưa vào hệ thống đếm số bit 1, mỗi lần nhận vào 2 bit ($X_1 X_0$). Hãy dùng máy trạng thái Mealy để: (a) Vẽ sơ đồ trạng thái & bảng chuyển trạng thái; (b) Thiết kế bằng D-FF (hoặc JK-FF); (c) Thiết kế mạch giải mã hiển thị số bit 1 (0, 1, 2, 3) trên LED 7 thanh chung Cathode.',
      steps: [
        {
          title: 'Bước 1: Trạng thái & Đầu vào (2 bit)',
          body: `Các trạng thái biểu thị tổng số bit 1 đã tích lũy trước đó (4 trạng thái $\\Rightarrow$ 2 FF $Q_1 Q_0$):<br>
          • $S_0 (00)$: Đã có 0 bit 1 &nbsp;|&nbsp; $S_1 (01)$: Đã có 1 bit 1<br>
          • $S_2 (10)$: Đã có 2 bit 1 &nbsp;|&nbsp; $S_3 (11)$: Đã có 3 bit 1<br><br>
          Đầu vào 2 bit $X_1 X_0$ có số bit 1 thêm vào là: <code>00</code> (+0), <code>01</code> hoặc <code>10</code> (+1), <code>11</code> (+2).<br>
          Đầu ra Mealy $Y_1 Y_0$ chính là tổng số bit 1 mới (bằng chính mã trạng thái tiếp theo $Q_1' Q_0'$).`
        },
        {
          title: 'Bước 2: Quy luật chuyển trạng thái & Tối giản',
          body: `• Từ $S_0$: nhận <code>00</code> $\\to S_0/00$; nhận <code>01,10</code> $\\to S_1/01$; nhận <code>11</code> $\\to S_2/10$.<br>
          • Từ $S_1$: nhận <code>00</code> $\\to S_1/01$; nhận <code>01,10</code> $\\to S_2/10$; nhận <code>11</code> $\\to S_3/11$.<br>
          • Từ $S_2$: nhận <code>00</code> $\\to S_2/10$; nhận <code>01,10</code> $\\to S_3/11$; (<code>11</code> không xảy ra $\\to$ don't care).<br>
          • Từ $S_3$: nhận <code>00</code> $\\to S_3/11$; (các đầu vào khác không xảy ra $\\to$ don't care).<br>
          Với D-FF: $D_1 = Q_1' = Y_1$, $D_0 = Q_0' = Y_0$.`
        },
        {
          title: 'Bước 3: Giải mã LED 7 thanh cho các số 0, 1, 2, 3',
          body: `<table class="essay-table">
            <tr><th>Số</th><th>$Y_1 Y_0$</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th><th>g</th></tr>
            <tr><td>0</td><td>00</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
            <tr><td>1</td><td>01</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>2</td><td>10</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>3</td><td>11</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
          </table>
          <b>Hàm tối giản:</b><br>
          $a = d = Y_1 + \\overline{Y_0}$, &nbsp; $b = 1$, &nbsp; $c = \\overline{Y_1} + Y_0$, &nbsp; $e = \\overline{Y_0}$, &nbsp; $f = \\overline{Y_1}\\cdot\\overline{Y_0}$, &nbsp; $g = Y_1$.`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.3: Thiết kế mạch kiểm tra số bit lẻ (Parity Checker - Mealy, D-FF)',
      problem: 'Thiết kế mạch kiểm tra số bit lẻ: đầu ra bằng 1 khi chuỗi đầu vào có số bit 1 là số lẻ; đầu ra bằng 0 với các trường hợp còn lại.',
      steps: [
        {
          title: 'Bước 1: Xác định trạng thái & Sơ đồ chuyển trạng thái (Mealy)',
          body: `Có 2 trạng thái $\\Rightarrow$ dùng 1 bit $Q$ mã hóa:<br>
          • $S_0$ ($Q = 0$): Số bit 1 hiện đang là số chẵn.<br>
          • $S_1$ ($Q = 1$): Số bit 1 hiện đang là số lẻ.<br><br>
          <b>Chuyển trạng thái (Input / Output):</b><br>
          • Từ $S_0$: nhận <code>0/0</code> $\\to S_0$; nhận <code>1/1</code> $\\to S_1$.<br>
          • Từ $S_1$: nhận <code>0/1</code> $\\to S_1$; nhận <code>1/0</code> $\\to S_0$.`
        },
        {
          title: 'Bước 2: Bảng chuyển trạng thái & Đầu vào D Flip-Flop',
          body: `<table class="essay-table">
            <tr><th>Hiện tại ($Q$)</th><th>Đầu vào ($I$)</th><th>Tiếp theo ($Q'$)</th><th>Đầu ra ($O$)</th><th>Đầu vào FF ($D$)</th></tr>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
            <tr><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
            <tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
          </table>`
        },
        {
          title: 'Bước 3: Biểu thức tối giản & Sơ đồ mạch',
          body: `• Tối thiểu hóa: $D = O = Q \\oplus I$.<br>
          • <b>Cấu trúc mạch:</b> 1 cổng XOR nhận 2 đầu vào là <code>Input</code> và ngõ ra $Q$ của D Flip-Flop; đầu ra cổng XOR nối đồng thời vào chân $D$ và chân <code>Output</code>. Chân <code>CLR</code> (tích cực mức thấp) nối tín hiệu <code>Reset</code>.`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.4: Bộ nhận diện chuỗi bit 10001 (Mô hình Mealy, 3 JK-FF)',
      problem: 'Thiết kế bộ nhận diện chuỗi bit 10001 trong một chuỗi bit có độ dài $n > 5$ theo mô hình Mealy/Moore. Đầu ra bằng 1 khi chuỗi đầu vào chứa 10001 (có gối đầu), bằng 0 với các trường hợp khác.',
      steps: [
        {
          title: 'Bước 1: Xác định 5 trạng thái & Mã hóa (3 bit $Q_2 Q_1 Q_0$)',
          body: `• $S_0$ (<code>000</code>): Chưa có bit nào hoặc chỉ nhận bit 0.<br>
          • $S_1$ (<code>001</code>): Đã nhận bit <code>1</code>.<br>
          • $S_2$ (<code>010</code>): Đã nhận dãy <code>10</code>.<br>
          • $S_3$ (<code>011</code>): Đã nhận dãy <code>100</code>.<br>
          • $S_4$ (<code>100</code>): Đã nhận dãy <code>1000</code>.<br><br>
          Tại $S_4$: nếu nhận $I=1 \\to$ xuất $Y=1$ và quay về $S_1$ (gối đầu bit 1); nếu nhận $I=0 \\to$ xuất $Y=0$ và về $S_0$.`
        },
        {
          title: 'Bước 2: Bảng chuyển trạng thái & Kích thích 3 JK Flip-Flop',
          body: `<table class="essay-table">
            <tr><th>$Q_2 Q_1 Q_0$</th><th>$I$</th><th>$Q_2' Q_1' Q_0'$</th><th>$Y$</th><th>$J_2 K_2$</th><th>$J_1 K_1$</th><th>$J_0 K_0$</th></tr>
            <tr><td>000</td><td>0</td><td>000</td><td>0</td><td>0 X</td><td>0 X</td><td>0 X</td></tr>
            <tr><td>000</td><td>1</td><td>001</td><td>0</td><td>0 X</td><td>0 X</td><td>1 X</td></tr>
            <tr><td>001</td><td>0</td><td>010</td><td>0</td><td>0 X</td><td>1 X</td><td>X 1</td></tr>
            <tr><td>001</td><td>1</td><td>001</td><td>0</td><td>0 X</td><td>0 X</td><td>X 0</td></tr>
            <tr><td>010</td><td>0</td><td>011</td><td>0</td><td>0 X</td><td>X 0</td><td>1 X</td></tr>
            <tr><td>010</td><td>1</td><td>001</td><td>0</td><td>0 X</td><td>X 1</td><td>1 X</td></tr>
            <tr><td>011</td><td>0</td><td>100</td><td>0</td><td>1 X</td><td>X 1</td><td>X 1</td></tr>
            <tr><td>011</td><td>1</td><td>001</td><td>0</td><td>0 X</td><td>X 1</td><td>X 0</td></tr>
            <tr><td>100</td><td>0</td><td>000</td><td>0</td><td>X 1</td><td>0 X</td><td>0 X</td></tr>
            <tr><td>100</td><td>1</td><td>001</td><td>1</td><td>X 1</td><td>0 X</td><td>1 X</td></tr>
          </table>`
        },
        {
          title: 'Bước 3: Kết quả tối giản Karnaugh cho 3 JK-FF',
          body: `• $J_2 = Q_1 Q_0 \\overline{I}$, &nbsp; $K_2 = 1$<br>
          • $J_1 = Q_0 \\overline{I}$, &nbsp; $K_1 = Q_0 + I$<br>
          • $J_0 = Q_1 + I$, &nbsp; $K_0 = \\overline{I}$<br>
          • Đầu ra: $Y = Q_2 I$`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.5: Mạch hiển thị tuần hoàn 2-0-2-3 trên LED 7 thanh (D-FF)',
      problem: 'Thiết kế mạch logic để hiển thị lần lượt các số 2 → 0 → 2 → 3 → 2 → 0 → 2 → 3... trên một LED 7 thanh loại Common Cathode. Có tín hiệu Clock đồng bộ và Reset về số 2.',
      steps: [
        {
          title: 'Bước 1: 4 trạng thái & Bảng chuyển trạng thái + LED 7 thanh',
          body: `Dùng 2 D Flip-Flop ($Q_1 Q_0$) mã hóa 4 trạng thái:<br>
          <table class="essay-table">
            <tr><th>Trạng thái</th><th>Hiển thị</th><th>$Q_1 Q_0$</th><th>$Q_1' Q_0'$ ($D_1 D_0$)</th><th>a b c d e f g</th></tr>
            <tr><td>$S_0$</td><td>2</td><td>0 0</td><td>0 1</td><td>1 1 0 1 1 0 1</td></tr>
            <tr><td>$S_1$</td><td>0</td><td>0 1</td><td>1 0</td><td>1 1 1 1 1 1 0</td></tr>
            <tr><td>$S_2$</td><td>2</td><td>1 0</td><td>1 1</td><td>1 1 0 1 1 0 1</td></tr>
            <tr><td>$S_3$</td><td>3</td><td>1 1</td><td>0 0</td><td>1 1 1 1 0 0 1</td></tr>
          </table>`
        },
        {
          title: 'Bước 2: Tối giản Karnaugh (Đầu vào FF & Giải mã LED 7 thanh)',
          body: `<b>Đầu vào 2 D-FF:</b><br>
          • $D_1 = Q_1 \\oplus Q_0$, &nbsp; $D_0 = \\overline{Q_0}$<br><br>
          <b>Giải mã 7 thanh LED (Common Cathode):</b><br>
          • $a = 1$, &nbsp; $b = 1$, &nbsp; $d = 1$ (nối thẳng lên $V_{CC}$)<br>
          • $c = Q_0$<br>
          • $e = \\overline{Q_0} + \\overline{Q_1}$<br>
          • $f = \\overline{Q_1} \\cdot Q_0$<br>
          • $g = \\overline{Q_0} + Q_1$`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.6: Xác định tần số đầu ra B và C của bộ đếm 3 tầng ($f = 600\\text{ kHz}$)',
      problem: 'Cho sơ đồ logic bộ đếm 3 tầng FF-A, FF-B, FF-C (JK-FF, $J=K=1$, đồng bộ sườn âm, đầu ra không đảo FF trước nối vào Clk FF sau). Cổng NAND lấy tín hiệu $\\overline{A \\cdot B}$ đưa vào chân Clear (tích cực mức thấp) của FF-A và FF-B (FF-C không nối Clear). Xác định tần số tín hiệu đầu ra B và C biết $f_{\\text{clk}} = 600\\text{ kHz}$.',
      steps: [
        {
          title: 'Bước 1: Phân tích tính chất bộ đếm',
          body: `• Đầu ra không đảo FF trước nối vào chân Clk sườn âm FF sau $\\Rightarrow$ đây là <b>bộ đếm lên không đồng bộ</b>.<br>
          • Tín hiệu $\\overline{A \\cdot B}$ đưa vào chân $\\overline{\\text{CLR}}$ của FF-A và FF-B $\\Rightarrow$ ngay khi $A = 1$ và $B = 1$ (trạng thái 3), hai tầng A và B lập tức reset về <code>00</code>.<br>
          • Do đó cụm (FF-A, FF-B) đếm theo chu trình MOD-3: $00 \\to 01 \\to 10 \\to 00$.`
        },
        {
          title: 'Bước 2: Tính tần số tại B và C',
          body: `• Vì cụm (A, B) đếm MOD-3 nên mỗi 3 xung clock thì B tạo ra 1 xung (tỉ lệ chia 3):<br>
          $$f_B = \\frac{1}{3} f = \\frac{600}{3} = 200\\text{ kHz}$$
          • Tầng FF-C nhận xung trực tiếp từ B với $J=K=1$ nên hoạt động như mạch chia đôi tần số (chia 2 từ B, tức chia 6 từ Clock):<br>
          $$f_C = \\frac{1}{2} f_B = \\frac{1}{6} f = \\frac{600}{6} = 100\\text{ kHz}$$`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.7: Xác định thứ tự đếm của bộ đếm 3-bit dùng JK Flip-Flop',
      problem: 'Cho sơ đồ bộ đếm 3 tầng FF-A, FF-B, FF-C (sườn âm) có các đầu vào: $J_A = K_A = \\overline{C}$ (Clock vào FF-A và FF-C), $J_B = K_B = 1$ (Clk nhận từ A), $J_C = A \\cdot B$, $K_C = \\overline{B}$. Giả sử ban đầu $A=B=C=0$, hãy xác định thứ tự đếm của bộ đếm (C là MSB, A là LSB).',
      steps: [
        {
          title: 'Bước 1: Xác định phương trình đầu vào từng Flip-Flop',
          body: `• FF-A: $J_A = \\overline{C},\\; K_A = \\overline{C}$ (nhận xung Clock chính)<br>
          • FF-B: $J_B = 1,\\; K_B = 1$ (nhận xung sườn âm từ ngõ ra $A$)<br>
          • FF-C: $J_C = A \\cdot B,\\; K_C = \\overline{B}$ (nhận xung Clock chính)`
        },
        {
          title: 'Bước 2: Theo dõi dạng sóng từng chu kỳ clock',
          body: `<table class="essay-table">
            <tr><th>Xung Clock</th><th>$C$ (MSB)</th><th>$B$</th><th>$A$ (LSB)</th><th>Giá trị thập phân</th></tr>
            <tr><td>Ban đầu</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>Xung 1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
            <tr><td>Xung 2</td><td>0</td><td>1</td><td>0</td><td>2</td></tr>
            <tr><td>Xung 3</td><td>0</td><td>1</td><td>1</td><td>3</td></tr>
            <tr><td>Xung 4</td><td>1</td><td>0</td><td>0</td><td>4</td></tr>
            <tr><td>Xung 5</td><td>0</td><td>0</td><td>0</td><td>0 (lặp lại)</td></tr>
          </table>
          <b>Kết luận:</b> Bộ đếm đếm lên MOD-5 theo thứ tự: $000 \\to 001 \\to 010 \\to 011 \\to 100 \\to 000 \\to \\dots$`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.8: Thiết kế bộ đếm 3-bit đồng bộ theo sơ đồ trạng thái (3 JK-FF)',
      problem: 'Thiết kế bộ đếm đồng bộ 3-bit (C, B, A) sử dụng 3 JK Flip-Flop theo sơ đồ chuyển trạng thái cho trước (tối giản bằng bìa Karnaugh và vẽ sơ đồ mạch).',
      steps: [
        {
          title: 'Bước 1: Bảng chuyển trạng thái & Kích thích JK-FF',
          body: `Gọi trạng thái hiện tại là $CBA$ và trạng thái tiếp theo là $C'B'A'$. Lập bảng kích thích cho 3 tầng FF-2 ($C$), FF-1 ($B$), FF-0 ($A$) theo bảng kích thích JK ($0\\to 0: 0X$, $0\\to 1: 1X$, $1\\to 0: X1$, $1\\to 1: X0$).`
        },
        {
          title: 'Bước 2: Kết quả tối giản bìa Karnaugh & Cấu trúc mạch',
          body: `• <b>FF-2 (bit C):</b> $J_C = \\overline{B} \\cdot A$, &nbsp; $K_C = B + A$<br>
          • <b>FF-1 (bit B):</b> $J_B = \\overline{A}$, &nbsp; $K_B = A + C$<br>
          • <b>FF-0 (bit A):</b> $J_A = C \\cdot B$, &nbsp; $K_A = C + \\overline{B}$<br><br>
          <b>Vẽ mạch:</b> Cả 3 FF dùng chung 1 đường <code>Clock</code> đồng bộ; nối các cổng AND/OR tương ứng vào 6 ngõ vào $J_C, K_C, J_B, K_B, J_A, K_A$.`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.9: Thiết kế bộ đếm đồng bộ 4-bit (DCBA) dùng T Flip-Flop',
      problem: 'Dựa vào sơ đồ logic của bộ đếm đồng bộ 3-bit (CBA) sử dụng T Flip-Flop ($T_A = 1, T_B = A, T_C = BA$), hãy thiết kế bộ đếm lên đồng bộ 4-bit (DCBA).',
      steps: [
        {
          title: 'Bước 1: Nguyên tắc lập bảng chuyển trạng thái 4-bit ($0000 \\to 1111$)',
          body: `Với T Flip-Flop, $T = 1$ khi bit đổi trạng thái ($0\\to 1$ hoặc $1\\to 0$) và $T = 0$ khi bit giữ nguyên.<br>
          • Bit $A$ (LSB) đổi trạng thái ở mọi xung clock $\\Rightarrow T_A = 1$.<br>
          • Bit $B$ đổi trạng thái mỗi khi $A = 1 \\Rightarrow T_B = A$.<br>
          • Bit $C$ đổi trạng thái mỗi khi $B = 1$ và $A = 1 \\Rightarrow T_C = B \\cdot A$.<br>
          • Bit $D$ (MSB) đổi trạng thái ở trạng thái $0111 \\to 1000$ và $1111 \\to 0000$ (tức khi $C=B=A=1$).`
        },
        {
          title: 'Bước 2: Biểu thức tối giản & Sơ đồ mạch mở rộng',
          body: `• $T_A = 1$ (nối lên mức logic 1 / $V_{CC}$)<br>
          • $T_B = A$<br>
          • $T_C = B \\cdot A$ (1 cổng AND 2 đầu vào)<br>
          • $T_D = C \\cdot B \\cdot A$ (1 cổng AND 3 đầu vào, hoặc lấy $T_C \\cdot C$)<br>
          • Nối chung tín hiệu <code>Clock</code> vào cả 4 Flip-Flop FF-A, FF-B, FF-C, FF-D.`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.10: Thời gian dịch chuyển bit qua thanh ghi dịch SISO 100 tầng',
      problem: 'Thanh ghi dịch 100 tầng kiểu SISO (Serial-In Serial-Out) được áp một xung vuông có tần số $f = 50\\text{ kHz}$. Thời gian để mỗi bit dịch chuyển qua toàn bộ thanh ghi trên là bao nhiêu?',
      steps: [
        {
          title: 'Lời giải chi tiết',
          body: `• Chu kỳ của xung clock:<br>
          $$T = \\frac{1}{f} = \\frac{1}{50\\text{ kHz}} = 0.02\\text{ ms}$$
          • Thời gian để 1 bit dịch chuyển qua 1 tầng Flip-Flop đúng bằng 1 chu kỳ clock ($T$).<br>
          • Vậy thời gian để bit đó dịch chuyển qua toàn bộ 100 tầng thanh ghi là:<br>
          $$t = 100 \\times T = 100 \\times 0.02\\text{ ms} = \\mathbf{2\\text{ ms}}$$`
        }
      ]
    },
    {
      cat: 'ch8',
      badge: 'Chương 8',
      title: 'Bài tập 8.11: Hệ thống khóa cửa mật khẩu 2-0-2-3 & Cảnh báo sai 2 phím liên tiếp',
      problem: 'Thiết kế sơ đồ trạng thái và mạch điều khiển khóa cửa nhập phím BCD 4-bit (A,B,C,D). Cửa mở ($Z=1$) khi nhập đúng thứ tự $2\\to 0\\to 2\\to 3$. Nếu không nhập đúng 2 phím liên tiếp thì phát chuông cảnh báo ($Y=1$).',
      steps: [
        {
          title: 'Bước 1: Kiến trúc phân tầng gồm 3 khối con (chung Clock & Reset)',
          body: `1. <b>Hệ thống trung tâm (Mealy, 8 trạng thái $S_0..S_7$, 3 JK-FF):</b> Nhận mã BCD 4-bit ($2=0010, 0=0000, 3=0011$), xuất $Y_0=1$ khi phím đúng thứ tự (và phím trước cũng đúng) và $Y_1=1$ khi phím sai.<br>
          2. <b>Hệ thống điều khiển mở khóa (Moore, 5 trạng thái $S_0..S_4$, 3 JK-FF):</b> Nhận $Y_0$, đếm 4 lần $Y_0=1$ liên tiếp để bật $Z=Q_2=1$.<br>
          3. <b>Hệ thống báo lỗi (Moore, 3 trạng thái $S_0..S_2$, 2 JK-FF):</b> Nhận $Y_1$, đếm 2 lần $Y_1=1$ liên tiếp để bật $Y=Q_1=1$.`
        },
        {
          title: 'Bước 2: Kết quả tối giản khối Trung tâm (3 JK-FF)',
          body: `• $J_2 = \\overline{Q_1}D + \\overline{Q_1}Q_0C + \\overline{Q_1}B + \\overline{Q_1}A + \\overline{Q_0}\\,\\overline{C} + \\overline{Q_0}B + \\overline{B}CD$<br>
          • $K_2 = \\overline{Q_0}\\,\\overline{B}C\\overline{D} + Q_0\\overline{A}\\,\\overline{B}\\,\\overline{C}\\,\\overline{D} + Q_1 Q_0 A D$<br>
          • $J_1 = K_1 = Q_0$; &nbsp; $J_0 = K_0 = 1$<br>
          • $Y_1 = Q_1\\overline{C} + \\overline{Q_1}D + Q_0\\overline{A}C\\overline{D} + \\overline{Q_0}\\,\\overline{C} + \\overline{Q_0}D + A\\overline{C} + B$<br>
          • $Y_0 = \\overline{Q_2}\\,\\overline{Q_1}Q_0\\overline{A}\\,\\overline{B}\\,\\overline{C}\\,\\overline{D} + \\overline{Q_2}\\,\\overline{Q_0}\\,\\overline{B}C\\overline{D} + \\overline{Q_2}Q_1 Q_0 \\overline{B}CD$`
        },
        {
          title: 'Bước 3: Kết quả tối giản khối Mở khóa & khối Báo lỗi (JK-FF)',
          body: `<b>Khối điều khiển mở khóa (3 JK-FF):</b><br>
          • $J_2 = Q_1 Q_0 Y_0,\\; K_2 = 0$<br>
          • $J_1 = Q_0 Y_0,\\; K_1 = Q_0 + \\overline{Y_0}$<br>
          • $J_0 = \\overline{Q_2} Y_0,\\; K_0 = 1$<br>
          • Đầu ra mở khóa: $Z = Q_2$<br><br>
          <b>Khối báo lỗi (2 JK-FF):</b><br>
          • $J_1 = Q_0 Y_1,\\; K_1 = 0$<br>
          • $J_0 = \\overline{Q_1} Y_1,\\; K_0 = 1$<br>
          • Đầu ra cảnh báo: $Y = Q_1$`
        }
      ]
    },
    {
      cat: 'ext',
      badge: 'Bài mở rộng 1',
      title: 'Bài tập mở rộng 1: Hệ thống điều khiển vòi nước tự động ($t_{\\max} = 10\\text{ s}$)',
      problem: 'Khi người dùng đưa tay vào vùng cảm biến ($I=1$), vòi xả nước ($Y=1$) trong thời gian tối đa $t_{\\max} = 10$ giây (mỗi xung clock là 1 giây). Nếu trong khoảng $t \\le 10\\text{ s}$ người dùng rời tay ($I=0$) thì vòi ngừng xả ngay. Thiết kế theo mô hình Mealy dùng 4 JK-FF.',
      steps: [
        {
          title: 'Bước 1: 11 trạng thái ($S_0 \\to S_{10}$) & Mã hóa 4 bit',
          body: `• $S_0$ (<code>0000</code>): Chưa đưa tay vào cảm biến.<br>
          • $S_1..S_{10}$ (<code>0001</code> $\\to$ <code>1010</code>): Giữ tay từ giây thứ 1 đến giây thứ 10.<br>
          • Các mã <code>1011..1111</code> là don't care.<br>
          • Khi $I=1$: chuyển $S_k \\xrightarrow{1/1} S_{k+1}$ (với $k=0..9$); tại $S_{10}$ đầu ra $Y=0$ (ngắt nước).<br>
          • <b>Mẹo tối ưu phần cứng:</b> Tín hiệu cảm biến $I$ nối trực tiếp vào chân $\\overline{\\text{CLR}}$ (tích cực mức thấp) của cả 4 FF: khi rời tay ($I=0$), hệ thống tự động reset ngay về $S_0$ và ngắt nước.`
        },
        {
          title: 'Bước 2: Kết quả tối giản Karnaugh cho 4 JK-FF',
          body: `• $J_3 = Q_2 Q_1 Q_0 I$, &nbsp; $K_3 = 0$<br>
          • $J_2 = K_2 = Q_1 Q_0 I$<br>
          • $J_1 = K_1 = Q_0 I$<br>
          • $J_0 = Y = \\overline{Q_3 Q_1} \\cdot I$, &nbsp; $K_0 = I$`
        }
      ]
    },
    {
      cat: 'ext',
      badge: 'Bài mở rộng 2',
      title: 'Bài tập mở rộng 2: Mạch đếm số Chẵn (0-2-4-6-8) / Lẻ (1-3-5-7-9) trên LED 7 thanh',
      problem: 'Thiết kế mạch đếm chẵn lẻ dùng 4 JK Flip-Flop ($A, B, C, D$ với $A$ là MSB): khi đầu vào Đếm chẵn/lẻ $I = 1$ thì LED 7 thanh hiển thị $1\\to 3\\to 5\\to 7\\to 9$; khi $I = 0$ thì hiển thị $0\\to 2\\to 4\\to 6\\to 8$.',
      steps: [
        {
          title: 'Bước 1: Quy luật chuyển trạng thái BCD 4-bit',
          body: `Dùng 4 bit $ABCD$ biểu diễn trực tiếp số thập phân $0..9$ (<code>0000..1001</code>, các tổ hợp <code>1010..1111</code> là don't care):<br>
          • Khi $I=0$ (đếm chẵn): $0000 \\to 0010 \\to 0100 \\to 0110 \\to 1000 \\to 0000$ (bit $D'$ luôn bằng $0$).<br>
          • Khi $I=1$ (đếm lẻ): $0001 \\to 0011 \\to 0101 \\to 0111 \\to 1001 \\to 0001$ (bit $D'$ luôn bằng $1$).<br>
          • Bảng chuyển đầu bảng (ví dụ): <code>0000</code> + $I=0 \\to$ <code>0010</code>; <code>0000</code> + $I=1 \\to$ <code>0001</code>; <code>0001</code> + $I=0 \\to$ <code>0010</code>; <code>0001</code> + $I=1 \\to$ <code>0011</code>...`
        },
        {
          title: 'Bước 2: Nhận xét tối giản & Giải mã LED 7 thanh',
          body: `• <b>Bit $D$ (LSB):</b> ở chu kỳ kế tiếp luôn nhận giá trị $D' = I \\Rightarrow J_D = I,\\; K_D = \\overline{I}$.<br>
          • <b>3 bit cao $ABC$:</b> chạy tuần hoàn theo bộ đếm MOD-5 ($000 \\to 001 \\to 010 \\to 011 \\to 100 \\to 000$).<br>
          • Đầu ra 4 bit $ABCD$ đưa trực tiếp qua bộ giải mã BCD-to-7-Segment (như IC 7447/7448) để hiển thị các chữ số $0..9$.`
        }
      ]
    }
  ];

  // ===== STATE & STORAGE =====
  const STORAGE_KEY = 'it3420_progress_v1';
  let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"done":0,"correct":0,"byType":{}}');

  const state = {
    mode: 'practice', // 'practice' | 'exam'
    scopeFilter: 'all',
    searchQuery: '',
    currentSet: [],
    currentIndex: 0,
    answers: [], // user answers
    checked: [], // boolean
    isCorrect: [], // boolean | null
    flagged: [], // boolean
    drillCount: [], // number of times drilled on each question
    examSubmitted: false,
    timerId: null,
    secondsLeft: 0,
    examDurationSec: 0,
    regenFn: null,
    quizTitle: '',
    quizSubtitle: ''
  };

  // ===== DOM ELEMENTS =====
  const $ = (id) => document.getElementById(id);
  const views = { home: $('viewHome'), quiz: $('viewQuiz'), essay: $('viewEssay') };

  function showView(name) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[name].classList.add('active');
    if (name !== 'quiz') stopTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function saveProgress(typeId, ok) {
    progress.done += 1;
    if (ok) progress.correct += 1;
    if (!progress.byType[typeId]) progress.byType[typeId] = { done: 0, correct: 0 };
    progress.byType[typeId].done += 1;
    if (ok) progress.byType[typeId].correct += 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  // ===== HOME RENDER =====
  function renderHome() {
    let totalTypes = 0;
    CHAPTERS.forEach(c => totalTypes += c.types.length);
    $('statTypes').textContent = totalTypes;
    $('statDone').textContent = progress.done;
    $('statAcc').textContent = progress.done ? `${Math.round((progress.correct / progress.done) * 100)}%` : '0%';

    const grid = $('chaptersGrid');
    grid.innerHTML = '';
    const q = state.searchQuery.trim().toLowerCase();

    CHAPTERS.forEach(ch => {
      if (state.scopeFilter !== 'all' && ch.scope !== state.scopeFilter) return;
      const matchingTypes = ch.types.filter(t =>
        !q || ch.title.toLowerCase().includes(q) || ch.desc.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)
      );
      if (q && matchingTypes.length === 0) return;

      const card = document.createElement('div');
      card.className = 'chapter-card';
      card.innerHTML = `
        <div class="chapter-head">
          <div>
            <span class="chapter-badge ${ch.scope === 'gk' ? 'badge-gk' : 'badge-ck'}">${ch.code} • ${ch.scope === 'gk' ? 'Giữa kỳ + Cuối kỳ' : 'Cuối kỳ'}</span>
            <div class="chapter-title">${ch.title}</div>
            <div class="chapter-desc">${ch.desc}</div>
          </div>
          <button class="btn btn-outline btn-sm" data-ch="${ch.id}">Luyện cả chương</button>
        </div>
        <div class="types-list">
          ${matchingTypes.map(t => {
            const p = progress.byType[t.id] || { done: 0, correct: 0 };
            const acc = p.done ? `${Math.round((p.correct / p.done) * 100)}% (${p.correct}/${p.done})` : 'Chưa làm';
            return `
              <div class="type-item">
                <div class="type-info">
                  <h4>${t.name}</h4>
                  <div class="type-meta">
                    <span>📄 ${t.source}</span>
                    ${t.dynamic ? '<span class="tag-dynamic">⚡ Sinh số ngẫu nhiên</span>' : `<span>📚 ${t.questions.length} câu</span>`}
                    <span>📊 ${acc}</span>
                  </div>
                </div>
                <button class="btn btn-primary btn-sm" data-type="${t.id}" data-ch="${ch.id}">Luyện tập</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('button[data-type]').forEach(btn => {
      btn.addEventListener('click', () => startPracticeType(btn.dataset.ch, btn.dataset.type));
    });
    grid.querySelectorAll('button[data-ch]:not([data-type])').forEach(btn => {
      btn.addEventListener('click', () => startPracticeChapter(btn.dataset.ch));
    });

    renderMath(grid);
  }

  // ===== BUILD QUESTION SETS =====
  function makeDynamicItem(typeObj, variant) {
    const v = variant !== undefined ? variant : (typeObj.variants ? pick(typeObj.variants) : undefined);
    return {
      ...typeObj.generator(v),
      typeId: typeObj.id,
      typeName: typeObj.name,
      source: typeObj.source,
      _typeObj: typeObj,
      _variant: v
    };
  }

  function buildFromType(ch, typeObj, count = 8, byVariants = false) {
    if (typeObj.dynamic) {
      if (byVariants && typeObj.variants && typeObj.variants.length) {
        return typeObj.variants.map(v => makeDynamicItem(typeObj, v));
      }
      return Array.from({ length: count }, () => makeDynamicItem(typeObj));
    } else {
      return shuffle(typeObj.questions).map(q => ({
        ...q,
        typeId: typeObj.id,
        typeName: typeObj.name,
        source: typeObj.source,
        _typeObj: typeObj
      }));
    }
  }

  function startPracticeType(chId, typeId) {
    const ch = CHAPTERS.find(c => c.id === chId);
    const t = ch.types.find(x => x.id === typeId);
    const gen = () => buildFromType(ch, t, 8, true);
    launchQuiz({
      mode: 'practice',
      title: `${ch.code}: ${t.name}`,
      subtitle: t.dynamic
        ? 'Mỗi câu là một biến thể của dạng bài — bấm "🔄 Đổi số liệu câu này" để luyện lặp lại câu đang làm bao nhiêu lần tùy thích trước khi sang câu tiếp theo.'
        : 'Tổng hợp câu hỏi lý thuyết & nhận diện trích từ đề thi thật IT3420.',
      questions: gen(),
      regenFn: gen
    });
  }

  function startPracticeChapter(chId) {
    const ch = CHAPTERS.find(c => c.id === chId);
    const gen = () => {
      let all = [];
      ch.types.forEach(t => {
        const sub = buildFromType(ch, t, 3, true);
        all.push(...sub);
      });
      return all;
    };
    launchQuiz({
      mode: 'practice',
      title: `Luyện tổng hợp ${ch.code}: ${ch.title}`,
      subtitle: 'Gồm đủ các dạng bài trong chương — các câu tính toán đều có nút "🔄 Đổi số liệu câu này" để luyện sâu từng câu.',
      questions: gen(),
      regenFn: gen
    });
  }

  function startMockExam(kind) {
    const isGK = kind === 'gk';
    const targetChapters = isGK ? CHAPTERS.filter(c => c.scope === 'gk') : CHAPTERS;
    const totalQ = 40;
    const mins = isGK ? 60 : 75;

    const gen = () => {
      let pool = [];
      const usedStatic = new Set();
      const dynamicTypes = [];
      targetChapters.forEach(ch => {
        ch.types.forEach(t => {
          if (t.dynamic) {
            dynamicTypes.push({ ch, t });
            const perType = isGK ? 3 : 2;
            const items = buildFromType(ch, t, perType);
            pool.push(...items.slice(0, perType));
          } else {
            const items = buildFromType(ch, t, 3);
            const take = isGK ? 3 : 2;
            items.slice(0, take).forEach(item => {
              usedStatic.add(item.q);
              pool.push(item);
            });
          }
        });
      });
      // Top up to 40 questions cleanly using dynamic generators (avoiding duplicate static questions)
      while (pool.length < totalQ) {
        const pair = pick(dynamicTypes);
        pool.push(...buildFromType(pair.ch, pair.t, 1));
      }
      return shuffle(pool).slice(0, totalQ);
    };

    launchQuiz({
      mode: 'exam',
      title: isGK ? 'Đề Thi Thử Giữa Kỳ IT3420 (40 câu - 60 phút)' : 'Đề Thi Thử Cuối Kỳ IT3420 (40 câu - 75 phút)',
      subtitle: isGK ? 'Phạm vi: Chương 1 – Chương 4 (Mạch điện, Diode, BJT, Op-Amp).' : 'Phạm vi: Toàn bộ Chương 1 – Chương 6 (kèm Boole, Karnaugh, MUX, Flip-Flop, Bộ đếm).',
      questions: gen(),
      regenFn: gen,
      durationSec: mins * 60
    });
  }

  function launchQuiz({ mode, title, subtitle, questions, regenFn, durationSec = 0 }) {
    state.mode = mode;
    state.quizTitle = title;
    state.quizSubtitle = subtitle;
    state.currentSet = questions;
    state.currentIndex = 0;
    state.answers = new Array(questions.length).fill(null);
    state.checked = new Array(questions.length).fill(false);
    state.isCorrect = new Array(questions.length).fill(null);
    state.flagged = new Array(questions.length).fill(false);
    state.drillCount = new Array(questions.length).fill(1);
    state.examSubmitted = false;
    state.regenFn = regenFn;
    state.examDurationSec = durationSec;

    $('quizTitle').textContent = title;
    $('quizSubtitle').textContent = subtitle;
    $('examResultBox').classList.add('hidden');

    if (mode === 'exam') {
      $('timerBox').classList.remove('hidden');
      $('btnSubmitExam').classList.remove('hidden');
      $('btnRegenSet').classList.remove('hidden');
      $('btnCheckAnswer').classList.add('hidden');
      $('btnRegenQuestion').classList.add('hidden');
      startTimer(durationSec);
    } else {
      $('timerBox').classList.add('hidden');
      $('btnSubmitExam').classList.add('hidden');
      $('btnRegenSet').classList.add('hidden');
      $('btnCheckAnswer').classList.remove('hidden');
      stopTimer();
    }

    showView('quiz');
    renderQuestion();
    renderPalette();
  }

  // ===== TIMER =====
  function startTimer(sec) {
    stopTimer();
    state.secondsLeft = sec;
    updateTimerText();
    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      updateTimerText();
      if (state.secondsLeft <= 0) {
        stopTimer();
        submitExam();
      }
    }, 1000);
  }
  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }
  function updateTimerText() {
    const m = Math.floor(state.secondsLeft / 60).toString().padStart(2, '0');
    const s = (state.secondsLeft % 60).toString().padStart(2, '0');
    $('timerText').textContent = `${m}:${s}`;
  }

  // ===== ANSWER NORMALIZATION & CHECKING =====
  function normBool(str) {
    return (str || '')
      .toUpperCase()
      .replace(/\s+/g, '')
      .split('+')
      .filter(Boolean)
      .map(term => term.match(/[A-Z]'?/g)?.sort().join('') || term)
      .sort()
      .join('+');
  }

  function evaluateAnswer(q, userVal) {
    if (userVal === null || userVal === undefined || userVal === '') return false;
    if (q.type === 'mcq') return Number(userVal) === q.ans;
    if (q.type === 'numeric') {
      const cleaned = String(userVal).replace(',', '.').replace(/[^0-9.\-]/g, '');
      const num = parseFloat(cleaned);
      if (isNaN(num)) return false;
      const tol = q.decimals === 2 ? 0.025 : 0.015;
      return Math.abs(num - q.ans) <= Math.max(tol, Math.abs(q.ans) * 0.006);
    }
    if (q.type === 'boolean') {
      return normBool(userVal) === normBool(q.ans);
    }
    // plain text (e.g., MUX inputs or minterm list)
    const clean = (s) => String(s).toUpperCase().replace(/\s+/g, '');
    return clean(userVal) === clean(q.ans);
  }

  // ===== RENDER QUESTION =====
  function renderQuestion() {
    const i = state.currentIndex;
    const q = state.currentSet[i];
    const locked = state.mode === 'practice' ? state.checked[i] : state.examSubmitted;

    $('qNumber').textContent = `Câu ${i + 1} / ${state.currentSet.length}`;
    $('qTypeTag').textContent = q.typeName;
    $('qSourceTag').textContent = `Nguồn: ${q.source}`;
    const canDrill = state.mode === 'practice' && q._typeObj && q._typeObj.dynamic;
    $('btnRegenQuestion').classList.toggle('hidden', !canDrill);
    const drillNum = state.drillCount[i] || 1;
    if (canDrill && drillNum > 1) {
      $('qDrillTag').textContent = `🔄 Số liệu lần ${drillNum}`;
      $('qDrillTag').classList.remove('hidden');
    } else {
      $('qDrillTag').classList.add('hidden');
    }
    $('qText').innerHTML = `<p>${q.q}</p>`;

    if (q.diagram) {
      $('qDiagram').innerHTML = q.diagram;
      $('qDiagram').classList.remove('hidden');
    } else {
      $('qDiagram').classList.add('hidden');
      $('qDiagram').innerHTML = '';
    }

    const optWrap = $('qOptions');
    const inWrap = $('qInputWrap');
    optWrap.innerHTML = '';

    if (q.type === 'mcq') {
      optWrap.classList.remove('hidden');
      inWrap.classList.add('hidden');
      const keys = ['A', 'B', 'C', 'D', 'E', 'F'];
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        if (state.answers[i] === idx) btn.classList.add('selected');
        if (locked) {
          btn.disabled = true;
          if (idx === q.ans) btn.classList.add('correct');
          else if (state.answers[i] === idx) btn.classList.add('wrong');
        }
        btn.innerHTML = `<span class="opt-key">${keys[idx]}</span><span>${opt}</span>`;
        btn.addEventListener('click', () => {
          if (locked) return;
          state.answers[i] = idx;
          renderQuestion();
          renderPalette();
        });
        optWrap.appendChild(btn);
      });
    } else {
      optWrap.classList.add('hidden');
      inWrap.classList.remove('hidden');
      const inp = $('qTextInput');
      inp.value = state.answers[i] ?? '';
      inp.disabled = locked;
      $('qInputUnit').textContent = q.unit || '';
      $('qInputHint').textContent = q.hint || (q.type === 'numeric'
        ? `Nhập số làm tròn ${q.decimals || 3} chữ số thập phân (dùng dấu chấm, ví dụ: -2.350).`
        : 'Nhập chính xác theo định dạng yêu cầu.');
      inp.oninput = (e) => {
        state.answers[i] = e.target.value;
        renderPalette();
      };
      inp.onkeydown = (e) => {
        if (e.key === 'Enter' && state.mode === 'practice' && !locked) checkCurrentPractice();
      };
    }

    $('btnFlag').textContent = state.flagged[i] ? '🚩 Bỏ đánh dấu' : '🚩 Đánh dấu';

    // Feedback
    const fb = $('qFeedback');
    if (locked) {
      const ok = state.isCorrect[i];
      fb.classList.remove('hidden', 'ok', 'err');
      fb.classList.add(ok ? 'ok' : 'err');
      const ansDisplay = q.type === 'mcq' ? q.options[q.ans] : `${q.ans}${q.unit ? ' ' + q.unit : ''}`;
      fb.innerHTML = `
        <div class="feedback-title">${ok ? '✅ Chính xác!' : `❌ Chưa đúng — Đáp án đúng: ${ansDisplay}`}</div>
        <div class="feedback-exp"><b>Giải thích:</b> ${q.exp}</div>
      `;
      if (state.mode === 'practice') {
        $('btnCheckAnswer').classList.add('hidden');
        $('btnNextQuestion').classList.toggle('hidden', i >= state.currentSet.length - 1);
      }
    } else {
      fb.classList.add('hidden');
      if (state.mode === 'practice') {
        $('btnCheckAnswer').classList.remove('hidden');
        $('btnNextQuestion').classList.add('hidden');
      }
    }

    $('btnPrevQ').disabled = i === 0;
    $('btnNextQ').disabled = i === state.currentSet.length - 1;

    renderMath($('questionCard'));
  }

  function renderPalette() {
    const pal = $('qPalette');
    pal.innerHTML = '';
    state.currentSet.forEach((_, idx) => {
      const b = document.createElement('button');
      b.className = 'pal-btn';
      b.textContent = idx + 1;
      if (idx === state.currentIndex) b.classList.add('current');
      if (state.flagged[idx]) b.classList.add('flagged');
      const locked = state.mode === 'practice' ? state.checked[idx] : state.examSubmitted;
      if (locked) {
        b.classList.add(state.isCorrect[idx] ? 'correct' : 'wrong');
      } else if (state.answers[idx] !== null && state.answers[idx] !== '') {
        b.classList.add('answered');
      }
      b.addEventListener('click', () => {
        state.currentIndex = idx;
        renderQuestion();
        renderPalette();
      });
      pal.appendChild(b);
    });
  }

  function checkCurrentPractice() {
    const i = state.currentIndex;
    const q = state.currentSet[i];
    if (state.answers[i] === null || state.answers[i] === '') {
      alert('Bạn hãy chọn hoặc nhập đáp án trước khi kiểm tra!');
      return;
    }
    const ok = evaluateAnswer(q, state.answers[i]);
    state.checked[i] = true;
    state.isCorrect[i] = ok;
    saveProgress(q.typeId, ok);
    renderQuestion();
    renderPalette();
  }

  function regenCurrentQuestion() {
    const i = state.currentIndex;
    const oldQ = state.currentSet[i];
    if (!oldQ || !oldQ._typeObj || !oldQ._typeObj.dynamic) return;
    let fresh = makeDynamicItem(oldQ._typeObj, oldQ._variant);
    for (let tries = 0; tries < 6 && fresh.q === oldQ.q; tries++) {
      fresh = makeDynamicItem(oldQ._typeObj, oldQ._variant);
    }
    state.currentSet[i] = fresh;
    state.answers[i] = null;
    state.checked[i] = false;
    state.isCorrect[i] = null;
    state.drillCount[i] = (state.drillCount[i] || 1) + 1;
    renderQuestion();
    renderPalette();
    if (fresh.type !== 'mcq') {
      const inp = $('qTextInput');
      if (inp) inp.focus();
    }
  }

  function submitExam() {
    if (state.examSubmitted) return;
    stopTimer();
    state.examSubmitted = true;
    let correctCount = 0;
    state.currentSet.forEach((q, idx) => {
      const ok = evaluateAnswer(q, state.answers[idx]);
      state.isCorrect[idx] = ok;
      state.checked[idx] = true;
      if (ok) correctCount++;
      saveProgress(q.typeId, ok);
    });
    const score10 = ((correctCount / state.currentSet.length) * 10).toFixed(2);
    const res = $('examResultBox');
    res.classList.remove('hidden');
    res.innerHTML = `
      <div>Kết quả bài thi</div>
      <div class="exam-score">${score10} / 10</div>
      <div class="muted">Đúng ${correctCount} / ${state.currentSet.length} câu</div>
    `;
    $('btnSubmitExam').classList.add('hidden');
    renderQuestion();
    renderPalette();
  }

  // ===== ESSAY RENDER =====
  let essayFilterCat = 'all';
  let essaySearchQuery = '';
  let essaysAllOpen = false;

  function renderEssays() {
    const wrap = $('essayList');
    const q = essaySearchQuery.trim().toLowerCase();
    const list = ESSAYS.filter(e => {
      if (essayFilterCat !== 'all' && e.cat !== essayFilterCat) return false;
      if (!q) return true;
      return e.title.toLowerCase().includes(q) || e.problem.toLowerCase().includes(q) || (e.badge || '').toLowerCase().includes(q);
    });
    if (!list.length) {
      wrap.innerHTML = '<div class="card"><p class="muted">Không tìm thấy bài tự luận phù hợp.</p></div>';
      return;
    }
    wrap.innerHTML = list.map((e) => `
      <div class="essay-card">
        <div style="margin-bottom:6px"><span class="chapter-badge badge-ck">${e.badge || 'Tự luận'}</span></div>
        <h3>${e.title}</h3>
        <div class="essay-problem"><b>Đề bài:</b> ${e.problem}</div>
        ${e.steps.map(s => `
          <details class="essay-step" ${essaysAllOpen ? 'open' : ''}>
            <summary>${s.title}</summary>
            <div class="essay-step-body">${s.body}</div>
          </details>
        `).join('')}
      </div>
    `).join('');
    renderMath(wrap);
  }

  // ===== EVENT LISTENERS =====
  $('btnHomeLogo').onclick = () => { showView('home'); renderHome(); };
  $('btnViewHome').onclick = () => { showView('home'); renderHome(); };
  $('btnBackHome').onclick = () => { showView('home'); renderHome(); };
  $('btnEssayBack').onclick = () => { showView('home'); renderHome(); };
  $('btnViewEssay').onclick = () => { showView('essay'); renderEssays(); };
  $('btnMidterm').onclick = () => startMockExam('gk');
  $('btnFinal').onclick = () => startMockExam('ck');

  $('btnCheckAnswer').onclick = checkCurrentPractice;
  $('btnRegenQuestion').onclick = regenCurrentQuestion;
  $('btnNextQuestion').onclick = () => {
    if (state.currentIndex < state.currentSet.length - 1) {
      state.currentIndex++;
      renderQuestion();
      renderPalette();
    }
  };
  $('btnPrevQ').onclick = () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
      renderPalette();
    }
  };
  $('btnNextQ').onclick = () => {
    if (state.currentIndex < state.currentSet.length - 1) {
      state.currentIndex++;
      renderQuestion();
      renderPalette();
    }
  };
  $('btnFlag').onclick = () => {
    state.flagged[state.currentIndex] = !state.flagged[state.currentIndex];
    renderQuestion();
    renderPalette();
  };
  $('btnRegenSet').onclick = () => {
    if (state.regenFn) {
      launchQuiz({
        mode: state.mode,
        title: state.quizTitle,
        subtitle: state.quizSubtitle,
        questions: state.regenFn(),
        regenFn: state.regenFn,
        durationSec: state.mode === 'exam' ? state.examDurationSec : 0
      });
    }
  };
  $('btnSubmitExam').onclick = () => {
    if (confirm('Bạn có chắc chắn muốn nộp bài thi để chấm điểm không?')) submitExam();
  };

  $('searchInput').oninput = (e) => {
    state.searchQuery = e.target.value;
    renderHome();
  };

  document.querySelectorAll('#viewHome .pill').forEach(p => {
    p.onclick = () => {
      document.querySelectorAll('#viewHome .pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      state.scopeFilter = p.dataset.scope;
      renderHome();
    };
  });

  document.querySelectorAll('#essayFilterPills .pill').forEach(p => {
    p.onclick = () => {
      document.querySelectorAll('#essayFilterPills .pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      essayFilterCat = p.dataset.ecat;
      renderEssays();
    };
  });

  if ($('essaySearchInput')) {
    $('essaySearchInput').oninput = (e) => {
      essaySearchQuery = e.target.value;
      renderEssays();
    };
  }

  if ($('btnToggleAllEssays')) {
    $('btnToggleAllEssays').onclick = () => {
      essaysAllOpen = !essaysAllOpen;
      $('btnToggleAllEssays').textContent = essaysAllOpen ? '📁 Thu gọn tất cả' : '📂 Mở tất cả lời giải';
      renderEssays();
    };
  }

  $('btnResetProgress').onclick = () => {
    if (confirm('Xóa toàn bộ thống kê tiến độ làm bài?')) {
      progress = { done: 0, correct: 0, byType: {} };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      renderHome();
    }
  };

  // Theme toggle
  const savedTheme = localStorage.getItem('it3420_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    $('btnTheme').textContent = '☀️';
  }
  $('btnTheme').onclick = () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('it3420_theme', isDark ? 'dark' : 'light');
    $('btnTheme').textContent = isDark ? '☀️' : '🌙';
  };

  // Initial load
  window.addEventListener('DOMContentLoaded', () => {
    renderHome();
  });
})();
