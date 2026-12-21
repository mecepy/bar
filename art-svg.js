/* ==========================================================================
   MECEPY BAR — Biblioteka Grafik Wektorowych SVG (15 Szkieł, 32+ Dodatki, Ikony)
   Eksport globalny: window.BarArt
   ========================================================================== */
(function () {
  'use strict';

  const VIEWBOX = '0 0 200 260';

  // --- 15 KSZTAŁTÓW SZKŁA (VIEWBOX 200x260, ŚRODEK X=100) ---
  const GLASS_SHAPES = Object.freeze({
    shot: {
      id: 'shot',
      viewBox: VIEWBOX,
      rimY: 146,
      topY: 148,
      bottomY: 222,
      rimLeft: 69,
      rimRight: 131,
      midWidth: 52,
      innerPath: 'M 71 148 L 129 148 L 122 222 Q 100 225 78 222 Z',
      backSvg: `
        <path d="M 69 146 L 78 238 Q 100 243 122 238 L 131 146 Z" fill="rgba(226,232,240,0.045)" />
        <ellipse cx="100" cy="146" rx="31" ry="4.2" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 78 222 Q 100 226 122 222 L 122 238 Q 100 243 78 238 Z" fill="rgba(226,232,240,0.14)" />
        <path d="M 69 146 L 78 238 Q 100 243 122 238 L 131 146" fill="none" stroke="rgba(226,232,240,0.68)" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M 75 156 L 81 218" stroke="rgba(255,255,255,0.28)" stroke-width="3" stroke-linecap="round" />
        <path d="M 123 158 L 118 214" stroke="rgba(255,255,255,0.12)" stroke-width="1.8" stroke-linecap="round" />
      `
    },

    shooter: {
      id: 'shooter',
      viewBox: VIEWBOX,
      rimY: 106,
      topY: 108,
      bottomY: 220,
      rimLeft: 73,
      rimRight: 127,
      midWidth: 46,
      innerPath: 'M 75 108 L 125 108 L 120 220 Q 100 223 80 220 Z',
      backSvg: `
        <path d="M 73 106 L 80 238 Q 100 243 120 238 L 127 106 Z" fill="rgba(226,232,240,0.045)" />
        <ellipse cx="100" cy="106" rx="27" ry="4" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 80 220 Q 100 224 120 220 L 120 238 Q 100 243 80 238 Z" fill="rgba(226,232,240,0.15)" />
        <path d="M 73 106 L 80 238 Q 100 243 120 238 L 127 106" fill="none" stroke="rgba(226,232,240,0.68)" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M 79 116 L 84 216" stroke="rgba(255,255,255,0.28)" stroke-width="2.8" stroke-linecap="round" />
      `
    },

    rocks: {
      id: 'rocks',
      viewBox: VIEWBOX,
      rimY: 112,
      topY: 114,
      bottomY: 218,
      rimLeft: 48,
      rimRight: 152,
      midWidth: 92,
      innerPath: 'M 51 114 L 149 114 L 143 218 Q 100 223 57 218 Z',
      backSvg: `
        <path d="M 48 112 L 56 238 Q 100 245 144 238 L 152 112 Z" fill="rgba(226,232,240,0.045)" />
        <ellipse cx="100" cy="112" rx="52" ry="5.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 57 218 Q 100 224 143 218 L 144 238 Q 100 245 56 238 Z" fill="rgba(226,232,240,0.16)" />
        <path d="M 48 112 L 56 238 Q 100 245 144 238 L 152 112" fill="none" stroke="rgba(226,232,240,0.7)" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M 58 124 L 63 212" stroke="rgba(255,255,255,0.26)" stroke-width="4" stroke-linecap="round" />
        <path d="M 142 126 L 137 210" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-linecap="round" />
      `
    },

    highball: {
      id: 'highball',
      viewBox: VIEWBOX,
      rimY: 68,
      topY: 70,
      bottomY: 226,
      rimLeft: 59,
      rimRight: 141,
      midWidth: 74,
      innerPath: 'M 62 70 L 138 70 L 133 226 Q 100 230 67 226 Z',
      backSvg: `
        <path d="M 59 68 L 66 240 Q 100 246 134 240 L 141 68 Z" fill="rgba(226,232,240,0.045)" />
        <ellipse cx="100" cy="68" rx="41" ry="4.8" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 67 226 Q 100 231 133 226 L 134 240 Q 100 246 66 240 Z" fill="rgba(226,232,240,0.15)" />
        <path d="M 59 68 L 66 240 Q 100 246 134 240 L 141 68" fill="none" stroke="rgba(226,232,240,0.7)" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M 68 82 L 73 220" stroke="rgba(255,255,255,0.26)" stroke-width="3.6" stroke-linecap="round" />
        <path d="M 132 86 L 128 218" stroke="rgba(255,255,255,0.11)" stroke-width="1.8" stroke-linecap="round" />
      `
    },

    collins: {
      id: 'collins',
      viewBox: VIEWBOX,
      rimY: 56,
      topY: 58,
      bottomY: 228,
      rimLeft: 65,
      rimRight: 135,
      midWidth: 64,
      innerPath: 'M 68 58 L 132 58 L 129 228 Q 100 232 71 228 Z',
      backSvg: `
        <path d="M 65 56 L 70 241 Q 100 246 130 241 L 135 56 Z" fill="rgba(226,232,240,0.045)" />
        <ellipse cx="100" cy="56" rx="35" ry="4.4" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 71 228 Q 100 232 129 228 L 130 241 Q 100 246 70 241 Z" fill="rgba(226,232,240,0.15)" />
        <path d="M 65 56 L 70 241 Q 100 246 130 241 L 135 56" fill="none" stroke="rgba(226,232,240,0.7)" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M 73 70 L 77 222" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    martini: {
      id: 'martini',
      viewBox: VIEWBOX,
      rimY: 78,
      topY: 80,
      bottomY: 158,
      rimLeft: 38,
      rimRight: 162,
      midWidth: 66,
      innerPath: 'M 42 80 L 158 80 L 100 158 Z',
      backSvg: `
        <path d="M 38 78 L 100 162 L 162 78 Z" fill="rgba(226,232,240,0.045)" />
        <line x1="100" y1="162" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="4.2" />
        <ellipse cx="100" cy="236" rx="34" ry="6.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="78" rx="62" ry="6" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 38 78 L 100 162 L 162 78" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M 52 88 L 93 144" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
        <line x1="99" y1="168" x2="99" y2="230" stroke="rgba(255,255,255,0.34)" stroke-width="1.3" stroke-linecap="round" />
      `
    },

    coupe: {
      id: 'coupe',
      viewBox: VIEWBOX,
      rimY: 86,
      topY: 88,
      bottomY: 148,
      rimLeft: 44,
      rimRight: 156,
      midWidth: 88,
      innerPath: 'M 47 88 L 153 88 C 153 130 132 148 100 148 C 68 148 47 130 47 88 Z',
      backSvg: `
        <path d="M 44 86 C 44 134 68 152 100 152 C 132 152 156 134 156 86 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="152" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="4.2" />
        <ellipse cx="100" cy="236" rx="34" ry="6.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="86" rx="56" ry="5.5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 44 86 C 44 134 68 152 100 152 C 132 152 156 134 156 86" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" />
        <path d="M 55 98 C 57 122 69 137 86 142" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    margarita: {
      id: 'margarita',
      viewBox: VIEWBOX,
      rimY: 76,
      topY: 78,
      bottomY: 162,
      rimLeft: 38,
      rimRight: 162,
      midWidth: 82,
      innerPath: 'M 41 78 L 159 78 C 157 110 136 118 124 123 C 122 146 113 162 100 162 C 87 162 78 146 76 123 C 64 118 43 110 41 78 Z',
      backSvg: `
        <path d="M 38 76 C 40 112 64 120 75 125 C 77 150 87 165 100 165 C 113 165 123 150 125 125 C 136 120 160 112 162 76 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="165" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="4.2" />
        <ellipse cx="100" cy="236" rx="34" ry="6.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="76" rx="62" ry="5.8" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 38 76 C 40 112 64 120 75 125 C 77 150 87 165 100 165 C 113 165 123 150 125 125 C 136 120 160 112 162 76" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" />
        <path d="M 50 88 C 53 105 64 112 76 116" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="3" stroke-linecap="round" />
      `
    },

    hurricane: {
      id: 'hurricane',
      viewBox: VIEWBOX,
      rimY: 58,
      topY: 60,
      bottomY: 204,
      rimLeft: 56,
      rimRight: 144,
      midWidth: 78,
      innerPath: 'M 59 60 L 141 60 C 137 86 126 102 126 118 C 126 138 148 158 144 182 C 141 198 122 204 100 204 C 78 204 59 198 56 182 C 52 158 74 138 74 118 C 74 102 63 86 59 60 Z',
      backSvg: `
        <path d="M 56 58 C 60 86 72 102 72 118 C 72 138 50 158 54 184 C 57 201 78 208 100 208 C 122 208 143 201 146 184 C 150 158 128 138 128 118 C 128 102 140 86 144 58 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="208" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="5.5" />
        <ellipse cx="100" cy="236" rx="34" ry="6.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="58" rx="44" ry="5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 56 58 C 60 86 72 102 72 118 C 72 138 50 158 54 184 C 57 201 78 208 100 208 C 122 208 143 201 146 184 C 150 158 128 138 128 118 C 128 102 140 86 144 58" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" />
        <path d="M 66 72 C 69 92 78 106 78 120 C 78 138 62 158 64 180" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="3" stroke-linecap="round" />
      `
    },

    tiki: {
      id: 'tiki',
      viewBox: VIEWBOX,
      rimY: 66,
      topY: 68,
      bottomY: 228,
      rimLeft: 57,
      rimRight: 143,
      midWidth: 78,
      innerPath: 'M 60 68 L 140 68 C 143 116 143 178 138 228 Q 100 233 62 228 C 57 178 57 116 60 68 Z',
      backSvg: `
        <path d="M 57 66 C 54 118 54 182 60 236 Q 100 244 140 236 C 146 182 146 118 143 66 Z" fill="rgba(180,120,72,0.16)" />
        <ellipse cx="100" cy="66" rx="43" ry="5" fill="rgba(180,120,72,0.18)" stroke="rgba(245,188,132,0.45)" stroke-width="1.6" />
      `,
      frontSvg: `
        <path d="M 57 66 C 54 118 54 182 60 236 Q 100 244 140 236 C 146 182 146 118 143 66" fill="none" stroke="rgba(245,188,132,0.72)" stroke-width="2.6" />
        <!-- Rzeźbiony ornament Tiki półprzezroczysty, aby było widać poziom płynu -->
        <g stroke="rgba(253,224,180,0.34)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 65 96 L 78 90 L 92 98 L 108 98 L 122 90 L 135 96" />
          <path d="M 74 116 L 88 112 L 84 124 Z" />
          <path d="M 126 116 L 112 112 L 116 124 Z" />
          <path d="M 96 120 L 100 144 L 104 120" />
          <path d="M 74 162 Q 100 152 126 162 Q 100 176 74 162 Z" />
          <line x1="86" y1="158" x2="86" y2="167" />
          <line x1="100" y1="156" x2="100" y2="169" />
          <line x1="114" y1="158" x2="114" y2="167" />
          <path d="M 64 196 L 76 188 L 88 196 L 100 188 L 112 196 L 124 188 L 136 196" />
        </g>
        <path d="M 64 78 C 62 122 62 174 66 220" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-linecap="round" />
      `
    },

    copa: {
      id: 'copa',
      viewBox: VIEWBOX,
      rimY: 72,
      topY: 74,
      bottomY: 168,
      rimLeft: 58,
      rimRight: 142,
      midWidth: 96,
      innerPath: 'M 61 74 L 139 74 C 154 106 154 148 130 162 C 120 167 110 168 100 168 C 90 168 80 167 70 162 C 46 148 46 106 61 74 Z',
      backSvg: `
        <path d="M 58 72 C 42 106 42 150 68 165 C 78 170 89 172 100 172 C 111 172 122 170 132 165 C 158 150 158 106 142 72 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="172" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="4.2" />
        <ellipse cx="100" cy="236" rx="33" ry="6.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="72" rx="42" ry="5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 58 72 C 42 106 42 150 68 165 C 78 170 89 172 100 172 C 111 172 122 170 132 165 C 158 150 158 106 142 72" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" />
        <path d="M 60 88 C 52 114 54 142 72 156" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    flute: {
      id: 'flute',
      viewBox: VIEWBOX,
      rimY: 56,
      topY: 58,
      bottomY: 174,
      rimLeft: 76,
      rimRight: 124,
      midWidth: 42,
      innerPath: 'M 78 58 L 122 58 L 119 144 C 118 164 111 174 100 174 C 89 174 82 164 81 144 Z',
      backSvg: `
        <path d="M 76 56 L 79 146 C 80 166 88 178 100 178 C 112 178 120 166 121 146 L 124 56 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="178" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="3.8" />
        <ellipse cx="100" cy="236" rx="28" ry="5.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="56" rx="24" ry="3.8" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.3" />
      `,
      frontSvg: `
        <path d="M 76 56 L 79 146 C 80 166 88 178 100 178 C 112 178 120 166 121 146 L 124 56" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.1" />
        <path d="M 83 68 L 85 152" stroke="rgba(255,255,255,0.28)" stroke-width="2.5" stroke-linecap="round" />
      `
    },

    copper_mug: {
      id: 'copper_mug',
      viewBox: VIEWBOX,
      rimY: 94,
      topY: 96,
      bottomY: 226,
      rimLeft: 53,
      rimRight: 147,
      midWidth: 88,
      innerPath: 'M 56 96 L 144 96 C 151 136 151 190 140 226 Q 100 232 60 226 C 49 190 49 136 56 96 Z',
      backSvg: `
        <!-- Ucho miedziane -->
        <path d="M 146 116 C 174 116 176 196 144 198" fill="none" stroke="#d97746" stroke-width="9" stroke-linecap="round" />
        <path d="M 146 116 C 174 116 176 196 144 198" fill="none" stroke="#fdba74" stroke-width="2.6" stroke-linecap="round" opacity="0.65" />
        <!-- Półprzezroczysty korpus z miedzianym blaskiem, aby pokazać wypełnienie -->
        <path d="M 53 94 C 46 136 46 194 58 232 Q 100 240 142 232 C 154 194 154 136 147 94 Z" fill="rgba(217,119,70,0.18)" />
        <ellipse cx="100" cy="94" rx="47" ry="5.5" fill="rgba(217,119,70,0.2)" stroke="#f59e6c" stroke-width="1.8" />
      `,
      frontSvg: `
        <path d="M 53 94 C 46 136 46 194 58 232 Q 100 240 142 232 C 154 194 154 136 147 94" fill="none" stroke="#f59e6c" stroke-width="2.8" />
        <!-- Subtelna faktura młotkowanej miedzi -->
        <g fill="rgba(253,186,116,0.18)">
          <circle cx="72" cy="134" r="5" /><circle cx="126" cy="144" r="4.5" />
          <circle cx="84" cy="186" r="5.5" /><circle cx="118" cy="196" r="4.5" />
          <circle cx="68" cy="204" r="4" /><circle cx="132" cy="172" r="4" />
        </g>
        <path d="M 60 108 C 56 144 57 186 64 220" fill="none" stroke="rgba(255,237,213,0.34)" stroke-width="3.6" stroke-linecap="round" />
      `
    },

    irish_mug: {
      id: 'irish_mug',
      viewBox: VIEWBOX,
      rimY: 80,
      topY: 82,
      bottomY: 202,
      rimLeft: 58,
      rimRight: 142,
      midWidth: 74,
      innerPath: 'M 61 82 L 139 82 C 139 144 134 188 124 202 Q 100 207 76 202 C 66 188 61 144 61 82 Z',
      backSvg: `
        <path d="M 139 102 C 166 102 168 176 134 178" fill="none" stroke="rgba(226,232,240,0.58)" stroke-width="7.5" stroke-linecap="round" />
        <path d="M 139 102 C 166 102 168 176 134 178" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
        <path d="M 58 80 C 58 148 64 192 75 206 Q 100 212 125 206 C 136 192 142 148 142 80 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="208" x2="100" y2="233" stroke="rgba(226,232,240,0.6)" stroke-width="8" />
        <ellipse cx="100" cy="236" rx="34" ry="6.5" fill="rgba(226,232,240,0.16)" stroke="rgba(226,232,240,0.64)" stroke-width="2" />
        <ellipse cx="100" cy="80" rx="42" ry="5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 58 80 C 58 148 64 192 75 206 Q 100 212 125 206 C 136 192 142 148 142 80" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.3" />
        <path d="M 67 94 C 67 142 71 178 78 196" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    pitcher: {
      id: 'pitcher',
      viewBox: VIEWBOX,
      rimY: 64,
      topY: 66,
      bottomY: 228,
      rimLeft: 42,
      rimRight: 146,
      midWidth: 96,
      innerPath: 'M 45 66 L 143 66 L 149 224 Q 98 234 47 224 L 51 86 Q 48 74 45 66 Z',
      backSvg: `
        <!-- Duże ucho dzbanka po prawej -->
        <path d="M 145 86 C 178 86 180 198 149 202" fill="none" stroke="rgba(226,232,240,0.62)" stroke-width="8.5" stroke-linecap="round" />
        <path d="M 145 86 C 178 86 180 198 149 202" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="2.4" stroke-linecap="round" />
        <!-- Korpus z dzióbkiem po lewej -->
        <path d="M 34 66 Q 48 62 146 64 L 152 232 Q 98 244 44 232 L 49 84 Q 44 72 34 66 Z" fill="rgba(226,232,240,0.05)" />
        <ellipse cx="97" cy="64" rx="49" ry="5.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 47 224 Q 98 234 149 224 L 152 232 Q 98 244 44 232 Z" fill="rgba(226,232,240,0.16)" />
        <path d="M 34 66 Q 44 72 49 84 L 44 232 Q 98 244 152 232 L 146 64" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        <!-- Miarka orientacyjna ml na dzbanku -->
        <g stroke="rgba(255,255,255,0.22)" stroke-width="1.3" stroke-linecap="round">
          <line x1="136" y1="106" x2="144" y2="106" />
          <line x1="138" y1="146" x2="145" y2="146" />
          <line x1="138" y1="186" x2="146" y2="186" />
        </g>
        <path d="M 57 88 L 54 218" stroke="rgba(255,255,255,0.26)" stroke-width="4" stroke-linecap="round" />
      `
    }
  });

  function getGlassShape(svgType) {
    const key = String(svgType || 'rocks').toLowerCase();
    return GLASS_SHAPES[key] || GLASS_SHAPES.rocks;
  }

  // --- GENERATOR LODU (5 TRYBÓW) ---
  function renderIce(iceType, shape, surfaceY, fillRatio) {
    if (!iceType || iceType === 'none') return '';
    const s = shape || GLASS_SHAPES.rocks;
    const h = Math.max(20, s.bottomY - s.topY);
    const w = s.midWidth || 72;
    const cx = (s.rimLeft + s.rimRight) / 2;
    const topAnchor = fillRatio > 0.05 ? Math.max(s.topY + 4, surfaceY) : (s.bottomY - h * 0.35);

    if (iceType === 'big_cube') {
      const sz = Math.max(24, Math.min(48, w * 0.56, h * 0.44));
      const y = Math.min(s.bottomY - sz - 4, topAnchor + 6);
      const x = cx - sz / 2;
      return `
        <g opacity="0.82">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}" rx="7"
            fill="rgba(224,242,254,0.28)" stroke="rgba(255,255,255,0.68)" stroke-width="1.6" />
          <path d="M ${(x + 6).toFixed(1)} ${(y + 7).toFixed(1)} L ${(x + sz - 8).toFixed(1)} ${(y + 7).toFixed(1)} M ${(x + 6).toFixed(1)} ${(y + 12).toFixed(1)} L ${(x + 6).toFixed(1)} ${(y + sz - 9).toFixed(1)}"
            stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" />
        </g>
      `;
    }

    if (iceType === 'cubes') {
      const sz = Math.max(15, Math.min(25, w * 0.31));
      const count = h > 110 ? 5 : 3;
      const offsets = [
        { dx: -0.26, dy: 0.04, rot: -14 },
        { dx:  0.22, dy: 0.07, rot: 16 },
        { dx: -0.02, dy: 0.25, rot: 8 },
        { dx: -0.24, dy: 0.46, rot: 18 },
        { dx:  0.20, dy: 0.52, rot: -12 }
      ];
      const availH = Math.max(sz + 6, s.bottomY - topAnchor - 6);
      const parts = [];
      for (let i = 0; i < count; i++) {
        const o = offsets[i];
        const px = cx + o.dx * w - sz / 2;
        const py = Math.min(s.bottomY - sz - 3, topAnchor + o.dy * availH);
        parts.push(`
          <g transform="translate(${(px + sz / 2).toFixed(1)} ${(py + sz / 2).toFixed(1)}) rotate(${o.rot})">
            <rect x="${(-sz / 2).toFixed(1)}" y="${(-sz / 2).toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}" rx="4.5"
              fill="rgba(224,242,254,0.26)" stroke="rgba(255,255,255,0.62)" stroke-width="1.35" />
            <line x1="${(-sz / 2 + 4).toFixed(1)}" y1="${(-sz / 2 + 4).toFixed(1)}" x2="${(sz / 2 - 6).toFixed(1)}" y2="${(-sz / 2 + 4).toFixed(1)}"
              stroke="rgba(255,255,255,0.55)" stroke-width="1.5" stroke-linecap="round" />
          </g>
        `);
      }
      return `<g>${parts.join('')}</g>`;
    }

    if (iceType === 'crushed') {
      const topY = Math.max(s.topY + 2, topAnchor - 3);
      const spanH = Math.max(18, s.bottomY - topY);
      const rows = Math.max(3, Math.min(8, Math.round(spanH / 16)));
      const cols = Math.max(3, Math.min(6, Math.round(w / 16)));
      const shards = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (((r * 13 + c * 7) % 7) - 3) * 1.4;
          const jitterY = (((r * 5 + c * 11) % 7) - 3) * 1.2;
          const px = cx - w * 0.45 + (c + 0.5) * (w * 0.9 / cols) + jitterX;
          const py = topY + (r + 0.45) * (spanH / rows) + jitterY;
          const rad = 4.2 + ((r + c) % 3) * 1.4;
          const rot = ((r * 29 + c * 47) % 180) - 90;
          shards.push(`
            <polygon points="${(-rad).toFixed(1)},0 0,${(-rad * 0.85).toFixed(1)} ${rad.toFixed(1)},${(rad * 0.2).toFixed(1)} ${(-rad * 0.2).toFixed(1)},${rad.toFixed(1)}"
              transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${rot})"
              fill="rgba(224,242,254,0.3)" stroke="rgba(255,255,255,0.52)" stroke-width="0.9" />
          `);
        }
      }
      return `<g>${shards.join('')}</g>`;
    }

    if (iceType === 'frozen') {
      const topY = Math.max(s.topY + 2, topAnchor);
      const spanH = Math.max(18, s.bottomY - topY);
      const dots = [];
      for (let i = 0; i < 24; i++) {
        const dx = (((i * 37) % 100) / 100 - 0.5) * w * 0.88;
        const dy = (((i * 53) % 100) / 100) * spanH;
        const r = 1.1 + (i % 3) * 0.6;
        dots.push(`<circle cx="${(cx + dx).toFixed(1)}" cy="${(topY + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(255,255,255,0.34)" />`);
      }
      const domeY = Math.max(s.topY - 2, topY);
      return `
        <g>
          <ellipse cx="${cx.toFixed(1)}" cy="${domeY.toFixed(1)}" rx="${(w * 0.56).toFixed(1)}" ry="7.5" fill="rgba(255,255,255,0.22)" />
          ${dots.join('')}
        </g>
      `;
    }

    return '';
  }

  // --- POMOCNIKI RYSOWANIA DODATKÓW (32+ ELEMENTÓW SVG) ---
  function drawCitrusWheel(cx, cy, r, rindCol, pulpCol) {
    const segs = [];
    for (let i = 0; i < 8; i++) {
      const a1 = (i * Math.PI) / 4 + 0.14;
      const a2 = ((i + 1) * Math.PI) / 4 - 0.14;
      const x1 = cx + (r - 3.5) * Math.cos(a1);
      const y1 = cy + (r - 3.5) * Math.sin(a1);
      const x2 = cx + (r - 3.5) * Math.cos(a2);
      const y2 = cy + (r - 3.5) * Math.sin(a2);
      segs.push(`<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${(r - 3.5).toFixed(1)} ${(r - 3.5).toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${pulpCol}" opacity="0.88" />`);
    }
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${rindCol}" />
        <circle cx="${cx}" cy="${cy}" r="${(r - 2.3).toFixed(1)}" fill="#fefce8" />
        ${segs.join('')}
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="#fefce8" />
      </g>
    `;
  }

  function drawRimCrust(s, c1, c2) {
    const y = s.rimY;
    const x1 = s.rimLeft;
    const x2 = s.rimRight;
    const dots = [];
    const span = x2 - x1;
    const n = Math.max(10, Math.round(span / 5.5));
    for (let i = 0; i <= n; i++) {
      const px = x1 + (span * i) / n;
      const dy = (i % 3) * 1.4 - 0.5;
      const r = 1.4 + (i % 2) * 0.9;
      dots.push(`<circle cx="${px.toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="${i % 2 === 0 ? c1 : c2}" />`);
    }
    return `
      <g>
        <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c1}" stroke-width="4.2" stroke-linecap="round" opacity="0.88" />
        ${dots.join('')}
      </g>
    `;
  }

  function drawLeaf(x, y, rot, scale, c1, c2) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${scale})">
        <path d="M 0 0 C -9 -6 -10 -18 0 -26 C 10 -18 9 -6 0 0 Z" fill="${c1}" stroke="${c2}" stroke-width="1.2" />
        <line x1="0" y1="-2" x2="0" y2="-22" stroke="${c2}" stroke-width="1.1" stroke-linecap="round" />
      </g>
    `;
  }

  // Renderuje wszystkie dodatki przypisane do drinka w 4 warstwach głębi
  function renderGarnishes(garnishDefs, shape, surfaceY, fillRatio) {
    const out = { inside: '', surface: '', rim: '', top: '' };
    if (!Array.isArray(garnishDefs) || !garnishDefs.length) return out;

    const s = shape || GLASS_SHAPES.rocks;
    const cx = (s.rimLeft + s.rimRight) / 2;
    const w = s.midWidth || 72;
    const surfY = fillRatio > 0.04 ? Math.max(s.topY + 3, surfaceY) : (s.bottomY - 22);
    const hasTopCitrus = new Set();

    garnishDefs.forEach((g) => {
      if (!g) return;
      const id = String(g.id || '').toLowerCase();
      const type = String(g.svgType || id).toLowerCase();
      const c1 = g.color || '#34d399';
      const c2 = g.color2 || '#ecfccb';

      // --- 1. RANTY (CRUSTA) ---
      if (id.endsWith('_rim') || type === 'rim') {
        out.rim += drawRimCrust(s, c1, c2);
        return;
      }

      // --- 2. PIANKI I ŚMIETANA NA POWIERZCHNI ---
      if (id === 'foam_white' || id === 'foam_coffee' || type === 'foam') {
        const fh = Math.max(8, Math.min(15, (s.bottomY - s.topY) * 0.12));
        out.surface += `
          <g>
            <rect x="${s.rimLeft - 8}" y="${(surfY - fh * 0.55).toFixed(1)}" width="${(s.rimRight - s.rimLeft + 16).toFixed(1)}" height="${fh.toFixed(1)}" fill="${c1}" opacity="0.95" />
            <ellipse cx="${cx}" cy="${(surfY - fh * 0.55).toFixed(1)}" rx="${(w * 0.65).toFixed(1)}" ry="4.5" fill="${c2}" opacity="0.95" />
          </g>
        `;
        return;
      }

      if (id === 'whipped_cream' || type === 'cream') {
        const y0 = Math.min(s.rimY + 4, surfY + 2);
        const rx = Math.min(34, (s.rimRight - s.rimLeft) * 0.44);
        out.top += `
          <g>
            <path d="M ${(cx - rx).toFixed(1)} ${y0.toFixed(1)} C ${(cx - rx).toFixed(1)} ${(y0 - 16).toFixed(1)} ${(cx - rx * 0.55).toFixed(1)} ${(y0 - 24).toFixed(1)} ${cx.toFixed(1)} ${(y0 - 26).toFixed(1)} C ${(cx + rx * 0.55).toFixed(1)} ${(y0 - 24).toFixed(1)} ${(cx + rx).toFixed(1)} ${(y0 - 16).toFixed(1)} ${(cx + rx).toFixed(1)} ${y0.toFixed(1)} Z"
              fill="${c1}" stroke="${c2}" stroke-width="1.3" />
            <path d="M ${(cx - rx * 0.6).toFixed(1)} ${(y0 - 10).toFixed(1)} Q ${cx.toFixed(1)} ${(y0 - 18).toFixed(1)} ${(cx + rx * 0.55).toFixed(1)} ${(y0 - 10).toFixed(1)}" fill="none" stroke="${c2}" stroke-width="1.5" stroke-linecap="round" />
            <path d="M ${(cx - 5).toFixed(1)} ${(y0 - 25).toFixed(1)} Q ${(cx + 2).toFixed(1)} ${(y0 - 35).toFixed(1)} ${(cx + 8).toFixed(1)} ${(y0 - 30).toFixed(1)}" fill="none" stroke="${c1}" stroke-width="3.5" stroke-linecap="round" />
          </g>
        `;
        return;
      }

      if (id === 'choc_swirl' || type === 'swirl') {
        const yMid = (s.topY + s.bottomY) / 2;
        out.inside += `
          <path d="M ${(s.rimLeft + 6).toFixed(1)} ${(s.topY + 14).toFixed(1)} Q ${(cx + 18).toFixed(1)} ${(yMid - 14).toFixed(1)} ${(s.rimLeft + 10).toFixed(1)} ${(yMid + 12).toFixed(1)} T ${(s.rimRight - 10).toFixed(1)} ${(s.bottomY - 12).toFixed(1)}"
            fill="none" stroke="${c1}" stroke-width="4.5" stroke-linecap="round" opacity="0.62" />
        `;
        return;
      }

      // --- 3. CYTRUSY ---
      if (id === 'lime_wheel' || id === 'lemon_wheel' || type === 'wheel') {
        const x = s.rimRight - 4;
        const y = s.rimY - 2;
        hasTopCitrus.add('right');
        out.top += drawCitrusWheel(x, y, 16, c1, c2);
        return;
      }

      if (id === 'lime_wedge' || id === 'orange_slice' || id === 'grapefruit_slice' || type === 'wedge' || type === 'slice') {
        const yPos = Math.min(s.bottomY - 18, surfY + 22);
        const xPos = cx - w * 0.16;
        out.inside += `
          <g transform="translate(${xPos.toFixed(1)} ${yPos.toFixed(1)}) rotate(-26)">
            <path d="M -18 0 A 18 18 0 0 1 18 0 Z" fill="${c1}" />
            <path d="M -15 0 A 15 15 0 0 1 15 0 Z" fill="#fefce8" />
            <path d="M -13 0 A 13 13 0 0 1 13 0 Z" fill="${c2}" />
            <line x1="0" y1="0" x2="-9" y2="-9" stroke="#fefce8" stroke-width="1.2" />
            <line x1="0" y1="0" x2="0" y2="-13" stroke="#fefce8" stroke-width="1.2" />
            <line x1="0" y1="0" x2="9" y2="-9" stroke="#fefce8" stroke-width="1.2" />
          </g>
        `;
        return;
      }

      if (id === 'lemon_twist' || id === 'orange_twist' || type === 'twist') {
        const x = s.rimLeft + 8;
        const y = s.rimY - 10;
        out.top += `
          <path d="M ${x} ${y + 16} C ${x - 10} ${y + 6} ${x + 12} ${y + 4} ${x + 2} ${y - 6} C ${x - 8} ${y - 14} ${x + 10} ${y - 18} ${x + 14} ${y - 24}"
            fill="none" stroke="${c1}" stroke-width="4.2" stroke-linecap="round" />
          <path d="M ${x} ${y + 16} C ${x - 10} ${y + 6} ${x + 12} ${y + 4} ${x + 2} ${y - 6}"
            fill="none" stroke="${c2}" stroke-width="1.3" stroke-linecap="round" />
        `;
        return;
      }

      // --- 4. OWOCE I WARZYWA ---
      if (id === 'cherry') {
        const x = cx + 10;
        const y = s.rimY - 6;
        out.top += `
          <g>
            <line x1="${x - 14}" y1="${y + 20}" x2="${x + 16}" y2="${y - 22}" stroke="#cbd5e1" stroke-width="1.7" stroke-linecap="round" />
            <circle cx="${x}" cy="${y}" r="8.5" fill="${c1}" />
            <circle cx="${x - 2.6}" cy="${y - 2.6}" r="2.2" fill="rgba(255,255,255,0.55)" />
            <path d="M ${x + 1} ${y - 8} Q ${x + 6} ${y - 19} ${x + 14} ${y - 16}" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round" />
          </g>
        `;
        return;
      }

      if (id === 'olives' || type === 'skewer') {
        const x = cx - 4;
        const y = s.rimY + 4;
        out.top += `
          <g>
            <line x1="${x - 18}" y1="${y + 22}" x2="${x + 26}" y2="${y - 24}" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round" />
            <ellipse cx="${x - 3}" cy="${y + 6}" rx="7.5" ry="6" transform="rotate(-42 ${x - 3} ${y + 6})" fill="${c1}" stroke="#3f6212" stroke-width="1" />
            <circle cx="${x - 1}" cy="${y + 4}" r="2" fill="${c2}" />
            <ellipse cx="${x + 10}" cy="${y - 7}" rx="7.5" ry="6" transform="rotate(-42 ${x + 10} ${y - 7})" fill="${c1}" stroke="#3f6212" stroke-width="1" />
            <circle cx="${x + 12}" cy="${y - 9}" r="2" fill="${c2}" />
          </g>
        `;
        return;
      }

      if (id === 'pineapple_wedge') {
        const x = s.rimRight - 2;
        const y = s.rimY - 6;
        out.top += `
          <g transform="translate(${x} ${y}) rotate(18)">
            <polygon points="-16,10 14,10 2,-18" fill="${c1}" stroke="${c2}" stroke-width="1.4" stroke-linejoin="round" />
            <path d="M -16 10 L 14 10" stroke="#92400e" stroke-width="3.2" stroke-linecap="round" />
          </g>
        `;
        return;
      }

      if (id === 'strawberry') {
        const x = hasTopCitrus.has('right') ? s.rimLeft + 4 : s.rimRight - 4;
        const y = s.rimY - 4;
        out.top += `
          <g transform="translate(${x} ${y}) rotate(-12)">
            <path d="M 0 12 C -11 6 -12 -8 0 -11 C 12 -8 11 6 0 12 Z" fill="${c1}" />
            <path d="M -6 -10 L 0 -6 L 6 -10 L 2 -14 L -2 -14 Z" fill="${c2}" />
            <g fill="#fef08a" opacity="0.85">
              <circle cx="-4" cy="-2" r="0.9" /><circle cx="3" cy="-3" r="0.9" />
              <circle cx="0" cy="3" r="0.9" /><circle cx="-3" cy="6" r="0.8" /><circle cx="4" cy="5" r="0.8" />
            </g>
          </g>
        `;
        return;
      }

      if (id === 'watermelon') {
        const x = s.rimRight - 4;
        const y = s.rimY - 8;
        out.top += `
          <g transform="translate(${x} ${y}) rotate(22)">
            <polygon points="-16,8 16,8 0,-18" fill="${c1}" />
            <line x1="-16" y1="8" x2="16" y2="8" stroke="${c2}" stroke-width="4" stroke-linecap="round" />
            <circle cx="-3" cy="1" r="1.2" fill="#111827" />
            <circle cx="4" cy="2" r="1.2" fill="#111827" />
            <circle cx="0" cy="-6" r="1.2" fill="#111827" />
          </g>
        `;
        return;
      }

      if (id === 'cucumber') {
        const y1 = Math.min(s.bottomY - 22, surfY + 18);
        const y2 = Math.min(s.bottomY - 12, y1 + 24);
        out.inside += `
          <g opacity="0.9">
            <ellipse cx="${(cx - w * 0.25).toFixed(1)}" cy="${y1.toFixed(1)}" rx="11" ry="15" transform="rotate(-14 ${(cx - w * 0.25).toFixed(1)} ${y1.toFixed(1)})" fill="${c2}" stroke="${c1}" stroke-width="2.6" />
            <ellipse cx="${(cx + w * 0.22).toFixed(1)}" cy="${y2.toFixed(1)}" rx="10" ry="14" transform="rotate(18 ${(cx + w * 0.22).toFixed(1)} ${y2.toFixed(1)})" fill="${c2}" stroke="${c1}" stroke-width="2.6" />
          </g>
        `;
        return;
      }

      if (id === 'berries' || type === 'berries') {
        const y0 = Math.min(s.bottomY - 14, surfY + 14);
        out.inside += `
          <g>
            <circle cx="${(cx - 12).toFixed(1)}" cy="${y0.toFixed(1)}" r="5.5" fill="${c1}" />
            <circle cx="${(cx + 8).toFixed(1)}" cy="${(y0 + 8).toFixed(1)}" r="5" fill="${c2}" />
            <circle cx="${(cx - 2).toFixed(1)}" cy="${(y0 + 16).toFixed(1)}" r="5.5" fill="${c1}" />
            <circle cx="${(cx + 14).toFixed(1)}" cy="${(y0 - 2).toFixed(1)}" r="4.5" fill="${c2}" />
          </g>
        `;
        return;
      }

      if (id === 'apple_slice') {
        const x = s.rimRight - 6;
        const y = s.rimY - 6;
        out.top += `
          <g transform="translate(${x} ${y})">
            <path d="M -4 8 C -10 -6 4 -18 16 -12 C 18 -2 8 10 -4 8 Z" fill="${c2}" stroke="${c1}" stroke-width="2.2" />
            <path d="M -8 10 C -14 -4 -2 -16 10 -12 C 12 -2 2 10 -8 10 Z" fill="${c2}" stroke="${c1}" stroke-width="2.2" opacity="0.92" />
          </g>
        `;
        return;
      }

      if (id === 'celery') {
        const x = cx + w * 0.26;
        out.inside += `<line x1="${(x - 10).toFixed(1)}" y1="${(s.bottomY - 8).toFixed(1)}" x2="${x.toFixed(1)}" y2="${s.rimY}" stroke="${c1}" stroke-width="6" stroke-linecap="round" />`;
        out.top += `
          <g>
            <line x1="${x.toFixed(1)}" y1="${s.rimY + 2}" x2="${(x + 9).toFixed(1)}" y2="${(s.rimY - 36).toFixed(1)}" stroke="${c1}" stroke-width="5.5" stroke-linecap="round" />
            ${drawLeaf(x + 9, s.rimY - 34, -22, 0.55, c2, c1)}
            ${drawLeaf(x + 11, s.rimY - 32, 26, 0.52, c2, c1)}
          </g>
        `;
        return;
      }

      // --- 5. ZIOŁA I PRZYPRAWY ---
      if (id === 'mint' || id === 'rosemary' || type === 'sprig') {
        const x = cx - 10;
        const y = s.rimY + 2;
        if (id === 'rosemary') {
          out.top += `
            <g stroke="${c1}" stroke-width="2" stroke-linecap="round">
              <line x1="${x}" y1="${y + 8}" x2="${x - 14}" y2="${y - 34}" />
              <line x1="${x - 4}" y1="${y - 4}" x2="${x - 14}" y2="${y - 8}" />
              <line x1="${x - 5}" y1="${y - 8}" x2="${x + 5}" y2="${y - 12}" />
              <line x1="${x - 8}" y1="${y - 16}" x2="${x - 19}" y2="${y - 20}" />
              <line x1="${x - 9}" y1="${y - 19}" x2="${x + 1}" y2="${y - 24}" />
              <line x1="${x - 12}" y1="${y - 27}" x2="${x - 21}" y2="${y - 31}" />
            </g>
          `;
        } else {
          out.top += `
            <g>
              ${drawLeaf(x, y, -32, 0.78, c1, c2)}
              ${drawLeaf(x + 2, y - 2, 18, 0.72, c1, c2)}
              ${drawLeaf(x - 1, y - 6, -6, 0.68, c1, c2)}
            </g>
          `;
        }
        return;
      }

      if (id === 'mint_leaves' || id === 'basil' || type === 'leaves') {
        const y1 = Math.min(s.bottomY - 18, surfY + 18);
        const y2 = Math.min(s.bottomY - 12, y1 + 26);
        out.inside += `
          <g opacity="0.92">
            ${drawLeaf(cx - w * 0.2, y1, -38, 0.62, c1, c2)}
            ${drawLeaf(cx + w * 0.22, y1 + 10, 42, 0.58, c1, c2)}
            ${drawLeaf(cx - w * 0.05, y2, 14, 0.54, c1, c2)}
          </g>
        `;
        return;
      }

      if (id === 'cinnamon') {
        const x = cx + w * 0.22;
        out.inside += `<line x1="${(x - 12).toFixed(1)}" y1="${(s.bottomY - 10).toFixed(1)}" x2="${x.toFixed(1)}" y2="${s.rimY}" stroke="${c1}" stroke-width="6.5" stroke-linecap="round" />`;
        out.top += `
          <line x1="${x.toFixed(1)}" y1="${s.rimY + 2}" x2="${(x + 8).toFixed(1)}" y2="${(s.rimY - 26).toFixed(1)}" stroke="${c1}" stroke-width="6.5" stroke-linecap="round" />
          <line x1="${(x + 1).toFixed(1)}" y1="${s.rimY}" x2="${(x + 8).toFixed(1)}" y2="${(s.rimY - 24).toFixed(1)}" stroke="${c2}" stroke-width="1.6" stroke-linecap="round" />
        `;
        return;
      }

      if (id === 'star_anise' || type === 'spice') {
        const sy = surfY + 2;
        const pts = [];
        for (let i = 0; i < 16; i++) {
          const rad = i % 2 === 0 ? 10 : 4;
          const a = (i * Math.PI) / 8;
          pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(sy + rad * 0.65 * Math.sin(a)).toFixed(1)}`);
        }
        out.surface += `<polygon points="${pts.join(' ')}" fill="${c1}" stroke="${c2}" stroke-width="0.9" />`;
        return;
      }

      if (id === 'coffee_beans') {
        const sy = surfY - 1;
        out.surface += `
          <g fill="${c1}" stroke="${c2}" stroke-width="0.8">
            <ellipse cx="${cx - 9}" cy="${sy}" rx="4.2" ry="2.6" transform="rotate(-18 ${cx - 9} ${sy})" />
            <ellipse cx="${cx}" cy="${sy - 2}" rx="4.2" ry="2.6" transform="rotate(14 ${cx} ${sy - 2})" />
            <ellipse cx="${cx + 9}" cy="${sy}" rx="4.2" ry="2.6" transform="rotate(-10 ${cx + 9} ${sy})" />
          </g>
        `;
        return;
      }

      if (id === 'nutmeg') {
        const sy = surfY;
        const grains = [];
        for (let i = 0; i < 14; i++) {
          const dx = (((i * 29) % 100) / 100 - 0.5) * w * 0.65;
          const dy = (((i * 17) % 100) / 100 - 0.5) * 6;
          grains.push(`<circle cx="${(cx + dx).toFixed(1)}" cy="${(sy + dy).toFixed(1)}" r="1.2" fill="${c1}" />`);
        }
        out.surface += `<g>${grains.join('')}</g>`;
        return;
      }

      // --- 6. AKCESORIA ---
      if (id === 'straw' || type === 'straw') {
        const xBot = cx - w * 0.22;
        const xTop = cx + w * 0.14;
        out.inside += `<line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 6).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}" stroke="${c1}" stroke-width="4.6" stroke-linecap="round" opacity="0.86" />`;
        out.top += `
          <g>
            <polyline points="${xTop.toFixed(1)},${s.rimY + 2} ${(xTop + 9).toFixed(1)},${(s.rimY - 30).toFixed(1)} ${(xTop + 25).toFixed(1)},${(s.rimY - 36).toFixed(1)}"
              fill="none" stroke="${c1}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
            <polyline points="${(xTop + 1).toFixed(1)},${s.rimY} ${(xTop + 9).toFixed(1)},${(s.rimY - 28).toFixed(1)}"
              fill="none" stroke="${c2}" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
          </g>
        `;
        return;
      }

      if (id === 'umbrella' || type === 'umbrella') {
        const x = s.rimLeft + 14;
        const y = s.rimY - 28;
        out.top += `
          <g transform="translate(${x} ${y}) rotate(-24)">
            <line x1="0" y1="0" x2="0" y2="42" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round" />
            <path d="M -22 6 Q 0 -18 22 6 Z" fill="${c1}" />
            <path d="M -11 6 Q 0 -16 11 6 Z" fill="${c2}" opacity="0.85" />
            <line x1="0" y1="-8" x2="0" y2="6" stroke="rgba(255,255,255,0.45)" stroke-width="1.1" />
          </g>
        `;
      }
    });

    return out;
  }

  // --- MINIATURY DO KREATORA (WYBÓR SZKŁA I DODATKÓW) ---
  function renderGlassMini(glassDef) {
    const shape = getGlassShape(glassDef && (glassDef.svgType || glassDef.id));
    const acc = (glassDef && glassDef.accent) || '#38bdf8';
    return `
      <svg viewBox="${shape.viewBox}" aria-hidden="true">
        ${shape.backSvg}
        <path d="${shape.innerPath}" fill="${acc}" opacity="0.16" />
        ${shape.frontSvg}
      </svg>
    `;
  }

  function renderGarnishMini(garnishDef) {
    const g = garnishDef || { id: 'lime_wheel', svgType: 'wheel', color: '#84cc16', color2: '#ecfccb' };
    const id = String(g.id || '').toLowerCase();
    const type = String(g.svgType || id).toLowerCase();
    const c1 = g.color || '#34d399';
    const c2 = g.color2 || '#ecfccb';

    let inner = '';
    if (id.endsWith('_rim') || type === 'rim') {
      inner = `<line x1="8" y1="24" x2="40" y2="24" stroke="${c1}" stroke-width="5" stroke-linecap="round" /><circle cx="14" cy="21" r="2.2" fill="${c2}" /><circle cx="24" cy="26" r="2.2" fill="${c2}" /><circle cx="34" cy="22" r="2.2" fill="${c2}" />`;
    } else if (type === 'wheel' || id.includes('wheel')) {
      inner = drawCitrusWheel(24, 24, 15, c1, c2);
    } else if (type === 'leaves' || id === 'mint' || id === 'basil' || id === 'mint_leaves') {
      inner = `${drawLeaf(24, 38, -22, 0.9, c1, c2)}${drawLeaf(26, 36, 20, 0.85, c1, c2)}`;
    } else if (id === 'straw' || type === 'straw') {
      inner = `<polyline points="14,40 24,14 38,10" fill="none" stroke="${c1}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />`;
    } else if (id === 'umbrella' || type === 'umbrella') {
      inner = `<line x1="24" y1="16" x2="24" y2="41" stroke="#e2e8f0" stroke-width="2" /><path d="M 8 22 Q 24 4 40 22 Z" fill="${c1}" /><path d="M 16 22 Q 24 6 32 22 Z" fill="${c2}" />`;
    } else if (id === 'cherry') {
      inner = `<circle cx="22" cy="30" r="9.5" fill="${c1}" /><circle cx="19" cy="27" r="2.4" fill="rgba(255,255,255,0.5)" /><path d="M 23 21 Q 27 10 36 12" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" />`;
    } else if (id === 'olives' || type === 'skewer') {
      inner = `<line x1="10" y1="38" x2="38" y2="10" stroke="#e2e8f0" stroke-width="2" /><ellipse cx="19" cy="29" rx="7" ry="5.5" transform="rotate(-45 19 29)" fill="${c1}" /><circle cx="21" cy="27" r="2" fill="${c2}" /><ellipse cx="29" cy="19" rx="7" ry="5.5" transform="rotate(-45 29 19)" fill="${c1}" /><circle cx="31" cy="17" r="2" fill="${c2}" />`;
    } else if (id === 'foam_white' || id === 'foam_coffee' || id === 'whipped_cream' || type === 'foam' || type === 'cream') {
      inner = `<path d="M 10 32 C 10 18 18 12 24 12 C 30 12 38 18 38 32 Z" fill="${c1}" stroke="${c2}" stroke-width="1.5" />`;
    } else {
      inner = `<circle cx="24" cy="24" r="13" fill="${c1}" stroke="${c2}" stroke-width="2.5" /><circle cx="20" cy="20" r="3" fill="rgba(255,255,255,0.45)" />`;
    }

    return `<svg viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
  }

  // --- IKONY INTERFEJSU I KATEGORII (ZERO EMOTEK) ---
  const ICONS = Object.freeze({
    alkohol:  '<path d="M10 2h4v4l3 4v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10l3-4V2z"/><line x1="7" y1="14" x2="17" y2="14"/>',
    likier:   '<path d="M9 3h6v3l4 5a6 6 0 0 1-14 0l4-5V3z"/><line x1="6.5" y1="14" x2="17.5" y2="14"/>',
    sok:      '<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 1.5-3.5 3.5-4"/><line x1="12" y1="9" x2="12" y2="17"/><line x1="8" y1="13" x2="16" y2="13"/>',
    gazowane: '<circle cx="9" cy="15" r="2.5"/><circle cx="15.5" cy="12" r="2"/><circle cx="11.5" cy="7.5" r="1.8"/><circle cx="16" cy="18" r="1.4"/>',
    syrop:    '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    dodatek:  '<path d="M12 21V9"/><path d="M12 13C7 13 5 9 5 5c4 0 7 2 7 8z"/><path d="M12 11c5 0 7-4 7-8-4 0-7 2-7 8z"/>',
    heart:    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.7-7.7 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    check:    '<polyline points="20 6 9 17 4 12"/>',
    cross:    '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    flame:    '<path d="M12 2c.5 4-2 6-2 9a4 4 0 0 0 8 0c0-4-3-6.5-6-9z"/>',
    globe:    '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
    glass:    '<path d="M8 22h8"/><path d="M12 15v7"/><path d="M5 3h14l-7 12L5 3z"/>'
  });

  function renderIcon(name, cls = '') {
    const path = ICONS[name] || ICONS.glass;
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  window.BarArt = Object.freeze({
    VIEWBOX,
    GLASS_SHAPES,
    getGlassShape,
    renderIce,
    renderGarnishes,
    renderGlassMini,
    renderGarnishMini,
    renderIcon
  });
})();
