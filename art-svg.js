/* ==========================================================================
   MECEPY BAR — Biblioteka Grafik Wektorowych SVG (27 Szkieł, 78 Dodatków, Ikony)
   Eksport globalny: window.BarArt
   ========================================================================== */
(function () {
  'use strict';

  const VIEWBOX = '0 0 200 260';

  // --- 27 KSZTAŁTÓW SZKŁA I NACZYŃ (VIEWBOX 200x260, ŚRODEK X=100) ---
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
        <path d="M 146 116 C 174 116 176 196 144 198" fill="none" stroke="#d97746" stroke-width="9" stroke-linecap="round" />
        <path d="M 146 116 C 174 116 176 196 144 198" fill="none" stroke="#fdba74" stroke-width="2.6" stroke-linecap="round" opacity="0.65" />
        <path d="M 53 94 C 46 136 46 194 58 232 Q 100 240 142 232 C 154 194 154 136 147 94 Z" fill="rgba(217,119,70,0.18)" />
        <ellipse cx="100" cy="94" rx="47" ry="5.5" fill="rgba(217,119,70,0.2)" stroke="#f59e6c" stroke-width="1.8" />
      `,
      frontSvg: `
        <path d="M 53 94 C 46 136 46 194 58 232 Q 100 240 142 232 C 154 194 154 136 147 94" fill="none" stroke="#f59e6c" stroke-width="2.8" />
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
        <path d="M 145 86 C 178 86 180 198 149 202" fill="none" stroke="rgba(226,232,240,0.62)" stroke-width="8.5" stroke-linecap="round" />
        <path d="M 145 86 C 178 86 180 198 149 202" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="2.4" stroke-linecap="round" />
        <path d="M 34 66 Q 48 62 146 64 L 152 232 Q 98 244 44 232 L 49 84 Q 44 72 34 66 Z" fill="rgba(226,232,240,0.05)" />
        <ellipse cx="97" cy="64" rx="49" ry="5.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 47 224 Q 98 234 149 224 L 152 232 Q 98 244 44 232 Z" fill="rgba(226,232,240,0.16)" />
        <path d="M 34 66 Q 44 72 49 84 L 44 232 Q 98 244 152 232 L 146 64" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        <g stroke="rgba(255,255,255,0.22)" stroke-width="1.3" stroke-linecap="round">
          <line x1="136" y1="106" x2="144" y2="106" />
          <line x1="138" y1="146" x2="145" y2="146" />
          <line x1="138" y1="186" x2="146" y2="186" />
        </g>
        <path d="M 57 88 L 54 218" stroke="rgba(255,255,255,0.26)" stroke-width="4" stroke-linecap="round" />
      `
    },

    // --- NOWE KSZTAŁTY BAROWE (CZĘŚĆ 3 i 4) ---
    glencairn: {
      id: 'glencairn',
      viewBox: VIEWBOX,
      rimY: 68,
      topY: 70,
      bottomY: 204,
      rimLeft: 70,
      rimRight: 130,
      midWidth: 80,
      innerPath: 'M 72 70 L 128 70 C 128 110 148 142 142 174 C 138 194 122 204 100 204 C 78 204 62 194 58 174 C 52 142 72 110 72 70 Z',
      backSvg: `
        <path d="M 70 68 C 70 110 49 142 56 176 C 60 198 78 208 100 208 C 122 208 140 198 144 176 C 151 142 130 110 130 68 Z" fill="rgba(226,232,240,0.05)" />
        <path d="M 80 206 L 74 236 Q 100 242 126 236 L 120 206 Z" fill="rgba(226,232,240,0.16)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="68" rx="30" ry="4.2" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 70 68 C 70 110 49 142 56 176 C 60 198 78 208 100 208 C 122 208 140 198 144 176 C 151 142 130 110 130 68" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.2" />
        <path d="M 74 84 C 73 116 58 146 66 176" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3" stroke-linecap="round" />
      `
    },

    tulip: {
      id: 'tulip',
      viewBox: VIEWBOX,
      rimY: 56,
      topY: 58,
      bottomY: 174,
      rimLeft: 74,
      rimRight: 126,
      midWidth: 52,
      innerPath: 'M 76 58 L 124 58 C 122 92 132 132 124 156 C 118 169 110 174 100 174 C 90 174 82 169 76 156 C 68 132 78 92 76 58 Z',
      backSvg: `
        <path d="M 74 56 C 76 92 65 134 74 158 C 80 172 89 178 100 178 C 111 178 120 172 126 158 C 135 134 124 92 126 56 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="178" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="3.8" />
        <ellipse cx="100" cy="236" rx="30" ry="5.6" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="56" rx="26" ry="4" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.3" />
      `,
      frontSvg: `
        <path d="M 74 56 C 76 92 65 134 74 158 C 80 172 89 178 100 178 C 111 178 120 172 126 158 C 135 134 124 92 126 56" fill="none" stroke="rgba(226,232,240,0.72)" stroke-width="2.2" />
        <path d="M 81 74 C 79 102 74 132 82 156" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2.6" stroke-linecap="round" />
      `
    },

    coconut_shell: {
      id: 'coconut_shell',
      viewBox: VIEWBOX,
      rimY: 102,
      topY: 104,
      bottomY: 224,
      rimLeft: 46,
      rimRight: 154,
      midWidth: 96,
      innerPath: 'M 48 104 L 152 104 C 158 168 138 224 100 224 C 62 224 42 168 48 104 Z',
      backSvg: `
        <path d="M 42 106 Q 60 96 76 105 Q 100 94 124 105 Q 140 96 158 106 C 166 174 142 234 100 234 C 58 234 34 174 42 106 Z" fill="rgba(120,53,15,0.34)" />
        <path d="M 46 105 Q 62 98 76 106 Q 100 97 124 106 Q 138 98 154 105" fill="none" stroke="#fefce8" stroke-width="4.2" stroke-linecap="round" opacity="0.88" />
      `,
      frontSvg: `
        <path d="M 42 106 C 34 174 58 234 100 234 C 142 234 166 174 158 106" fill="none" stroke="#92400e" stroke-width="3.2" stroke-linecap="round" />
        <g stroke="rgba(180,83,9,0.5)" stroke-width="1.4" stroke-linecap="round">
          <path d="M 44 134 L 38 138" /><path d="M 42 164 L 36 169" /><path d="M 52 198 L 46 204" />
          <path d="M 156 134 L 162 138" /><path d="M 158 164 L 164 169" /><path d="M 148 198 L 154 204" />
          <path d="M 64 142 Q 70 156 66 170" /><path d="M 128 148 Q 134 166 126 184" /><path d="M 96 186 Q 102 204 98 218" />
        </g>
        <path d="M 46 108 Q 62 114 76 108 Q 100 116 124 108 Q 138 114 154 108" fill="none" stroke="#fefce8" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
      `
    },

    mason_jar: {
      id: 'mason_jar',
      viewBox: VIEWBOX,
      rimY: 64,
      topY: 66,
      bottomY: 226,
      rimLeft: 64,
      rimRight: 136,
      midWidth: 92,
      innerPath: 'M 66 66 L 134 66 L 134 86 C 146 92 150 102 150 116 L 150 212 C 150 223 142 226 130 226 L 70 226 C 58 226 50 223 50 212 L 50 116 C 50 102 54 92 66 86 Z',
      backSvg: `
        <path d="M 150 118 C 178 118 178 196 150 198" fill="none" stroke="rgba(226,232,240,0.6)" stroke-width="8" stroke-linecap="round" />
        <path d="M 150 118 C 178 118 178 196 150 198" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.2" stroke-linecap="round" />
        <path d="M 64 64 L 136 64 L 136 86 C 149 92 153 102 153 116 L 153 216 C 153 228 144 234 130 234 L 70 234 C 56 234 47 228 47 216 L 47 116 C 47 102 51 92 64 86 Z" fill="rgba(226,232,240,0.05)" />
        <ellipse cx="100" cy="64" rx="36" ry="4.5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 64 64 L 64 86 C 51 92 47 102 47 116 L 47 216 C 47 228 56 234 70 234 L 130 234 C 144 234 153 228 153 216 L 153 116 C 153 102 149 92 136 86 L 136 64" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.4" />
        <g stroke="rgba(226,232,240,0.52)" stroke-width="1.8" stroke-linecap="round">
          <line x1="62" y1="71" x2="138" y2="69" />
          <line x1="62" y1="78" x2="138" y2="76" />
          <line x1="63" y1="84" x2="137" y2="83" />
        </g>
        <path d="M 57 116 L 57 214" stroke="rgba(255,255,255,0.26)" stroke-width="3.6" stroke-linecap="round" />
      `
    },

    beer_stein: {
      id: 'beer_stein',
      viewBox: VIEWBOX,
      rimY: 64,
      topY: 66,
      bottomY: 220,
      rimLeft: 52,
      rimRight: 144,
      midWidth: 84,
      innerPath: 'M 55 66 L 141 66 L 138 220 Q 98 225 58 220 Z',
      backSvg: `
        <path d="M 143 90 C 178 90 178 198 140 200" fill="none" stroke="rgba(226,232,240,0.66)" stroke-width="10" stroke-linecap="round" />
        <path d="M 143 90 C 178 90 178 198 140 200" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="3" stroke-linecap="round" />
        <path d="M 52 64 L 56 234 Q 98 242 140 234 L 144 64 Z" fill="rgba(226,232,240,0.06)" />
        <ellipse cx="98" cy="64" rx="46" ry="5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 58 220 Q 98 226 138 220 L 140 234 Q 98 242 56 234 Z" fill="rgba(226,232,240,0.2)" />
        <path d="M 52 64 L 56 234 Q 98 242 140 234 L 144 64" fill="none" stroke="rgba(226,232,240,0.78)" stroke-width="2.8" stroke-linejoin="round" />
        <g stroke="rgba(255,255,255,0.22)" stroke-width="1.6" fill="none">
          <rect x="64" y="128" width="16" height="84" rx="8" />
          <rect x="90" y="128" width="16" height="86" rx="8" />
          <rect x="116" y="128" width="16" height="84" rx="8" />
        </g>
        <path d="M 60 76 L 62 118" stroke="rgba(255,255,255,0.3)" stroke-width="3.4" stroke-linecap="round" />
      `
    },

    tiki_bowl: {
      id: 'tiki_bowl',
      viewBox: VIEWBOX,
      rimY: 102,
      topY: 104,
      bottomY: 196,
      rimLeft: 34,
      rimRight: 166,
      midWidth: 118,
      innerPath: 'M 37 104 L 163 104 C 165 152 142 196 100 196 C 58 196 35 152 37 104 Z',
      backSvg: `
        <path d="M 34 102 C 32 156 56 202 100 202 C 144 202 168 156 166 102 Z" fill="rgba(180,120,72,0.2)" />
        <path d="M 76 200 L 66 232 Q 100 240 134 232 L 124 200 Z" fill="rgba(180,120,72,0.28)" stroke="rgba(245,188,132,0.68)" stroke-width="2.2" />
        <ellipse cx="100" cy="102" rx="66" ry="6.5" fill="rgba(180,120,72,0.16)" stroke="rgba(245,188,132,0.48)" stroke-width="1.6" />
      `,
      frontSvg: `
        <path d="M 34 102 C 32 156 56 202 100 202 C 144 202 168 156 166 102" fill="none" stroke="rgba(245,188,132,0.78)" stroke-width="2.8" />
        <path d="M 44 134 L 58 124 L 72 134 L 86 124 L 100 134 L 114 124 L 128 134 L 142 124 L 156 134" fill="none" stroke="rgba(253,224,180,0.42)" stroke-width="2" stroke-linejoin="round" />
        <path d="M 52 166 Q 100 182 148 166" fill="none" stroke="rgba(253,224,180,0.34)" stroke-width="1.8" stroke-linecap="round" />
      `
    },

    // --- NOWE KSZTAŁTY BEKOWE (CZĘŚĆ 4) ---
    musztardowka: {
      id: 'musztardowka',
      viewBox: VIEWBOX,
      rimY: 106,
      topY: 108,
      bottomY: 222,
      rimLeft: 56,
      rimRight: 144,
      midWidth: 78,
      innerPath: 'M 59 108 L 141 108 L 135 222 Q 100 227 65 222 Z',
      backSvg: `
        <path d="M 56 106 L 64 236 Q 100 242 136 236 L 144 106 Z" fill="rgba(226,232,240,0.06)" />
        <ellipse cx="100" cy="106" rx="44" ry="5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 65 222 Q 100 227 135 222 L 136 236 Q 100 242 64 236 Z" fill="rgba(226,232,240,0.18)" />
        <path d="M 56 106 L 64 236 Q 100 242 136 236 L 144 106" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.4" />
        <!-- Rant pod plastikowe wieczko po musztardzie -->
        <path d="M 55 113 Q 100 118 145 113" fill="none" stroke="rgba(226,232,240,0.68)" stroke-width="2.6" stroke-linecap="round" />
        <!-- Charakterystyczne pionowe żłobkowania PRL -->
        <g stroke="rgba(255,255,255,0.2)" stroke-width="1.4" stroke-linecap="round">
          <line x1="68" y1="150" x2="72" y2="218" />
          <line x1="82" y1="152" x2="84" y2="220" />
          <line x1="100" y1="153" x2="100" y2="221" />
          <line x1="118" y1="152" x2="116" y2="220" />
          <line x1="132" y1="150" x2="128" y2="218" />
        </g>
      `
    },

    plastik_kubek: {
      id: 'plastik_kubek',
      viewBox: VIEWBOX,
      rimY: 66,
      topY: 68,
      bottomY: 230,
      rimLeft: 48,
      rimRight: 152,
      midWidth: 84,
      innerPath: 'M 51 68 L 149 68 L 132 230 Q 100 235 68 230 Z',
      backSvg: `
        <path d="M 48 66 L 67 234 Q 100 240 133 234 L 152 66 Z" fill="rgba(239,68,68,0.24)" />
        <ellipse cx="100" cy="66" rx="52" ry="5.5" fill="rgba(248,250,252,0.16)" stroke="#f8fafc" stroke-width="2.2" />
      `,
      frontSvg: `
        <path d="M 48 66 L 67 234 Q 100 240 133 234 L 152 66" fill="none" stroke="#ef4444" stroke-width="3" stroke-linejoin="round" />
        <!-- Charakterystyczne przetłoczenia czerwonego kubka imprezowego -->
        <g fill="none" stroke="rgba(254,202,202,0.52)" stroke-width="1.6">
          <path d="M 52 104 Q 100 110 148 104" />
          <path d="M 57 148 Q 100 154 143 148" />
          <path d="M 58 156 Q 100 162 142 156" />
          <path d="M 63 198 Q 100 204 137 198" />
        </g>
        <!-- Biały zawinięty rant -->
        <path d="M 46 66 Q 100 72 154 66" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" />
        <path d="M 58 80 L 72 222" stroke="rgba(255,255,255,0.24)" stroke-width="3.6" stroke-linecap="round" />
      `
    },

    butelka_pet: {
      id: 'butelka_pet',
      viewBox: VIEWBOX,
      rimY: 74,
      topY: 76,
      bottomY: 228,
      rimLeft: 60,
      rimRight: 140,
      midWidth: 74,
      innerPath: 'M 62 76 L 138 76 L 138 148 Q 134 158 138 168 L 138 224 Q 124 234 114 226 Q 100 235 86 226 Q 76 234 62 224 L 62 168 Q 66 158 62 148 Z',
      backSvg: `
        <path d="M 59 75 L 74 70 L 92 76 L 114 69 L 131 75 L 141 72 L 141 148 Q 136 158 141 168 L 141 226 Q 124 238 114 229 Q 100 239 86 229 Q 76 238 59 226 L 59 168 Q 64 158 59 148 Z" fill="rgba(96,165,250,0.11)" />
      `,
      frontSvg: `
        <path d="M 59 75 L 59 148 Q 64 158 59 168 L 59 226 Q 76 238 86 229 Q 100 239 114 229 Q 124 238 141 226 L 141 168 Q 136 158 141 148 L 141 72" fill="none" stroke="rgba(147,197,253,0.78)" stroke-width="2.3" stroke-linejoin="round" />
        <!-- Krzywo obcięta nożyczkami górna krawędź -->
        <path d="M 59 75 L 74 70 L 92 76 L 114 69 L 131 75 L 141 72" fill="none" stroke="rgba(224,242,254,0.88)" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" />
        <!-- Przetłoczenia wzmacniające PET -->
        <g fill="none" stroke="rgba(191,219,254,0.34)" stroke-width="1.5">
          <path d="M 62 148 Q 100 153 138 148" />
          <path d="M 63 158 Q 100 163 137 158" />
          <path d="M 62 168 Q 100 173 138 168" />
          <path d="M 78 214 L 78 228" />
          <path d="M 100 215 L 100 233" />
          <path d="M 122 214 L 122 228" />
        </g>
        <path d="M 68 86 L 68 216" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    sloik_ogorki: {
      id: 'sloik_ogorki',
      viewBox: VIEWBOX,
      rimY: 56,
      topY: 58,
      bottomY: 230,
      rimLeft: 66,
      rimRight: 134,
      midWidth: 98,
      innerPath: 'M 68 58 L 132 58 L 132 76 C 148 82 154 94 154 110 L 154 218 C 154 227 146 230 134 230 L 66 230 C 54 230 46 227 46 218 L 46 110 C 46 94 52 82 68 76 Z',
      backSvg: `
        <path d="M 66 56 L 134 56 L 134 76 C 150 82 157 94 157 110 L 157 220 C 157 231 148 236 134 236 L 66 236 C 52 236 43 231 43 220 L 43 110 C 43 94 50 82 66 76 Z" fill="rgba(226,232,240,0.055)" />
        <ellipse cx="100" cy="56" rx="34" ry="4.5" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 66 56 L 66 76 C 50 82 43 94 43 110 L 43 220 C 43 231 52 236 66 236 L 134 236 C 148 236 157 231 157 220 L 157 110 C 157 94 150 82 134 76 L 134 56" fill="none" stroke="rgba(226,232,240,0.78)" stroke-width="2.4" />
        <!-- Gwint na zakrętkę -->
        <g stroke="rgba(226,232,240,0.62)" stroke-width="2" stroke-linecap="round">
          <line x1="63" y1="62" x2="137" y2="60" />
          <line x1="63" y1="68" x2="137" y2="66" />
          <line x1="64" y1="74" x2="136" y2="72" />
        </g>
        <!-- Półprzezroczysta odklejająca się etykieta "OGÓRKI" -->
        <g transform="rotate(-3 100 162)" opacity="0.62">
          <rect x="64" y="138" width="72" height="44" rx="4" fill="rgba(254,249,195,0.16)" stroke="rgba(254,240,138,0.52)" stroke-width="1.3" stroke-dasharray="3 2" />
          <ellipse cx="83" cy="160" rx="11" ry="5.5" transform="rotate(-24 83 160)" fill="rgba(132,204,22,0.55)" stroke="#65a30d" stroke-width="1.1" />
          <line x1="100" y1="152" x2="128" y2="152" stroke="rgba(254,249,195,0.7)" stroke-width="2.2" stroke-linecap="round" />
          <line x1="100" y1="160" x2="122" y2="160" stroke="rgba(254,249,195,0.52)" stroke-width="1.6" stroke-linecap="round" />
          <line x1="100" y1="168" x2="126" y2="168" stroke="rgba(254,249,195,0.4)" stroke-width="1.4" stroke-linecap="round" />
        </g>
        <path d="M 54 110 L 54 218" stroke="rgba(255,255,255,0.28)" stroke-width="3.6" stroke-linecap="round" />
      `
    },

    konewka: {
      id: 'konewka',
      viewBox: VIEWBOX,
      rimY: 96,
      topY: 98,
      bottomY: 226,
      rimLeft: 66,
      rimRight: 144,
      midWidth: 74,
      innerPath: 'M 68 98 L 142 98 L 142 226 Q 105 231 68 226 Z',
      backSvg: `
        <!-- Rączka konewki (górna + boczna) -->
        <path d="M 102 96 C 110 62 178 66 178 146 C 178 192 162 212 144 212" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round" />
        <path d="M 102 96 C 110 62 178 66 178 146 C 178 192 162 212 144 212" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
        <!-- Długa wylewka z sitkiem po lewej -->
        <path d="M 66 206 L 22 118 L 32 112 L 66 174 Z" fill="rgba(34,197,94,0.28)" stroke="#4ade80" stroke-width="2.2" stroke-linejoin="round" />
        <ellipse cx="22" cy="111" rx="7" ry="13" transform="rotate(-28 22 111)" fill="#15803d" stroke="#86efac" stroke-width="2" />
        <!-- Półprzezroczysty korpus konewki -->
        <path d="M 66 96 L 144 96 L 144 230 Q 105 238 66 230 Z" fill="rgba(34,197,94,0.16)" />
        <ellipse cx="105" cy="96" rx="39" ry="4.8" fill="rgba(34,197,94,0.18)" stroke="#4ade80" stroke-width="1.6" />
      `,
      frontSvg: `
        <path d="M 66 96 L 66 230 Q 105 238 144 230 L 144 96" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linejoin="round" />
        <!-- Osłonka przeciw chlapaniu u góry korpusu -->
        <path d="M 66 96 L 96 96 L 92 108 L 66 108 Z" fill="rgba(34,197,94,0.34)" stroke="#4ade80" stroke-width="1.5" />
        <!-- Drobne otworki sitka -->
        <g fill="#dcfce7">
          <circle cx="19" cy="107" r="1.2" /><circle cx="22" cy="112" r="1.2" /><circle cx="25" cy="116" r="1.2" />
        </g>
        <path d="M 74 114 L 74 220" stroke="rgba(255,255,255,0.24)" stroke-width="3.4" stroke-linecap="round" />
      `
    },

    wiadro: {
      id: 'wiadro',
      viewBox: VIEWBOX,
      rimY: 74,
      topY: 76,
      bottomY: 230,
      rimLeft: 38,
      rimRight: 162,
      midWidth: 108,
      innerPath: 'M 41 76 L 159 76 L 147 230 Q 100 238 53 230 Z',
      backSvg: `
        <path d="M 38 74 L 51 234 Q 100 244 149 234 L 162 74 Z" fill="rgba(245,158,11,0.16)" />
        <ellipse cx="100" cy="74" rx="62" ry="6" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" stroke-width="1.8" />
      `,
      frontSvg: `
        <!-- Korpus wiadra budowlanego -->
        <path d="M 38 74 L 51 234 Q 100 244 149 234 L 162 74" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round" />
        <!-- Wzmocniony gruby kołnierz górny -->
        <rect x="33" y="69" width="134" height="10" rx="3" fill="rgba(245,158,11,0.34)" stroke="#fbbf24" stroke-width="2" />
        <!-- Boczne uchwyty i opuszczony metalowy pałąk z rączką -->
        <circle cx="35" cy="84" r="3.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" />
        <circle cx="165" cy="84" r="3.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" />
        <path d="M 35 84 C 42 152 158 152 165 84" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round" />
        <rect x="84" y="130" width="32" height="8" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5" />
        <!-- Miarka litrów 5L / 3L / 1L -->
        <g stroke="rgba(254,243,199,0.52)" stroke-width="1.4" stroke-linecap="round">
          <line x1="138" y1="108" x2="150" y2="108" />
          <line x1="137" y1="148" x2="147" y2="148" />
          <line x1="135" y1="188" x2="144" y2="188" />
        </g>
        <g fill="rgba(254,243,199,0.62)" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">
          <text x="122" y="111">5L</text>
          <text x="122" y="151">3L</text>
          <text x="120" y="191">1L</text>
        </g>
        <path d="M 48 92 L 58 222" stroke="rgba(255,255,255,0.22)" stroke-width="3.8" stroke-linecap="round" />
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

  // --- POMOCNIKI RYSOWANIA DODATKÓW (78 ELEMENTÓW SVG) ---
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

  function drawDragonfruitWheel(cx, cy, r) {
    const seeds = [];
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12 + (i % 2) * 0.2;
      const dist = i % 2 === 0 ? r * 0.52 : r * 0.28;
      seeds.push(`<circle cx="${(cx + Math.cos(a) * dist).toFixed(1)}" cy="${(cy + Math.sin(a) * dist).toFixed(1)}" r="1.05" fill="#111827" />`);
    }
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ec4899" />
        <circle cx="${cx}" cy="${cy}" r="${(r - 2.6).toFixed(1)}" fill="#f8fafc" />
        ${seeds.join('')}
      </g>
    `;
  }

  function drawKiwiWheel(cx, cy, r) {
    const seeds = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      seeds.push(`<circle cx="${(cx + Math.cos(a) * r * 0.48).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.48).toFixed(1)}" r="1.05" fill="#111827" />`);
    }
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#65a30d" stroke="#78350f" stroke-width="1.6" />
        <circle cx="${cx}" cy="${cy}" r="${(r * 0.78).toFixed(1)}" fill="#84cc16" />
        <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.28).toFixed(1)}" ry="${(r * 0.2).toFixed(1)}" fill="#ecfccb" />
        ${seeds.join('')}
      </g>
    `;
  }

  function drawGummyBear(x, y, rot, scale, color) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${scale})" opacity="0.88">
        <circle cx="-4.2" cy="-7.2" r="2.2" fill="${color}" />
        <circle cx="4.2" cy="-7.2" r="2.2" fill="${color}" />
        <circle cx="0" cy="-4.2" r="4.5" fill="${color}" />
        <ellipse cx="0" cy="3.6" rx="5" ry="5.6" fill="${color}" />
        <circle cx="-4.8" cy="1.8" r="2.1" fill="${color}" />
        <circle cx="4.8" cy="1.8" r="2.1" fill="${color}" />
        <circle cx="-3.1" cy="8.4" r="2.2" fill="${color}" />
        <circle cx="3.1" cy="8.4" r="2.2" fill="${color}" />
        <circle cx="-1.6" cy="-5.2" r="0.8" fill="rgba(255,255,255,0.65)" />
      </g>
    `;
  }

  function drawRimCrust(s, c1, c2, id) {
    const y = s.rimY;
    const x1 = s.rimLeft;
    const x2 = s.rimRight;
    const dots = [];
    const span = x2 - x1;
    const n = Math.max(11, Math.round(span / 5));

    for (let i = 0; i <= n; i++) {
      const px = x1 + (span * i) / n;
      const dy = (i % 3) * 1.5 - 0.6;
      const r = 1.4 + (i % 2) * 0.9;
      let fillCol = i % 2 === 0 ? c1 : c2;
      if (id === 'vegeta_rim') {
        fillCol = i % 4 === 0 ? '#16a34a' : (i % 4 === 1 ? '#ea580c' : '#facc15');
      } else if (id === 'popiol_rim') {
        fillCol = i % 3 === 0 ? '#334155' : (i % 3 === 1 ? '#94a3b8' : '#64748b');
      }
      dots.push(`<circle cx="${px.toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="${fillCol}" />`);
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

      // =================================================================
      // 0. DEDYKOWANE DODATKI BEKOWE I SPECJALNE (SPRAWDZANE PRZED OGÓLNYMI)
      // =================================================================

      // CYGARO POŁOŻONE NA SZKLANCE
      if (id === 'cygaro') {
        const y = s.rimY - 6;
        const xLeft = cx - 44;
        out.top += `
          <g transform="rotate(-4 ${cx} ${y})">
            <!-- Dymek z żarzącej się końcówki -->
            <g fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="1.8" stroke-linecap="round">
              <path class="mb-steam" d="M ${(xLeft + 88).toFixed(1)} ${(y - 6).toFixed(1)} Q ${(xLeft + 94).toFixed(1)} ${(y - 16).toFixed(1)} ${(xLeft + 86).toFixed(1)} ${(y - 26).toFixed(1)} T ${(xLeft + 91).toFixed(1)} ${(y - 40).toFixed(1)}" />
              <path class="mb-steam" style="animation-delay:-1.2s;" d="M ${(xLeft + 92).toFixed(1)} ${(y - 4).toFixed(1)} Q ${(xLeft + 99).toFixed(1)} ${(y - 14).toFixed(1)} ${(xLeft + 92).toFixed(1)} ${(y - 23).toFixed(1)}" />
            </g>
            <!-- Korpus cygara -->
            <rect x="${xLeft.toFixed(1)}" y="${(y - 5.5).toFixed(1)}" width="78" height="11" rx="5" fill="#78350f" stroke="#451a03" stroke-width="1.3" />
            <!-- Prążki liścia tytoniu -->
            <g stroke="#5c2808" stroke-width="1.1" opacity="0.8">
              <line x1="${(xLeft + 12).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 17).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
              <line x1="${(xLeft + 46).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 51).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
              <line x1="${(xLeft + 62).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 67).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
            </g>
            <!-- Złoto-czerwona banderola -->
            <rect x="${(xLeft + 24).toFixed(1)}" y="${(y - 5.7).toFixed(1)}" width="13" height="11.4" fill="#b91c1c" stroke="#facc15" stroke-width="1.3" />
            <circle cx="${(xLeft + 30.5).toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#facc15" />
            <!-- Popiół i żar -->
            <path d="M ${(xLeft + 76).toFixed(1)} ${(y - 5.2).toFixed(1)} L ${(xLeft + 88).toFixed(1)} ${(y - 4.4).toFixed(1)} L ${(xLeft + 90).toFixed(1)} ${y.toFixed(1)} L ${(xLeft + 87).toFixed(1)} ${(y + 4.8).toFixed(1)} L ${(xLeft + 76).toFixed(1)} ${(y + 5.2).toFixed(1)} Z" fill="#9ca3af" stroke="#4b5563" stroke-width="1" />
            <path d="M ${(xLeft + 76).toFixed(1)} ${(y - 4.8).toFixed(1)} Q ${(xLeft + 80).toFixed(1)} ${y.toFixed(1)} ${(xLeft + 76).toFixed(1)} ${(y + 4.8).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />
            <circle cx="${(xLeft + 78).toFixed(1)}" cy="${(y - 1).toFixed(1)}" r="1.4" fill="#fbbf24" />
          </g>
        `;
        return;
      }

      // WYPALONY KIEP
      if (id === 'kiep') {
        const x = s.rimRight - 18;
        const y = s.rimY - 5;
        out.top += `
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-22)">
            <!-- Smuga dymu -->
            <path class="mb-steam" d="M 16 -5 Q 22 -14 15 -22 T 19 -34" fill="none" stroke="rgba(203,213,225,0.45)" stroke-width="1.5" stroke-linecap="round" />
            <!-- Pomarańczowy filtr -->
            <rect x="-24" y="-3.8" width="21" height="7.6" rx="1.6" fill="#d97706" stroke="#92400e" stroke-width="1" />
            <g fill="#fbbf24" opacity="0.65">
              <circle cx="-19" cy="-1" r="0.9" /><circle cx="-13" cy="1.2" r="0.8" /><circle cx="-8" cy="-1.2" r="0.9" />
            </g>
            <!-- Zgnieciony biały kawałek bibułki -->
            <path d="M -3 -3.8 L 8 -4.4 L 11 0 L 7 4 L -3 3.8 Z" fill="#e5e7eb" stroke="#9ca3af" stroke-width="0.9" />
            <!-- Zwęglona końcówka i popiół -->
            <path d="M 8 -4.2 L 15 -3.4 L 17 0.5 L 14 4 L 7 4 Z" fill="#475569" stroke="#1e293b" stroke-width="0.9" />
            <line x1="8" y1="-3.8" x2="7.5" y2="3.8" stroke="#7c2d12" stroke-width="1.6" />
            <circle cx="13" cy="0" r="1.3" fill="#f97316" opacity="0.85" />
          </g>
        `;
        return;
      }

      // OGÓREK KISZONY NA SZPADCE
      if (id === 'ogorek_kiszony') {
        const x = cx + 12;
        const y = s.rimY - 5;
        out.top += `
          <g>
            <line x1="${(x - 20).toFixed(1)}" y1="${(y + 22).toFixed(1)}" x2="${(x + 24).toFixed(1)}" y2="${(y - 24).toFixed(1)}" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
            <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-38)">
              <rect x="-17" y="-7.5" width="34" height="15" rx="7.5" fill="#4d7c0f" stroke="#365314" stroke-width="1.5" />
              <path d="M -11 -2 Q 0 -5 11 -2" fill="none" stroke="#65a30d" stroke-width="1.4" stroke-linecap="round" />
              <!-- Charakterystyczne brodawki kiszonego -->
              <g fill="#84cc16">
                <circle cx="-10" cy="2" r="1.5" /><circle cx="-3" cy="-3.5" r="1.4" />
                <circle cx="3" cy="3" r="1.6" /><circle cx="10" cy="-2" r="1.4" />
                <circle cx="0" cy="0.5" r="1.3" />
              </g>
            </g>
          </g>
        `;
        return;
      }

      // KABANOS JAKO MIESZADEŁKO
      if (id === 'kabanos') {
        const xBot = cx - w * 0.24;
        const xTop = cx + w * 0.16;
        out.inside += `
          <path d="M ${xBot.toFixed(1)} ${(s.bottomY - 8).toFixed(1)} Q ${(xBot + 8).toFixed(1)} ${((s.bottomY + s.rimY) / 2).toFixed(1)} ${xTop.toFixed(1)} ${s.rimY}"
            fill="none" stroke="#7c2d12" stroke-width="6.8" stroke-linecap="round" />
          <path d="M ${(xBot + 1).toFixed(1)} ${(s.bottomY - 12).toFixed(1)} Q ${(xBot + 9).toFixed(1)} ${((s.bottomY + s.rimY) / 2).toFixed(1)} ${xTop.toFixed(1)} ${s.rimY}"
            fill="none" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 5" stroke-linecap="round" opacity="0.7" />
        `;
        out.top += `
          <g>
            <path d="M ${xTop.toFixed(1)} ${(s.rimY + 3).toFixed(1)} Q ${(xTop + 6).toFixed(1)} ${(s.rimY - 16).toFixed(1)} ${(xTop + 13).toFixed(1)} ${(s.rimY - 36).toFixed(1)}"
              fill="none" stroke="#7c2d12" stroke-width="6.8" stroke-linecap="round" />
            <path d="M ${(xTop + 1).toFixed(1)} ${s.rimY} Q ${(xTop + 7).toFixed(1)} ${(s.rimY - 15).toFixed(1)} ${(xTop + 13).toFixed(1)} ${(s.rimY - 34).toFixed(1)}"
              fill="none" stroke="#d97706" stroke-width="1.7" stroke-dasharray="3 5" stroke-linecap="round" opacity="0.65" />
            <!-- Zawinięta końcówka kabanosa -->
            <path d="M ${(xTop + 12).toFixed(1)} ${(s.rimY - 36).toFixed(1)} L ${(xTop + 16).toFixed(1)} ${(s.rimY - 41).toFixed(1)}" stroke="#451a03" stroke-width="2.4" stroke-linecap="round" />
          </g>
        `;
        return;
      }

      // ŻELKI MISIE PŁYWAJĄCE W ŚRODKU
      if (id === 'zelki_misie') {
        const y1 = Math.min(s.bottomY - 22, surfY + 18);
        const y2 = Math.min(s.bottomY - 14, y1 + 26);
        out.inside += `
          <g>
            ${drawGummyBear(cx - w * 0.24, y1, -18, 0.95, '#f43f5e')}
            ${drawGummyBear(cx + w * 0.22, y1 + 8, 22, 0.9, '#facc15')}
            ${drawGummyBear(cx - w * 0.04, y2, -8, 0.92, '#22c55e')}
            ${drawGummyBear(cx + w * 0.14, Math.min(s.bottomY - 10, y2 + 16), 34, 0.82, '#fb923c')}
          </g>
        `;
        return;
      }

      // BOCZEK NA SZPADCE
      if (id === 'plaster_boczek') {
        const x = cx - w * 0.22;
        const y = s.rimY;
        out.inside += `<line x1="${(x + 8).toFixed(1)}" y1="${(s.bottomY - 12).toFixed(1)}" x2="${x.toFixed(1)}" y2="${y}" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" />`;
        out.top += `
          <g>
            <line x1="${x.toFixed(1)}" y1="${(y + 6).toFixed(1)}" x2="${(x - 10).toFixed(1)}" y2="${(y - 42).toFixed(1)}" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
            <path d="M ${(x + 3).toFixed(1)} ${(y + 2).toFixed(1)} Q ${(x - 10).toFixed(1)} ${(y - 8).toFixed(1)} ${(x - 1).toFixed(1)} ${(y - 18).toFixed(1)} Q ${(x + 7).toFixed(1)} ${(y - 26).toFixed(1)} ${(x - 8).toFixed(1)} ${(y - 36).toFixed(1)}"
              fill="none" stroke="#991b1b" stroke-width="9" stroke-linecap="round" />
            <path d="M ${(x + 3).toFixed(1)} ${(y + 2).toFixed(1)} Q ${(x - 10).toFixed(1)} ${(y - 8).toFixed(1)} ${(x - 1).toFixed(1)} ${(y - 18).toFixed(1)} Q ${(x + 7).toFixed(1)} ${(y - 26).toFixed(1)} ${(x - 8).toFixed(1)} ${(y - 36).toFixed(1)}"
              fill="none" stroke="#fecaca" stroke-width="3.2" stroke-linecap="round" />
            <path d="M ${(x + 1).toFixed(1)} ${(y + 2).toFixed(1)} Q ${(x - 12).toFixed(1)} ${(y - 8).toFixed(1)} ${(x - 3).toFixed(1)} ${(y - 18).toFixed(1)} Q ${(x + 5).toFixed(1)} ${(y - 26).toFixed(1)} ${(x - 10).toFixed(1)} ${(y - 36).toFixed(1)}"
              fill="none" stroke="#7f1d1d" stroke-width="1.4" stroke-linecap="round" />
          </g>
        `;
        return;
      }

      // KREWETKA NA SZPADCE
      if (id === 'shrimp_skewer') {
        const x = s.rimRight - 2;
        const y = s.rimY - 2;
        out.top += `
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
            <path d="M -8 -6 C 8 -20 22 -8 16 10 C 12 20 0 22 -4 14 C -6 10 2 6 6 2 C 8 -2 2 -6 -6 -2 Z"
              fill="#fb7185" stroke="#be123c" stroke-width="1.4" />
            <path d="M 4 -12 L 8 -4 M 12 -6 L 10 2 M 13 6 L 7 10" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" />
            <polygon points="-5,14 -14,20 -10,11" fill="#e11d48" />
          </g>
        `;
        return;
      }

      // KULKI BOBA (TAPIOKA NA DNIE)
      if (id === 'tapioca_boba') {
        const yBot = s.bottomY - 7;
        const pearls = [];
        for (let i = -3; i <= 3; i++) {
          const px = cx + i * (w * 0.11);
          const py = yBot - (Math.abs(i) % 2) * 5;
          pearls.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.6" fill="#1c1917" stroke="#44403c" stroke-width="0.9" /><circle cx="${(px - 1.5).toFixed(1)}" cy="${(py - 1.5).toFixed(1)}" r="1.2" fill="rgba(255,255,255,0.45)" />`);
        }
        for (let i = -2; i <= 2; i++) {
          const px = cx + i * (w * 0.12) + 3;
          const py = yBot - 9 - (i % 2) * 3;
          pearls.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.2" fill="#1c1917" stroke="#44403c" stroke-width="0.9" /><circle cx="${(px - 1.3).toFixed(1)}" cy="${(py - 1.3).toFixed(1)}" r="1.1" fill="rgba(255,255,255,0.4)" />`);
        }
        out.inside += `<g>${pearls.join('')}</g>`;
        return;
      }

      // KRĄŻKI JALAPEÑO
      if (id === 'jalapeno_slice') {
        const y1 = Math.min(s.bottomY - 20, surfY + 18);
        const y2 = Math.min(s.bottomY - 12, y1 + 22);
        const drawRing = (rx, ry, rot) => `
          <g transform="translate(${rx.toFixed(1)} ${ry.toFixed(1)}) rotate(${rot})">
            <circle cx="0" cy="0" r="10.5" fill="#15803d" />
            <circle cx="0" cy="0" r="7.4" fill="#86efac" />
            <circle cx="0" cy="0" r="3.6" fill="rgba(254,249,195,0.55)" />
            <circle cx="-2" cy="-1.5" r="1.1" fill="#facc15" />
            <circle cx="2" cy="1.2" r="1.1" fill="#facc15" />
            <circle cx="0.5" cy="-2.2" r="1" fill="#facc15" />
          </g>
        `;
        out.inside += `${drawRing(cx - w * 0.2, y1, -18)}${drawRing(cx + w * 0.2, y2, 24)}`;
        return;
      }

      // PLASTERKI IMBIRU
      if (id === 'ginger_slice') {
        const y1 = Math.min(s.bottomY - 18, surfY + 18);
        out.inside += `
          <g opacity="0.9">
            <ellipse cx="${(cx - w * 0.18).toFixed(1)}" cy="${y1.toFixed(1)}" rx="12" ry="8" transform="rotate(-22 ${(cx - w * 0.18).toFixed(1)} ${y1.toFixed(1)})" fill="#fde68a" stroke="#b45309" stroke-width="2" />
            <ellipse cx="${(cx + w * 0.2).toFixed(1)}" cy="${(y1 + 18).toFixed(1)}" rx="10" ry="7" transform="rotate(18 ${(cx + w * 0.2).toFixed(1)} ${(y1 + 18).toFixed(1)})" fill="#fef3c7" stroke="#b45309" stroke-width="1.8" />
          </g>
        `;
        return;
      }

      // PLASTEREK PITAI I KIWI
      if (id === 'dragonfruit_slice') {
        hasTopCitrus.add('right');
        out.top += drawDragonfruitWheel(s.rimRight - 4, s.rimY - 2, 16);
        return;
      }
      if (id === 'kiwi_wheel') {
        hasTopCitrus.add('right');
        out.top += drawKiwiWheel(s.rimRight - 4, s.rimY - 2, 16);
        return;
      }

      // CEBULKA KOKTAJLOWA I LICZI NA SZPADCE
      if (id === 'cocktail_onion') {
        const x = cx - 4;
        const y = s.rimY + 4;
        out.top += `
          <g>
            <line x1="${x - 16}" y1="${y + 20}" x2="${x + 24}" y2="${y - 22}" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round" />
            <circle cx="${x + 4}" cy="${y - 1}" r="8.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
            <path d="M ${x - 2} ${y - 4} Q ${x + 4} ${y - 1} ${x + 8} ${y + 4}" fill="none" stroke="#cbd5e1" stroke-width="1.1" />
            <circle cx="${x + 1}" cy="${y - 4}" r="2" fill="#ffffff" />
          </g>
        `;
        return;
      }

      if (id === 'lychee_skewer') {
        const x = cx - 2;
        const y = s.rimY + 3;
        out.top += `
          <g>
            <line x1="${x - 16}" y1="${y + 20}" x2="${x + 24}" y2="${y - 22}" stroke="#fde68a" stroke-width="1.7" stroke-linecap="round" />
            <circle cx="${x - 2}" cy="${y + 5}" r="7.5" fill="#f8fafc" stroke="#fda4af" stroke-width="1.2" />
            <circle cx="${x + 10}" cy="${y - 7}" r="7.5" fill="#f8fafc" stroke="#fda4af" stroke-width="1.2" />
          </g>
        `;
        return;
      }

      // JADALNY KWIATEK NA POWIERZCHNI
      if (id === 'edible_flower') {
        const sy = surfY + 1;
        const petals = [];
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
          petals.push(`<ellipse cx="${(cx + Math.cos(a) * 6.5).toFixed(1)}" cy="${(sy + Math.sin(a) * 4.5).toFixed(1)}" rx="5.2" ry="3.8" fill="${c1}" opacity="0.92" />`);
        }
        out.surface += `<g>${petals.join('')}<circle cx="${cx}" cy="${sy}" r="3.2" fill="${c2}" /></g>`;
        return;
      }

      // LAWENDA I TYMIANEK
      if (id === 'lavender_sprig') {
        const x = cx - 10;
        const y = s.rimY + 2;
        out.top += `
          <g>
            <line x1="${x}" y1="${y + 8}" x2="${x - 14}" y2="${y - 36}" stroke="#15803d" stroke-width="2" stroke-linecap="round" />
            <g fill="#a855f7" stroke="#7c3aed" stroke-width="0.6">
              <ellipse cx="${x - 6}" cy="${y - 12}" rx="3.4" ry="2.2" transform="rotate(-35 ${x - 6} ${y - 12})" />
              <ellipse cx="${x - 2}" cy="${y - 14}" rx="3.4" ry="2.2" transform="rotate(25 ${x - 2} ${y - 14})" />
              <ellipse cx="${x - 10}" cy="${y - 21}" rx="3.4" ry="2.2" transform="rotate(-35 ${x - 10} ${y - 21})" />
              <ellipse cx="${x - 5}" cy="${y - 23}" rx="3.4" ry="2.2" transform="rotate(25 ${x - 5} ${y - 23})" />
              <ellipse cx="${x - 13}" cy="${y - 30}" rx="3.2" ry="2.1" transform="rotate(-30 ${x - 13} ${y - 30})" />
              <ellipse cx="${x - 14}" cy="${y - 36}" rx="2.8" ry="3.5" />
            </g>
          </g>
        `;
        return;
      }

      if (id === 'thyme_sprig') {
        const x = cx - 10;
        const y = s.rimY + 2;
        out.top += `
          <g>
            <path d="M ${x} ${y + 8} Q ${x - 8} ${y - 12} ${x - 14} ${y - 34}" fill="none" stroke="#166534" stroke-width="1.7" stroke-linecap="round" />
            <g fill="#4ade80" stroke="#15803d" stroke-width="0.7">
              <ellipse cx="${x - 8}" cy="${y - 8}" rx="3.5" ry="1.8" transform="rotate(-20 ${x - 8} ${y - 8})" />
              <ellipse cx="${x - 1}" cy="${y - 10}" rx="3.5" ry="1.8" transform="rotate(24 ${x - 1} ${y - 10})" />
              <ellipse cx="${x - 13}" cy="${y - 19}" rx="3.5" ry="1.8" transform="rotate(-24 ${x - 13} ${y - 19})" />
              <ellipse cx="${x - 5}" cy="${y - 21}" rx="3.5" ry="1.8" transform="rotate(20 ${x - 5} ${y - 21})" />
              <ellipse cx="${x - 16}" cy="${y - 30}" rx="3.2" ry="1.7" transform="rotate(-18 ${x - 16} ${y - 30})" />
            </g>
          </g>
        `;
        return;
      }

      // SŁOMKA BAMBUSOWA I STALOWA
      if (id === 'bamboo_straw') {
        const xBot = cx - w * 0.22;
        const xTop = cx + w * 0.14;
        out.inside += `<line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 6).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}" stroke="#d97706" stroke-width="5.2" stroke-linecap="round" opacity="0.88" />`;
        out.top += `
          <g>
            <line x1="${xTop.toFixed(1)}" y1="${s.rimY + 2}" x2="${(xTop + 12).toFixed(1)}" y2="${(s.rimY - 38).toFixed(1)}" stroke="#d97706" stroke-width="5.2" stroke-linecap="round" />
            <line x1="${(xTop + 1).toFixed(1)}" y1="${s.rimY}" x2="${(xTop + 12).toFixed(1)}" y2="${(s.rimY - 36).toFixed(1)}" stroke="#fde68a" stroke-width="1.4" stroke-linecap="round" opacity="0.65" />
            <line x1="${(xTop + 2).toFixed(1)}" y1="${(s.rimY - 12).toFixed(1)}" x2="${(xTop + 8).toFixed(1)}" y2="${(s.rimY - 10).toFixed(1)}" stroke="#78350f" stroke-width="2" />
            <line x1="${(xTop + 6).toFixed(1)}" y1="${(s.rimY - 26).toFixed(1)}" x2="${(xTop + 12).toFixed(1)}" y2="${(s.rimY - 24).toFixed(1)}" stroke="#78350f" stroke-width="2" />
          </g>
        `;
        return;
      }

      // =================================================================
      // 1. RANTY (CRUSTA)
      // =================================================================
      if (id.endsWith('_rim') || type === 'rim') {
        out.rim += drawRimCrust(s, c1, c2, id);
        return;
      }

      // =================================================================
      // 2. PIANKI, BITA ŚMIETANA I SMUGI
      // =================================================================
      if (id.startsWith('foam_') || type === 'foam') {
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

      if (id.endsWith('_swirl') || type === 'swirl') {
        const yMid = (s.topY + s.bottomY) / 2;
        out.inside += `
          <path d="M ${(s.rimLeft + 6).toFixed(1)} ${(s.topY + 14).toFixed(1)} Q ${(cx + 18).toFixed(1)} ${(yMid - 14).toFixed(1)} ${(s.rimLeft + 10).toFixed(1)} ${(yMid + 12).toFixed(1)} T ${(s.rimRight - 10).toFixed(1)} ${(s.bottomY - 12).toFixed(1)}"
            fill="none" stroke="${c1}" stroke-width="4.5" stroke-linecap="round" opacity="0.62" />
        `;
        return;
      }

      // =================================================================
      // 3. CYTRUSY
      // =================================================================
      if (id.endsWith('_wheel') || id.startsWith('dehydrated_') || type === 'wheel') {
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

      if (id.endsWith('_twist') || type === 'twist') {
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

      // =================================================================
      // 4. OWOCE I WARZYWA
      // =================================================================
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

      if (id === 'berries' || id === 'pomegranate_seeds' || id === 'cranberries' || type === 'berries') {
        const y0 = Math.min(s.bottomY - 14, surfY + 14);
        const rad = id === 'pomegranate_seeds' ? 3.5 : 5.2;
        out.inside += `
          <g>
            <circle cx="${(cx - 12).toFixed(1)}" cy="${y0.toFixed(1)}" r="${rad}" fill="${c1}" />
            <circle cx="${(cx + 8).toFixed(1)}" cy="${(y0 + 8).toFixed(1)}" r="${(rad - 0.5).toFixed(1)}" fill="${c2}" />
            <circle cx="${(cx - 2).toFixed(1)}" cy="${(y0 + 16).toFixed(1)}" r="${rad}" fill="${c1}" />
            <circle cx="${(cx + 14).toFixed(1)}" cy="${(y0 - 2).toFixed(1)}" r="${(rad - 0.8).toFixed(1)}" fill="${c2}" />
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

      // =================================================================
      // 5. ZIOŁA I PRZYPRAWY
      // =================================================================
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

      if (id === 'mint_leaves' || id === 'basil' || id === 'sage_leaves' || type === 'leaves') {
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

      // =================================================================
      // 6. AKCESORIA
      // =================================================================
      if (id === 'straw' || id === 'metal_straw' || type === 'straw') {
        const xBot = cx - w * 0.22;
        const xTop = cx + w * 0.14;
        out.inside += `<line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 6).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}" stroke="${c1}" stroke-width="4.6" stroke-linecap="round" opacity="0.86" />`;
        out.top += `
          <g>
            <polyline points="${xTop.toFixed(1)},${s.rimY + 2} ${(xTop + 9).toFixed(1)},${(s.rimY - 30).toFixed(1)} ${(xTop + 25).toFixed(1)},${(s.rimY - 36).toFixed(1)}"
              fill="none" stroke="${c1}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
            <polyline points="${(xTop + 1).toFixed(1)},${s.rimY} ${(xTop + 9).toFixed(1)},${(s.rimY - 28).toFixed(1)}"
              fill="none" stroke="${c2}" stroke-width="1.4" stroke-linecap="round" opacity="0.78" />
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

  // --- MINIATURY DO KREATORA I MOJEGO BARKU (WYBÓR SZKŁA I DODATKÓW) ---
  function renderGlassMini(glassDef) {
    const idKey = glassDef && glassDef.id ? String(glassDef.id).toLowerCase() : '';
    const typeKey = glassDef && glassDef.svgType ? String(glassDef.svgType).toLowerCase() : '';
    const shape = GLASS_SHAPES[idKey] || GLASS_SHAPES[typeKey] || GLASS_SHAPES.rocks;
    const acc = (glassDef && glassDef.accent) || '#38bdf8';
    return `
      <svg viewBox="${shape.viewBox}" aria-hidden="true">
        ${shape.backSvg}
        <path d="${shape.innerPath}" fill="${acc}" opacity="0.18" />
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

    // Dedykowane miniatury 48x48 dla bekowych i specjalnych dodatków
    if (id === 'cygaro') {
      inner = `
        <g transform="translate(24 26) rotate(-24)">
          <rect x="-18" y="-4.5" width="28" height="9" rx="4" fill="#78350f" stroke="#451a03" stroke-width="1.2" />
          <rect x="-8" y="-4.7" width="7" height="9.4" fill="#b91c1c" stroke="#facc15" stroke-width="1.1" />
          <path d="M 9 -4 L 16 -3.2 L 17 0 L 15 3.6 L 9 4 Z" fill="#9ca3af" />
          <line x1="9.5" y1="-3.8" x2="9.5" y2="3.8" stroke="#ef4444" stroke-width="2.2" />
        </g>
        <path d="M 38 14 Q 42 9 37 5" fill="none" stroke="rgba(226,232,240,0.65)" stroke-width="1.6" stroke-linecap="round" />
      `;
    } else if (id === 'kiep') {
      inner = `
        <g transform="translate(24 27) rotate(-22)">
          <rect x="-17" y="-4" width="16" height="8" rx="1.4" fill="#d97706" stroke="#92400e" stroke-width="1" />
          <path d="M -1 -4 L 9 -4.5 L 11 0 L 8 4 L -1 4 Z" fill="#e5e7eb" />
          <path d="M 9 -4 L 16 -3 L 17 1 L 14 4 L 8 4 Z" fill="#475569" />
          <circle cx="13" cy="0" r="1.4" fill="#f97316" />
        </g>
        <path d="M 38 15 Q 41 10 36 6" fill="none" stroke="rgba(203,213,225,0.65)" stroke-width="1.4" stroke-linecap="round" />
      `;
    } else if (id === 'ogorek_kiszony') {
      inner = `
        <line x1="8" y1="40" x2="40" y2="8" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
        <g transform="translate(24 24) rotate(-42)">
          <rect x="-14" y="-6.5" width="28" height="13" rx="6.5" fill="#4d7c0f" stroke="#365314" stroke-width="1.4" />
          <circle cx="-7" cy="2" r="1.4" fill="#84cc16" /><circle cx="0" cy="-2.5" r="1.4" fill="#84cc16" /><circle cx="7" cy="1.8" r="1.4" fill="#84cc16" />
        </g>
      `;
    } else if (id === 'kabanos') {
      inner = `
        <path d="M 11 40 Q 20 26 24 22 Q 28 18 37 8" fill="none" stroke="#7c2d12" stroke-width="7.2" stroke-linecap="round" />
        <path d="M 12 39 Q 21 26 25 22 Q 29 18 36 9" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 5" stroke-linecap="round" opacity="0.75" />
      `;
    } else if (id === 'zelki_misie') {
      inner = `
        ${drawGummyBear(16, 26, -12, 1.15, '#f43f5e')}
        ${drawGummyBear(32, 22, 14, 1.1, '#facc15')}
      `;
    } else if (id === 'plaster_boczek') {
      inner = `
        <line x1="10" y1="40" x2="38" y2="8" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
        <path d="M 13 37 Q 18 24 25 23 Q 33 22 35 11" fill="none" stroke="#991b1b" stroke-width="9" stroke-linecap="round" />
        <path d="M 13 37 Q 18 24 25 23 Q 33 22 35 11" fill="none" stroke="#fecaca" stroke-width="3.2" stroke-linecap="round" />
      `;
    } else if (id === 'vegeta_rim') {
      inner = `
        <line x1="6" y1="24" x2="42" y2="24" stroke="#eab308" stroke-width="5.5" stroke-linecap="round" />
        <circle cx="11" cy="21" r="2.2" fill="#16a34a" /><circle cx="18" cy="26" r="2.2" fill="#ea580c" />
        <circle cx="25" cy="21" r="2.2" fill="#facc15" /><circle cx="31" cy="26" r="2.2" fill="#16a34a" /><circle cx="37" cy="22" r="2.1" fill="#ea580c" />
      `;
    } else if (id === 'shrimp_skewer') {
      inner = `
        <path d="M 14 14 C 28 4 40 16 34 30 C 30 39 18 40 15 32 C 13 28 21 25 24 21 C 26 17 20 14 14 18 Z" fill="#fb7185" stroke="#be123c" stroke-width="1.6" />
        <path d="M 24 11 L 27 18 M 31 17 L 28 24" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" />
      `;
    } else if (id === 'tapioca_boba') {
      inner = `
        <circle cx="15" cy="30" r="6" fill="#1c1917" stroke="#57534e" stroke-width="1.2" /><circle cx="13" cy="28" r="1.5" fill="rgba(255,255,255,0.45)" />
        <circle cx="27" cy="32" r="6" fill="#1c1917" stroke="#57534e" stroke-width="1.2" /><circle cx="25" cy="30" r="1.5" fill="rgba(255,255,255,0.45)" />
        <circle cx="23" cy="20" r="5.8" fill="#1c1917" stroke="#57534e" stroke-width="1.2" /><circle cx="21" cy="18" r="1.5" fill="rgba(255,255,255,0.45)" />
        <circle cx="34" cy="22" r="5.2" fill="#1c1917" stroke="#57534e" stroke-width="1.2" />
      `;
    } else if (id === 'jalapeno_slice') {
      inner = `
        <circle cx="24" cy="24" r="15" fill="#15803d" />
        <circle cx="24" cy="24" r="10.5" fill="#86efac" />
        <circle cx="24" cy="24" r="5" fill="#1f2937" opacity="0.25" />
        <circle cx="21" cy="22" r="1.6" fill="#facc15" /><circle cx="27" cy="25" r="1.6" fill="#facc15" /><circle cx="25" cy="20" r="1.5" fill="#facc15" />
      `;
    } else if (id === 'ginger_slice') {
      inner = `<ellipse cx="24" cy="24" rx="16" ry="11" transform="rotate(-18 24 24)" fill="#fde68a" stroke="#b45309" stroke-width="2.6" />`;
    } else if (id === 'dragonfruit_slice') {
      inner = drawDragonfruitWheel(24, 24, 16);
    } else if (id === 'kiwi_wheel') {
      inner = drawKiwiWheel(24, 24, 16);
    } else if (id === 'cocktail_onion') {
      inner = `<line x1="10" y1="38" x2="38" y2="10" stroke="#e2e8f0" stroke-width="2" /><circle cx="24" cy="24" r="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" /><path d="M 18 20 Q 24 23 29 29" fill="none" stroke="#cbd5e1" stroke-width="1.4" />`;
    } else if (id === 'lychee_skewer') {
      inner = `<line x1="10" y1="38" x2="38" y2="10" stroke="#fde68a" stroke-width="2" /><circle cx="19" cy="29" r="7.5" fill="#f8fafc" stroke="#fda4af" stroke-width="1.4" /><circle cx="29" cy="19" r="7.5" fill="#f8fafc" stroke="#fda4af" stroke-width="1.4" />`;
    } else if (id === 'edible_flower') {
      inner = `
        <circle cx="24" cy="15" r="6" fill="${c1}" /><circle cx="33" cy="22" r="6" fill="${c1}" />
        <circle cx="29" cy="32" r="6" fill="${c1}" /><circle cx="19" cy="32" r="6" fill="${c1}" />
        <circle cx="15" cy="22" r="6" fill="${c1}" /><circle cx="24" cy="24" r="5" fill="${c2}" />
      `;
    } else if (id === 'lavender_sprig') {
      inner = `
        <line x1="14" y1="40" x2="34" y2="10" stroke="#15803d" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="24" cy="24" r="3.4" fill="#a855f7" /><circle cx="28" cy="19" r="3.4" fill="#c084fc" />
        <circle cx="22" cy="18" r="3" fill="#7c3aed" /><circle cx="32" cy="13" r="3.2" fill="#a855f7" />
      `;
    } else if (id === 'thyme_sprig' || id === 'rosemary') {
      inner = `
        <line x1="14" y1="40" x2="34" y2="10" stroke="${c1}" stroke-width="2.4" stroke-linecap="round" />
        <line x1="20" y1="30" x2="12" y2="26" stroke="${c2}" stroke-width="2.2" stroke-linecap="round" />
        <line x1="24" y1="24" x2="33" y2="25" stroke="${c2}" stroke-width="2.2" stroke-linecap="round" />
        <line x1="28" y1="18" x2="19" y2="15" stroke="${c2}" stroke-width="2.2" stroke-linecap="round" />
      `;
    } else if (id === 'bamboo_straw') {
      inner = `
        <line x1="14" y1="40" x2="34" y2="8" stroke="#d97706" stroke-width="5.5" stroke-linecap="round" />
        <line x1="19" y1="28" x2="25" y2="31" stroke="#78350f" stroke-width="2.2" />
        <line x1="26" y1="16" x2="32" y2="19" stroke="#78350f" stroke-width="2.2" />
      `;
    } else if (id.endsWith('_rim') || type === 'rim') {
      inner = `<line x1="8" y1="24" x2="40" y2="24" stroke="${c1}" stroke-width="5" stroke-linecap="round" /><circle cx="14" cy="21" r="2.2" fill="${c2}" /><circle cx="24" cy="26" r="2.2" fill="${c2}" /><circle cx="34" cy="22" r="2.2" fill="${c2}" />`;
    } else if (type === 'wheel' || id.endsWith('_wheel') || id.startsWith('dehydrated_')) {
      inner = drawCitrusWheel(24, 24, 15, c1, c2);
    } else if (type === 'wedge' || type === 'slice' || id === 'lime_wedge' || id === 'orange_slice' || id === 'grapefruit_slice') {
      inner = `<g transform="translate(24 30)"><path d="M -16 0 A 16 16 0 0 1 16 0 Z" fill="${c1}" /><path d="M -13 0 A 13 13 0 0 1 13 0 Z" fill="#fefce8" /><path d="M -11 0 A 11 11 0 0 1 11 0 Z" fill="${c2}" /></g>`;
    } else if (type === 'twist' || id.endsWith('_twist')) {
      inner = `<path d="M 14 36 C 8 26 30 24 22 14 C 16 8 32 8 36 12" fill="none" stroke="${c1}" stroke-width="4.5" stroke-linecap="round" />`;
    } else if (type === 'swirl' || id.endsWith('_swirl')) {
      inner = `<path d="M 12 12 Q 36 18 14 26 T 36 38" fill="none" stroke="${c1}" stroke-width="4.8" stroke-linecap="round" />`;
    } else if (type === 'leaves' || id === 'mint' || id === 'basil' || id === 'mint_leaves' || id === 'sage_leaves') {
      inner = `${drawLeaf(24, 38, -22, 0.9, c1, c2)}${drawLeaf(26, 36, 20, 0.85, c1, c2)}`;
    } else if (id === 'straw' || id === 'metal_straw' || type === 'straw') {
      inner = `<polyline points="14,40 24,14 38,10" fill="none" stroke="${c1}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />`;
    } else if (id === 'umbrella' || type === 'umbrella') {
      inner = `<line x1="24" y1="16" x2="24" y2="41" stroke="#e2e8f0" stroke-width="2" /><path d="M 8 22 Q 24 4 40 22 Z" fill="${c1}" /><path d="M 16 22 Q 24 6 32 22 Z" fill="${c2}" />`;
    } else if (id === 'cherry') {
      inner = `<circle cx="22" cy="30" r="9.5" fill="${c1}" /><circle cx="19" cy="27" r="2.4" fill="rgba(255,255,255,0.5)" /><path d="M 23 21 Q 27 10 36 12" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" />`;
    } else if (id === 'olives' || type === 'skewer') {
      inner = `<line x1="10" y1="38" x2="38" y2="10" stroke="#e2e8f0" stroke-width="2" /><ellipse cx="19" cy="29" rx="7" ry="5.5" transform="rotate(-45 19 29)" fill="${c1}" /><circle cx="21" cy="27" r="2" fill="${c2}" /><ellipse cx="29" cy="19" rx="7" ry="5.5" transform="rotate(-45 29 19)" fill="${c1}" /><circle cx="31" cy="17" r="2" fill="${c2}" />`;
    } else if (id === 'strawberry') {
      inner = `<path d="M 24 38 C 12 31 11 16 24 13 C 37 16 36 31 24 38 Z" fill="${c1}" /><path d="M 17 14 L 24 18 L 31 14 L 27 9 L 21 9 Z" fill="${c2}" />`;
    } else if (id === 'watermelon' || id === 'pineapple_wedge') {
      inner = `<polygon points="10,34 38,34 24,10" fill="${c1}" /><line x1="10" y1="34" x2="38" y2="34" stroke="${c2}" stroke-width="4" stroke-linecap="round" />`;
    } else if (id === 'apple_slice') {
      inner = `<path d="M 16 34 C 10 20 22 8 34 14 C 36 24 26 36 16 34 Z" fill="${c2}" stroke="${c1}" stroke-width="2.6" />`;
    } else if (id === 'cucumber') {
      inner = `<ellipse cx="24" cy="24" rx="12" ry="15" transform="rotate(-14 24 24)" fill="${c2}" stroke="${c1}" stroke-width="3" />`;
    } else if (id === 'cinnamon' || id === 'celery') {
      inner = `<line x1="14" y1="38" x2="34" y2="10" stroke="${c1}" stroke-width="7" stroke-linecap="round" /><line x1="16" y1="36" x2="34" y2="11" stroke="${c2}" stroke-width="1.8" stroke-linecap="round" />`;
    } else if (id === 'coffee_beans') {
      inner = `<ellipse cx="18" cy="27" rx="6" ry="4" transform="rotate(-24 18 27)" fill="${c1}" stroke="${c2}" stroke-width="1.2" /><ellipse cx="30" cy="21" rx="6" ry="4" transform="rotate(20 30 21)" fill="${c1}" stroke="${c2}" stroke-width="1.2" />`;
    } else if (id === 'star_anise' || type === 'spice') {
      inner = `<polygon points="24,8 27,19 38,16 30,24 38,32 27,29 24,40 21,29 10,32 18,24 10,16 21,19" fill="${c1}" stroke="${c2}" stroke-width="1.2" />`;
    } else if (id === 'nutmeg') {
      inner = `<circle cx="16" cy="22" r="2.5" fill="${c1}" /><circle cx="24" cy="18" r="2.2" fill="${c2}" /><circle cx="31" cy="24" r="2.5" fill="${c1}" /><circle cx="22" cy="29" r="2.4" fill="${c1}" /><circle cx="29" cy="31" r="2" fill="${c2}" />`;
    } else if (id === 'berries' || id === 'pomegranate_seeds' || id === 'cranberries' || type === 'berries') {
      inner = `<circle cx="18" cy="26" r="6.5" fill="${c1}" /><circle cx="30" cy="28" r="6" fill="${c2}" /><circle cx="24" cy="18" r="6" fill="${c1}" />`;
    } else if (id.startsWith('foam_') || id === 'whipped_cream' || type === 'foam' || type === 'cream') {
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
