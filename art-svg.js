/* ==========================================================================
   MECEPY BAR — Biblioteka Grafik Wektorowych SVG (43 Naczynia, 98 Dodatków, Ikony)
   Eksport globalny: window.BarArt
   ========================================================================== */
(function () {
  'use strict';

  const VIEWBOX = '0 0 200 260';

  // --- 43 KSZTAŁTY SZKŁA I NACZYŃ (VIEWBOX 200x260, ŚRODEK X=100) ---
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

    // --- KSZTAŁTY BAROWE (CZĘŚĆ 3 i 4) ---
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

    // --- KSZTAŁTY BEKOWE (CZĘŚĆ 4) ---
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
        <path d="M 55 113 Q 100 118 145 113" fill="none" stroke="rgba(226,232,240,0.68)" stroke-width="2.6" stroke-linecap="round" />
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
        <g fill="none" stroke="rgba(254,202,202,0.52)" stroke-width="1.6">
          <path d="M 52 104 Q 100 110 148 104" />
          <path d="M 57 148 Q 100 154 143 148" />
          <path d="M 58 156 Q 100 162 142 156" />
          <path d="M 63 198 Q 100 204 137 198" />
        </g>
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
        <path d="M 59 75 L 74 70 L 92 76 L 114 69 L 131 75 L 141 72" fill="none" stroke="rgba(224,242,254,0.88)" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" />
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
        <g stroke="rgba(226,232,240,0.62)" stroke-width="2" stroke-linecap="round">
          <line x1="63" y1="62" x2="137" y2="60" />
          <line x1="63" y1="68" x2="137" y2="66" />
          <line x1="64" y1="74" x2="136" y2="72" />
        </g>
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
        <path d="M 102 96 C 110 62 178 66 178 146 C 178 192 162 212 144 212" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round" />
        <path d="M 102 96 C 110 62 178 66 178 146 C 178 192 162 212 144 212" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
        <path d="M 66 206 L 22 118 L 32 112 L 66 174 Z" fill="rgba(34,197,94,0.28)" stroke="#4ade80" stroke-width="2.2" stroke-linejoin="round" />
        <ellipse cx="22" cy="111" rx="7" ry="13" transform="rotate(-28 22 111)" fill="#15803d" stroke="#86efac" stroke-width="2" />
        <path d="M 66 96 L 144 96 L 144 230 Q 105 238 66 230 Z" fill="rgba(34,197,94,0.16)" />
        <ellipse cx="105" cy="96" rx="39" ry="4.8" fill="rgba(34,197,94,0.18)" stroke="#4ade80" stroke-width="1.6" />
      `,
      frontSvg: `
        <path d="M 66 96 L 66 230 Q 105 238 144 230 L 144 96" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linejoin="round" />
        <path d="M 66 96 L 96 96 L 92 108 L 66 108 Z" fill="rgba(34,197,94,0.34)" stroke="#4ade80" stroke-width="1.5" />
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
        <path d="M 38 74 L 51 234 Q 100 244 149 234 L 162 74" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round" />
        <rect x="33" y="69" width="134" height="10" rx="3" fill="rgba(245,158,11,0.34)" stroke="#fbbf24" stroke-width="2" />
        <circle cx="35" cy="84" r="3.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" />
        <circle cx="165" cy="84" r="3.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" />
        <path d="M 35 84 C 42 152 158 152 165 84" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round" />
        <rect x="84" y="130" width="32" height="8" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5" />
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
    },

    // --- NOWE KSZTAŁTY BAROWE (CZĘŚĆ 5 — 8 SZT.) ---
    grappa_glass: {
      id: 'grappa_glass',
      viewBox: VIEWBOX,
      rimY: 54,
      topY: 56,
      bottomY: 162,
      rimLeft: 74,
      rimRight: 126,
      midWidth: 46,
      innerPath: 'M 76 56 L 124 56 C 118 76 113 94 114 112 C 126 122 128 142 118 154 C 112 160 106 162 100 162 C 94 162 88 160 82 154 C 72 142 74 122 86 112 C 87 94 82 76 76 56 Z',
      backSvg: `
        <path d="M 74 54 C 80 76 85 94 84 112 C 70 122 69 144 80 156 C 86 163 93 166 100 166 C 107 166 114 163 120 156 C 131 144 130 122 116 112 C 115 94 120 76 126 54 Z" fill="rgba(226,232,240,0.05)" />
        <line x1="100" y1="166" x2="100" y2="234" stroke="rgba(226,232,240,0.58)" stroke-width="3.6" />
        <ellipse cx="100" cy="236" rx="28" ry="5.5" fill="rgba(226,232,240,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="54" rx="26" ry="3.8" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.3" />
      `,
      frontSvg: `
        <path d="M 74 54 C 80 76 85 94 84 112 C 70 122 69 144 80 156 C 86 163 93 166 100 166 C 107 166 114 163 120 156 C 131 144 130 122 116 112 C 115 94 120 76 126 54" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.1" />
        <path d="M 84 68 C 89 92 86 116 79 140" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2.4" stroke-linecap="round" />
      `
    },

    teacup: {
      id: 'teacup',
      viewBox: VIEWBOX,
      rimY: 118,
      topY: 120,
      bottomY: 208,
      rimLeft: 46,
      rimRight: 146,
      midWidth: 84,
      innerPath: 'M 49 120 L 143 120 C 143 172 126 208 96 208 C 66 208 49 172 49 120 Z',
      backSvg: `
        <path d="M 144 134 C 176 134 176 186 136 186" fill="none" stroke="rgba(241,245,249,0.72)" stroke-width="7.5" stroke-linecap="round" />
        <path d="M 144 134 C 176 134 176 186 136 186" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="96" cy="222" rx="64" ry="11" fill="rgba(241,245,249,0.14)" stroke="rgba(226,232,240,0.62)" stroke-width="2.2" />
        <ellipse cx="96" cy="220" rx="38" ry="5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" />
        <path d="M 46 118 C 46 176 64 214 96 214 C 128 214 146 176 146 118 Z" fill="rgba(241,245,249,0.1)" />
        <ellipse cx="96" cy="118" rx="50" ry="5.5" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 46 118 C 46 176 64 214 96 214 C 128 214 146 176 146 118" fill="none" stroke="rgba(241,245,249,0.8)" stroke-width="2.5" />
        <path d="M 54 129 Q 96 135 138 129" fill="none" stroke="rgba(52,211,153,0.55)" stroke-width="1.8" stroke-linecap="round" />
        <path d="M 56 140 C 57 170 68 194 82 203" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    goblet: {
      id: 'goblet',
      viewBox: VIEWBOX,
      rimY: 64,
      topY: 66,
      bottomY: 168,
      rimLeft: 54,
      rimRight: 146,
      midWidth: 88,
      innerPath: 'M 57 66 L 143 66 C 148 112 140 164 100 168 C 60 164 52 112 57 66 Z',
      backSvg: `
        <path d="M 54 64 C 48 114 58 168 100 172 C 142 168 152 114 146 64 Z" fill="rgba(226,232,240,0.055)" />
        <path d="M 92 172 L 90 202 Q 100 208 110 202 L 108 172 Z" fill="rgba(226,232,240,0.16)" stroke="rgba(226,232,240,0.62)" stroke-width="1.8" />
        <line x1="100" y1="204" x2="100" y2="233" stroke="rgba(226,232,240,0.64)" stroke-width="7.5" />
        <ellipse cx="100" cy="236" rx="36" ry="7" fill="rgba(226,232,240,0.18)" stroke="rgba(226,232,240,0.66)" stroke-width="2.2" />
        <ellipse cx="100" cy="64" rx="46" ry="5.2" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 54 64 C 48 114 58 168 100 172 C 142 168 152 114 146 64" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.4" />
        <path d="M 63 80 C 61 114 66 144 82 159" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    pilsner: {
      id: 'pilsner',
      viewBox: VIEWBOX,
      rimY: 50,
      topY: 52,
      bottomY: 224,
      rimLeft: 62,
      rimRight: 138,
      midWidth: 60,
      innerPath: 'M 65 52 L 135 52 L 118 224 Q 100 228 82 224 Z',
      backSvg: `
        <path d="M 62 50 L 81 236 Q 100 242 119 236 L 138 50 Z" fill="rgba(226,232,240,0.05)" />
        <ellipse cx="100" cy="238" rx="28" ry="5.5" fill="rgba(226,232,240,0.16)" stroke="rgba(226,232,240,0.62)" stroke-width="2" />
        <ellipse cx="100" cy="50" rx="38" ry="4.5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 82 224 Q 100 228 118 224 L 119 236 Q 100 242 81 236 Z" fill="rgba(226,232,240,0.16)" />
        <path d="M 62 50 L 81 236 Q 100 242 119 236 L 138 50" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.3" />
        <path d="M 70 64 L 84 218" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    weizen_glass: {
      id: 'weizen_glass',
      viewBox: VIEWBOX,
      rimY: 46,
      topY: 48,
      bottomY: 224,
      rimLeft: 60,
      rimRight: 140,
      midWidth: 66,
      innerPath: 'M 63 48 L 137 48 C 144 82 134 114 122 146 C 117 170 120 202 124 224 Q 100 228 76 224 C 80 202 83 170 78 146 C 66 114 56 82 63 48 Z',
      backSvg: `
        <path d="M 60 46 C 53 82 63 114 76 146 C 81 172 78 206 74 236 Q 100 242 126 236 C 122 206 119 172 124 146 C 137 114 147 82 140 46 Z" fill="rgba(226,232,240,0.05)" />
        <ellipse cx="100" cy="46" rx="40" ry="4.8" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 76 224 Q 100 228 124 224 L 126 236 Q 100 242 74 236 Z" fill="rgba(226,232,240,0.18)" />
        <path d="M 60 46 C 53 82 63 114 76 146 C 81 172 78 206 74 236 Q 100 242 126 236 C 122 206 119 172 124 146 C 137 114 147 82 140 46" fill="none" stroke="rgba(226,232,240,0.74)" stroke-width="2.3" />
        <path d="M 67 60 C 64 88 73 118 82 144" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    decanter: {
      id: 'decanter',
      viewBox: VIEWBOX,
      rimY: 54,
      topY: 96,
      bottomY: 224,
      rimLeft: 80,
      rimRight: 120,
      midWidth: 108,
      innerPath: 'M 83 56 L 117 56 L 115 96 L 154 118 L 150 224 Q 100 230 50 224 L 46 118 L 85 96 Z',
      backSvg: `
        <path d="M 78 54 L 83 96 L 43 118 L 48 234 Q 100 242 152 234 L 157 118 L 117 96 L 122 54 Z" fill="rgba(226,232,240,0.06)" />
        <ellipse cx="100" cy="54" rx="22" ry="3.8" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 50 224 Q 100 230 150 224 L 152 234 Q 100 242 48 234 Z" fill="rgba(226,232,240,0.22)" />
        <path d="M 78 54 L 83 96 L 43 118 L 48 234 Q 100 242 152 234 L 157 118 L 117 96 L 122 54" fill="none" stroke="rgba(226,232,240,0.8)" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Kryształowy szlif diamentowy -->
        <g stroke="rgba(255,255,255,0.24)" stroke-width="1.3" fill="none">
          <path d="M 48 124 L 100 144 L 152 124" />
          <path d="M 52 162 L 76 144 L 100 168 L 124 144 L 148 162" />
          <path d="M 54 198 L 76 178 L 100 204 L 124 178 L 146 198" />
          <line x1="100" y1="144" x2="100" y2="222" />
        </g>
        <path d="M 54 128 L 56 216" stroke="rgba(255,255,255,0.3)" stroke-width="3.5" stroke-linecap="round" />
      `
    },

    moscow_boot: {
      id: 'moscow_boot',
      viewBox: VIEWBOX,
      rimY: 54,
      topY: 56,
      bottomY: 228,
      rimLeft: 80,
      rimRight: 142,
      midWidth: 74,
      innerPath: 'M 83 56 L 139 56 L 139 224 Q 112 230 48 226 C 34 222 34 198 54 190 L 83 182 Z',
      backSvg: `
        <path d="M 80 54 L 142 54 L 142 230 Q 114 238 44 232 C 28 228 28 194 52 186 L 80 178 Z" fill="rgba(226,232,240,0.055)" />
        <ellipse cx="111" cy="54" rx="31" ry="4.5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 46 226 Q 112 232 140 224 L 142 230 Q 114 238 44 232 Z" fill="rgba(226,232,240,0.2)" />
        <path d="M 80 54 L 80 178 L 52 186 C 28 194 28 228 44 232 Q 114 238 142 230 L 142 54" fill="none" stroke="rgba(226,232,240,0.78)" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M 89 68 L 89 178" stroke="rgba(255,255,255,0.28)" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 46 198 Q 62 192 78 190" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="2.6" stroke-linecap="round" />
      `
    },

    punch_bowl: {
      id: 'punch_bowl',
      viewBox: VIEWBOX,
      rimY: 94,
      topY: 96,
      bottomY: 202,
      rimLeft: 26,
      rimRight: 174,
      midWidth: 130,
      innerPath: 'M 29 96 L 171 96 C 172 152 146 202 100 202 C 54 202 28 152 29 96 Z',
      backSvg: `
        <path d="M 26 94 C 24 156 52 208 100 208 C 148 208 176 156 174 94 Z" fill="rgba(226,232,240,0.06)" />
        <path d="M 74 206 L 62 234 Q 100 242 138 234 L 126 206 Z" fill="rgba(226,232,240,0.18)" stroke="rgba(226,232,240,0.68)" stroke-width="2.2" />
        <ellipse cx="100" cy="94" rx="74" ry="6.8" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.5" />
      `,
      frontSvg: `
        <path d="M 26 94 C 24 156 52 208 100 208 C 148 208 176 156 174 94" fill="none" stroke="rgba(226,232,240,0.78)" stroke-width="2.6" />
        <!-- Rączka szklanej chochli wystająca z wazy -->
        <path d="M 142 96 L 166 56 Q 174 46 180 54" fill="none" stroke="rgba(226,232,240,0.62)" stroke-width="3.4" stroke-linecap="round" />
        <g stroke="rgba(255,255,255,0.2)" stroke-width="1.4" fill="none">
          <path d="M 38 128 Q 100 144 162 128" />
          <path d="M 48 164 Q 100 180 152 164" />
        </g>
        <path d="M 38 110 C 40 148 54 178 74 192" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3.6" stroke-linecap="round" />
      `
    },

    // --- NOWE KSZTAŁTY BEKOWE (CZĘŚĆ 5 — 8 SZT.) ---
    sloik_musztarda: {
      id: 'sloik_musztarda',
      viewBox: VIEWBOX,
      rimY: 108,
      topY: 110,
      bottomY: 224,
      rimLeft: 62,
      rimRight: 138,
      midWidth: 86,
      innerPath: 'M 64 110 L 136 110 L 136 126 C 146 132 148 140 148 152 L 148 214 C 148 221 140 224 130 224 L 70 224 C 60 224 52 221 52 214 L 52 152 C 52 140 54 132 64 126 Z',
      backSvg: `
        <path d="M 62 108 L 138 108 L 138 126 C 148 132 151 140 151 152 L 151 218 C 151 227 142 232 130 232 L 70 232 C 58 232 49 227 49 218 L 49 152 C 49 140 52 132 62 126 Z" fill="rgba(226,232,240,0.06)" />
        <ellipse cx="100" cy="108" rx="38" ry="4.5" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4" />
      `,
      frontSvg: `
        <path d="M 62 108 L 62 126 C 52 132 49 140 49 152 L 49 218 C 49 227 58 232 70 232 L 130 232 C 142 232 151 227 151 218 L 151 152 C 151 140 148 132 138 126 L 138 108" fill="none" stroke="rgba(226,232,240,0.78)" stroke-width="2.4" />
        <g stroke="rgba(226,232,240,0.62)" stroke-width="2" stroke-linecap="round">
          <line x1="60" y1="114" x2="140" y2="112" />
          <line x1="60" y1="120" x2="140" y2="118" />
        </g>
        <!-- Resztka etykiety po musztardzie sarepskiej -->
        <g transform="rotate(2.5 100 182)" opacity="0.72">
          <rect x="64" y="160" width="72" height="36" rx="4" fill="rgba(234,179,8,0.24)" stroke="#facc15" stroke-width="1.3" />
          <rect x="64" y="160" width="72" height="9" rx="2" fill="rgba(185,28,28,0.48)" />
          <line x1="74" y1="178" x2="126" y2="178" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" />
          <line x1="82" y1="186" x2="118" y2="186" stroke="rgba(254,240,138,0.62)" stroke-width="1.5" stroke-linecap="round" />
        </g>
        <path d="M 58 148 L 58 214" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    wydech: {
      id: 'wydech',
      viewBox: VIEWBOX,
      rimY: 66,
      topY: 68,
      bottomY: 218,
      rimLeft: 66,
      rimRight: 134,
      midWidth: 62,
      innerPath: 'M 69 68 L 131 68 L 131 218 Q 100 222 69 218 Z',
      backSvg: `
        <!-- Uchwyty wieszaka tłumika -->
        <path d="M 134 128 L 160 128 L 160 144" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 66 66 L 134 66 L 134 224 L 66 224 Z" fill="rgba(148,163,184,0.22)" />
        <ellipse cx="100" cy="66" rx="34" ry="5" fill="rgba(30,41,59,0.55)" stroke="#cbd5e1" stroke-width="2.4" />
      `,
      frontSvg: `
        <!-- Korpus rury wydechowej ze stali (półprzezroczysty, żeby było widać zawartość) -->
        <path d="M 66 66 L 66 224 L 134 224 L 134 66" fill="none" stroke="#cbd5e1" stroke-width="3.2" stroke-linejoin="round" />
        <!-- Okopcenie i przebarwienie termiczne u góry -->
        <rect x="67" y="68" width="66" height="16" fill="rgba(15,23,42,0.34)" />
        <!-- Zaspawane dno: gruba płyta + surowy, nierówny spaw elektrodowy -->
        <rect x="61" y="223" width="78" height="10" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1.8" />
        <g fill="#94a3b8" stroke="#334155" stroke-width="1">
          <circle cx="68" cy="222" r="4.2" /><circle cx="77" cy="223" r="4.6" />
          <circle cx="87" cy="222" r="4.4" /><circle cx="97" cy="223" r="4.8" />
          <circle cx="107" cy="222" r="4.3" /><circle cx="117" cy="223" r="4.6" />
          <circle cx="127" cy="222" r="4.4" /><circle cx="133" cy="223" r="3.8" />
        </g>
        <!-- Plamki rdzy i metaliczny refleks -->
        <ellipse cx="122" cy="182" rx="6" ry="12" fill="rgba(154,52,18,0.32)" />
        <path d="M 76 80 L 76 212" stroke="rgba(255,255,255,0.32)" stroke-width="4" stroke-linecap="round" />
      `
    },

    termos_budowlany: {
      id: 'termos_budowlany',
      viewBox: VIEWBOX,
      rimY: 64,
      topY: 76,
      bottomY: 226,
      rimLeft: 70,
      rimRight: 130,
      midWidth: 74,
      innerPath: 'M 72 66 L 128 66 L 128 84 L 138 96 L 138 226 L 62 226 L 62 96 L 72 84 Z',
      backSvg: `
        <!-- Czarny boczny uchwyt roboczy -->
        <path d="M 140 112 L 166 112 L 166 204 L 140 204" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 140 112 L 166 112 L 166 204 L 140 204" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 70 64 L 130 64 L 130 84 L 140 96 L 140 232 L 60 232 L 60 96 L 70 84 Z" fill="rgba(249,115,22,0.22)" />
        <ellipse cx="100" cy="64" rx="30" ry="4.2" fill="none" stroke="#cbd5e1" stroke-width="2" />
      `,
      frontSvg: `
        <!-- Stalowy kołnierz u góry -->
        <rect x="68" y="64" width="64" height="18" rx="3" fill="rgba(148,163,184,0.38)" stroke="#cbd5e1" stroke-width="2" />
        <path d="M 70 82 L 60 96 L 60 232 L 140 232 L 140 96 L 130 82" fill="none" stroke="#f97316" stroke-width="3" stroke-linejoin="round" />
        <!-- Gumowe pierścienie ochronne -->
        <rect x="57" y="102" width="86" height="10" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1.4" />
        <rect x="57" y="218" width="86" height="16" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.4" />
        <path d="M 69 118 L 69 212" stroke="rgba(255,255,255,0.24)" stroke-width="3.4" stroke-linecap="round" />
      `
    },

    kalosz: {
      id: 'kalosz',
      viewBox: VIEWBOX,
      rimY: 56,
      topY: 58,
      bottomY: 222,
      rimLeft: 80,
      rimRight: 144,
      midWidth: 76,
      innerPath: 'M 83 58 L 141 58 L 141 220 Q 108 224 44 220 C 34 214 36 194 56 186 L 83 178 Z',
      backSvg: `
        <path d="M 80 56 L 144 56 L 144 224 Q 110 228 40 224 C 28 218 30 190 54 182 L 80 174 Z" fill="rgba(21,128,61,0.28)" />
        <ellipse cx="112" cy="56" rx="32" ry="4.5" fill="rgba(21,128,61,0.22)" stroke="#4ade80" stroke-width="1.8" />
      `,
      frontSvg: `
        <path d="M 80 56 L 80 174 L 54 182 C 30 190 28 218 40 224 L 144 224 L 144 56" fill="none" stroke="#22c55e" stroke-width="3" stroke-linejoin="round" />
        <!-- Gruby gumowy bieżnik i obcas -->
        <path d="M 36 224 L 146 224 L 146 238 L 114 238 L 110 233 L 36 233 Z" fill="#1e293b" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round" />
        <g stroke="#94a3b8" stroke-width="1.5">
          <line x1="48" y1="233" x2="48" y2="237" /><line x1="62" y1="233" x2="62" y2="237" />
          <line x1="76" y1="233" x2="76" y2="237" /><line x1="90" y1="233" x2="90" y2="237" />
        </g>
        <!-- Pasek wzmocnienia u góry cholewki i na nosku -->
        <path d="M 80 68 Q 112 73 144 68" fill="none" stroke="#86efac" stroke-width="2" />
        <path d="M 88 78 L 88 176" stroke="rgba(255,255,255,0.24)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    kask_budowlany: {
      id: 'kask_budowlany',
      viewBox: VIEWBOX,
      rimY: 112,
      topY: 114,
      bottomY: 222,
      rimLeft: 38,
      rimRight: 162,
      midWidth: 114,
      innerPath: 'M 41 114 L 159 114 C 159 178 138 222 100 222 C 62 222 41 178 41 114 Z',
      backSvg: `
        <path d="M 38 112 C 38 182 60 228 100 228 C 140 228 162 182 162 112 Z" fill="rgba(250,204,21,0.22)" />
        <ellipse cx="100" cy="112" rx="62" ry="6" fill="rgba(250,204,21,0.14)" stroke="#fde047" stroke-width="1.8" />
      `,
      frontSvg: `
        <!-- Odwrócony daszek kasku BHP wystający w lewo -->
        <path d="M 16 112 Q 26 106 38 112 L 166 112 Q 172 115 166 119 L 36 119 Q 22 121 16 112 Z" fill="#eab308" stroke="#fef08a" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M 38 116 C 38 184 60 228 100 228 C 140 228 162 184 162 116" fill="none" stroke="#facc15" stroke-width="3.2" />
        <!-- Charakterystyczne żebra usztywniające kask -->
        <g fill="none" stroke="rgba(254,240,138,0.58)" stroke-width="2.2" stroke-linecap="round">
          <path d="M 100 120 L 100 225" />
          <path d="M 70 122 C 72 172 80 206 94 224" />
          <path d="M 130 122 C 128 172 120 206 106 224" />
        </g>
        <path d="M 52 132 C 54 168 64 196 80 212" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="3.2" stroke-linecap="round" />
      `
    },

    kanister: {
      id: 'kanister',
      viewBox: VIEWBOX,
      rimY: 62,
      topY: 94,
      bottomY: 228,
      rimLeft: 56,
      rimRight: 92,
      midWidth: 108,
      innerPath: 'M 60 64 L 88 64 L 88 92 L 154 96 L 154 226 C 154 230 148 232 140 232 L 54 232 C 46 232 42 230 42 226 L 42 104 L 60 92 Z',
      backSvg: `
        <!-- Górna rączka kanistra po prawej -->
        <path d="M 96 92 L 96 72 C 96 66 102 64 110 64 L 144 64 C 152 64 156 70 156 78 L 156 98" fill="none" stroke="#dc2626" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" />
        <path d="M 96 92 L 96 72 C 96 66 102 64 110 64 L 144 64 C 152 64 156 70 156 78 L 156 98" fill="none" stroke="#f87171" stroke-width="2.2" stroke-linejoin="round" opacity="0.65" />
        <!-- Czerwony półprzezroczysty zbiornik 5L -->
        <path d="M 56 62 L 92 62 L 92 92 L 158 96 L 158 228 C 158 234 150 236 140 236 L 54 236 C 44 236 38 234 38 228 L 38 104 L 56 92 Z" fill="rgba(220,38,38,0.22)" />
        <ellipse cx="74" cy="62" rx="18" ry="3.5" fill="none" stroke="#fca5a5" stroke-width="1.6" />
      `,
      frontSvg: `
        <path d="M 56 62 L 56 92 L 38 104 L 38 228 C 38 234 44 236 54 236 L 140 236 C 150 236 158 234 158 228 L 158 96 L 92 92 L 92 62" fill="none" stroke="#ef4444" stroke-width="3" stroke-linejoin="round" />
        <!-- Gwint na wlewie -->
        <g stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round">
          <line x1="54" y1="68" x2="94" y2="66" />
          <line x1="54" y1="75" x2="94" y2="73" />
        </g>
        <!-- Charakterystyczne przetłoczenie w kształcie X na boku kanistra -->
        <g stroke="rgba(254,202,202,0.45)" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="52" y="114" width="92" height="104" rx="10" />
          <line x1="60" y1="124" x2="136" y2="208" />
          <line x1="136" y1="124" x2="60" y2="208" />
        </g>
        <text x="86" y="170" fill="rgba(254,226,226,0.72)" font-size="11" font-weight="800" font-family="Inter, sans-serif">5L</text>
      `
    },

    kubik: {
      id: 'kubik',
      viewBox: VIEWBOX,
      rimY: 66,
      topY: 82,
      bottomY: 208,
      rimLeft: 76,
      rimRight: 124,
      midWidth: 118,
      innerPath: 'M 78 68 L 122 68 L 122 82 L 160 82 L 160 208 L 40 208 L 40 82 L 78 82 Z',
      backSvg: `
        <!-- Drewniana europaleta pod kubikiem -->
        <rect x="30" y="214" width="140" height="8" rx="1.5" fill="#92400e" stroke="#d97706" stroke-width="1.3" />
        <rect x="34" y="222" width="22" height="14" rx="1" fill="#78350f" stroke="#b45309" stroke-width="1.2" />
        <rect x="89" y="222" width="22" height="14" rx="1" fill="#78350f" stroke="#b45309" stroke-width="1.2" />
        <rect x="144" y="222" width="22" height="14" rx="1" fill="#78350f" stroke="#b45309" stroke-width="1.2" />
        <rect x="30" y="236" width="140" height="5" rx="1" fill="#92400e" />
        <!-- Biały półprzezroczysty zbiornik IBC 1000L -->
        <rect x="38" y="80" width="124" height="132" rx="10" fill="rgba(241,245,249,0.12)" />
        <rect x="76" y="66" width="48" height="16" rx="3" fill="rgba(220,38,38,0.34)" stroke="#ef4444" stroke-width="1.8" />
      `,
      frontSvg: `
        <rect x="38" y="80" width="124" height="132" rx="10" fill="none" stroke="rgba(241,245,249,0.74)" stroke-width="2.2" />
        <!-- Stalowa kratownica (klatka IBC) -->
        <g stroke="#cbd5e1" stroke-width="2.3" fill="none">
          <rect x="34" y="78" width="132" height="136" rx="4" />
          <line x1="34" y1="112" x2="166" y2="112" />
          <line x1="34" y1="146" x2="166" y2="146" />
          <line x1="34" y1="180" x2="166" y2="180" />
          <line x1="67" y1="78" x2="67" y2="214" />
          <line x1="100" y1="78" x2="100" y2="214" />
          <line x1="133" y1="78" x2="133" y2="214" />
        </g>
        <!-- Tabliczka 1000L + dolny zawór spustowy -->
        <rect x="70" y="86" width="60" height="20" rx="2" fill="rgba(15,23,42,0.82)" stroke="#94a3b8" stroke-width="1.2" />
        <text x="79" y="100" fill="#38bdf8" font-size="10.5" font-weight="800" font-family="Inter, sans-serif">1000 L</text>
        <rect x="92" y="196" width="16" height="14" rx="2" fill="#334155" stroke="#e2e8f0" stroke-width="1.4" />
        <line x1="108" y1="201" x2="120" y2="195" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />
      `
    },

    basen: {
      id: 'basen',
      viewBox: VIEWBOX,
      rimY: 122,
      topY: 126,
      bottomY: 222,
      rimLeft: 24,
      rimRight: 176,
      midWidth: 146,
      innerPath: 'M 26 126 L 174 126 L 178 218 Q 100 232 22 218 Z',
      backSvg: `
        <!-- Nogi drabinki wchodzące do środka basenu -->
        <g stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M 152 154 L 152 96 C 152 84 176 84 176 96 L 184 228" />
          <path d="M 162 154 L 162 100 C 162 90 184 90 184 102 L 192 228" />
        </g>
        <!-- Tylny kształt niecki basenu ogrodowego -->
        <path d="M 22 126 L 18 220 Q 100 236 182 220 L 178 126 Z" fill="rgba(14,165,233,0.18)" />
        <ellipse cx="100" cy="122" rx="78" ry="10" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" stroke-width="2" />
      `,
      frontSvg: `
        <!-- Ścianka basenu ze słupkami stelaża -->
        <path d="M 22 126 L 18 220 Q 100 236 182 220 L 178 126" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linejoin="round" />
        <g stroke="rgba(224,242,254,0.62)" stroke-width="2.4" stroke-linecap="round">
          <line x1="38" y1="132" x2="36" y2="222" />
          <line x1="70" y1="135" x2="69" y2="227" />
          <line x1="100" y1="136" x2="100" y2="229" />
          <line x1="130" y1="135" x2="131" y2="227" />
          <line x1="162" y1="132" x2="164" y2="222" />
        </g>
        <!-- Dmuchany górny kołnierz basenu -->
        <path d="M 18 122 Q 100 138 182 122" fill="none" stroke="#e0f2fe" stroke-width="8.5" stroke-linecap="round" opacity="0.88" />
        <path d="M 18 122 Q 100 138 182 122" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" />
        <!-- Zewnętrzne stopnie drabinki po prawej -->
        <g stroke="#e2e8f0" stroke-width="3" stroke-linecap="round">
          <line x1="176" y1="146" x2="186" y2="146" />
          <line x1="178" y1="172" x2="188" y2="172" />
          <line x1="181" y1="198" x2="191" y2="198" />
        </g>
        <text x="82" y="218" fill="rgba(224,242,254,0.68)" font-size="8.5" font-weight="800" font-family="Inter, sans-serif">5000 L</text>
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
   // --- POMOCNIKI RYSOWANIA DODATKÓW (98 ELEMENTÓW SVG) ---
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

    if (id === 'smar_rim') {
      const drips = [];
      for (let i = 1; i < 6; i++) {
        const px = x1 + (span * i) / 6;
        const dh = 4 + (i % 3) * 3.5;
        drips.push(`<path d="M ${(px - 2).toFixed(1)} ${y} L ${(px - 1).toFixed(1)} ${(y + dh).toFixed(1)} Q ${px.toFixed(1)} ${(y + dh + 2.5).toFixed(1)} ${(px + 1.5).toFixed(1)} ${(y + dh).toFixed(1)} L ${(px + 2.5).toFixed(1)} ${y} Z" fill="#0f172a" />`);
      }
      return `
        <g>
          <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#1e293b" stroke-width="5.2" stroke-linecap="round" />
          ${drips.join('')}
          <line x1="${x1 + 6}" y1="${y - 1}" x2="${x2 - 6}" y2="${y - 1}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="6 9" opacity="0.65" />
        </g>
      `;
    }

    for (let i = 0; i <= n; i++) {
      const px = x1 + (span * i) / n;
      const dy = (i % 3) * 1.5 - 0.6;
      const r = 1.4 + (i % 2) * 0.9;
      let fillCol = i % 2 === 0 ? c1 : c2;
      if (id === 'vegeta_rim') {
        fillCol = i % 4 === 0 ? '#16a34a' : (i % 4 === 1 ? '#ea580c' : '#facc15');
      } else if (id === 'popiol_rim') {
        fillCol = i % 3 === 0 ? '#334155' : (i % 3 === 1 ? '#94a3b8' : '#64748b');
      } else if (id === 'rdza_rim') {
        fillCol = i % 3 === 0 ? '#7c2d12' : (i % 3 === 1 ? '#ea580c' : '#b45309');
      } else if (id === 'cukier_puder_rim') {
        fillCol = i % 2 === 0 ? '#ffffff' : '#f1f5f9';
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
      // 0A. NOWE DEDYKOWANE DODATKI Z CZĘŚCI 5 (20 SZT.)
      // =================================================================

      // KLUCZ PŁASKI 10 MM (MIESZADEŁKO)
      if (id === 'klucz_10') {
        const xBot = cx - w * 0.2;
        const xTop = cx + w * 0.14;
        out.inside += `
          <line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 12).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}"
            stroke="#94a3b8" stroke-width="7.2" stroke-linecap="round" opacity="0.9" />
          <line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 12).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}"
            stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" opacity="0.65" />
        `;
        out.top += `
          <g>
            <line x1="${xTop.toFixed(1)}" y1="${(s.rimY + 3).toFixed(1)}" x2="${(xTop + 14).toFixed(1)}" y2="${(s.rimY - 30).toFixed(1)}"
              stroke="#94a3b8" stroke-width="7.4" stroke-linecap="round" />
            <line x1="${xTop.toFixed(1)}" y1="${(s.rimY + 3).toFixed(1)}" x2="${(xTop + 14).toFixed(1)}" y2="${(s.rimY - 30).toFixed(1)}"
              stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
            <!-- Otwarta szczęka klucza płaskiego u góry -->
            <g transform="translate(${(xTop + 16).toFixed(1)} ${(s.rimY - 34).toFixed(1)}) rotate(25)">
              <path d="M -9 -10 C -11 -2 -6 8 0 8 C 6 8 11 -2 9 -10 L 5 -10 L 5 -1 L -5 -1 L -5 -10 Z"
                fill="#cbd5e1" stroke="#475569" stroke-width="1.4" stroke-linejoin="round" />
            </g>
          </g>
        `;
        return;
      }

      // ŚRUBA M12 Z NAKRĘTKĄ (W ŚRODKU SZKLANKI)
      if (id === 'sruba_m12') {
        const bx = cx + w * 0.1;
        const by = Math.min(s.bottomY - 18, Math.max(surfY + 26, (surfY + s.bottomY) * 0.58));
        out.inside += `
          <g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(-28)">
            <!-- Trzpień z gwintem -->
            <rect x="-14" y="-4" width="28" height="8" rx="1.5" fill="#94a3b8" stroke="#334155" stroke-width="1.2" />
            <g stroke="#475569" stroke-width="1.1">
              <line x1="-8" y1="-4" x2="-6" y2="4" /><line x1="-3" y1="-4" x2="-1" y2="4" />
              <line x1="2" y1="-4" x2="4" y2="4" /><line x1="7" y1="-4" x2="9" y2="4" />
            </g>
            <!-- Łeb sześciokątny -->
            <rect x="-22" y="-7.5" width="9" height="15" rx="1.8" fill="#cbd5e1" stroke="#334155" stroke-width="1.3" />
            <line x1="-22" y1="-2.5" x2="-13" y2="-2.5" stroke="#475569" stroke-width="1" />
            <line x1="-22" y1="2.5" x2="-13" y2="2.5" stroke="#475569" stroke-width="1" />
            <!-- Nakrętka M12 -->
            <rect x="3" y="-7" width="8" height="14" rx="1.5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3" />
            <line x1="3" y1="-2" x2="11" y2="-2" stroke="#475569" stroke-width="1" />
            <line x1="3" y1="2" x2="11" y2="2" stroke="#475569" stroke-width="1" />
          </g>
        `;
        return;
      }

      // SPALONA ZAPAŁKA
      if (id === 'zapalka') {
        const x = s.rimLeft + 18;
        const y = s.rimY - 3;
        out.top += `
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-26)">
            <path class="mb-steam" d="M 16 -4 Q 20 -13 14 -20" fill="none" stroke="rgba(203,213,225,0.48)" stroke-width="1.3" stroke-linecap="round" />
            <rect x="-22" y="-2" width="32" height="4" rx="0.8" fill="#eab308" stroke="#92400e" stroke-width="0.9" />
            <path d="M 6 -2.2 L 15 -2.6 L 17 0 L 15 2.6 L 6 2.2 Z" fill="#1e293b" />
            <ellipse cx="16" cy="0" rx="4.2" ry="3.2" fill="#0f172a" stroke="#475569" stroke-width="0.9" />
            <circle cx="15" cy="-0.8" r="1.1" fill="#f97316" opacity="0.8" />
          </g>
        `;
        return;
      }

      // KOSTKA ROSOŁOWA NA POWIERZCHNI
      if (id === 'kostka_rosolowa') {
        const sy = surfY + 1;
        out.surface += `
          <g transform="translate(${(cx - 4).toFixed(1)} ${sy.toFixed(1)}) rotate(-9)">
            <rect x="-10" y="-6.5" width="20" height="13" rx="2.2" fill="#ca8a04" stroke="#854d0e" stroke-width="1.3" />
            <rect x="-8" y="-4.5" width="16" height="9" rx="1.2" fill="#eab308" opacity="0.55" />
            <g fill="#15803d" opacity="0.8">
              <circle cx="-4" cy="-1" r="1" /><circle cx="3" cy="2" r="1.1" /><circle cx="5" cy="-2" r="0.9" /><circle cx="-1" cy="3" r="0.9" />
            </g>
          </g>
        `;
        return;
      }

      // PARÓWKA JAKO MIESZADEŁKO
      if (id === 'parowka') {
        const xBot = cx - w * 0.22;
        const xTop = cx + w * 0.14;
        out.inside += `
          <line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 10).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}"
            stroke="#f87171" stroke-width="10.5" stroke-linecap="round" opacity="0.92" />
          <line x1="${(xBot - 2).toFixed(1)}" y1="${(s.bottomY - 12).toFixed(1)}" x2="${(xTop - 2).toFixed(1)}" y2="${s.rimY}"
            stroke="#fecaca" stroke-width="2.4" stroke-linecap="round" opacity="0.55" />
        `;
        out.top += `
          <g>
            <line x1="${xTop.toFixed(1)}" y1="${(s.rimY + 3).toFixed(1)}" x2="${(xTop + 14).toFixed(1)}" y2="${(s.rimY - 36).toFixed(1)}"
              stroke="#ef4444" stroke-width="11.2" stroke-linecap="round" />
            <line x1="${xTop.toFixed(1)}" y1="${(s.rimY + 3).toFixed(1)}" x2="${(xTop + 14).toFixed(1)}" y2="${(s.rimY - 36).toFixed(1)}"
              stroke="#f87171" stroke-width="9.4" stroke-linecap="round" />
            <line x1="${(xTop - 1.5).toFixed(1)}" y1="${s.rimY}" x2="${(xTop + 11.5).toFixed(1)}" y2="${(s.rimY - 34).toFixed(1)}"
              stroke="#fee2e2" stroke-width="2.2" stroke-linecap="round" opacity="0.68" />
          </g>
        `;
        return;
      }

      // GUMOWA KACZUSZKA PŁYWAJĄCA NA POWIERZCHNI
      if (id === 'kaczuszka') {
        const dx = cx - 8;
        const dy = surfY - 2;
        out.top += `
          <g transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)})">
            <!-- Korpus kaczuszki -->
            <path d="M -14 2 C -15 -4 -9 -6 -3 -4 C 1 -3 5 -4 10 -6 C 14 -2 13 6 7 8 L -9 8 C -13 8 -14 5 -14 2 Z"
              fill="#facc15" stroke="#ca8a04" stroke-width="1.2" />
            <!-- Skrzydełko -->
            <path d="M -5 1 Q 2 -1 6 2 Q 1 5 -5 3 Z" fill="#fde047" stroke="#ca8a04" stroke-width="0.9" />
            <!-- Główka i dzióbek -->
            <circle cx="-7" cy="-9" r="6.8" fill="#facc15" stroke="#ca8a04" stroke-width="1.2" />
            <path d="M -13 -9 L -19 -7.5 L -13 -6 Z" fill="#f97316" stroke="#c2410c" stroke-width="0.9" stroke-linejoin="round" />
            <circle cx="-9.5" cy="-10.5" r="1.2" fill="#111827" />
            <circle cx="-9.8" cy="-10.8" r="0.4" fill="#ffffff" />
          </g>
        `;
        return;
      }

      // DMUCHANE KOŁO RATUNKOWE NA POWIERZCHNI
      if (id === 'kolo_ratunkowe') {
        const rx = cx + 16;
        const ry = surfY + 1;
        out.top += `
          <g transform="translate(${rx.toFixed(1)} ${ry.toFixed(1)})">
            <ellipse cx="0" cy="0" rx="18" ry="8.5" fill="none" stroke="#f8fafc" stroke-width="6.5" />
            <ellipse cx="0" cy="0" rx="18" ry="8.5" fill="none" stroke="#ef4444" stroke-width="6.5" stroke-dasharray="10 11" />
            <ellipse cx="0" cy="0" rx="18" ry="8.5" fill="none" stroke="rgba(15,23,42,0.35)" stroke-width="1" />
          </g>
        `;
        return;
      }

      // NADMUCHANA RĘKAWICZKA WARSZTATOWA (JAK PARASOLKA)
      if (id === 'gumowa_rekawiczka') {
        const x = s.rimLeft + 18;
        const y = s.rimY - 12;
        out.top += `
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-16)">
            <line x1="0" y1="-2" x2="0" y2="26" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round" />
            <!-- Nadmuchana dłoń nitrylowa -->
            <path d="M -8 2 L -11 -12 C -12 -18 -7 -19 -6 -13 L -5 -22 C -5 -28 0 -28 0 -21 L 1 -24 C 1 -30 6 -30 6 -23 L 7 -20 C 8 -25 12 -24 11 -17 L 10 -6 L 15 -10 C 18 -12 20 -8 16 -4 L 8 3 Z"
              fill="#0ea5e9" stroke="#bae6fd" stroke-width="1.4" stroke-linejoin="round" />
            <rect x="-8" y="1" width="16" height="4" rx="2" fill="#0284c7" stroke="#bae6fd" stroke-width="1" />
          </g>
        `;
        return;
      }

      // PIANKI MARSHMALLOW
      if (id === 'marshmallow') {
        const sy = Math.min(s.rimY + 4, surfY);
        out.top += `
          <g>
            <g transform="translate(${(cx - 14).toFixed(1)} ${(sy - 2).toFixed(1)}) rotate(-14)">
              <rect x="-7" y="-5" width="14" height="10" rx="3.5" fill="#fffdf7" stroke="#e2e8f0" stroke-width="1.1" />
            </g>
            <g transform="translate(${(cx + 2).toFixed(1)} ${(sy - 4).toFixed(1)}) rotate(10)">
              <rect x="-7.5" y="-5.5" width="15" height="11" rx="3.5" fill="#fce7f3" stroke="#fbcfe8" stroke-width="1.1" />
            </g>
            <g transform="translate(${(cx + 15).toFixed(1)} ${(sy - 1).toFixed(1)}) rotate(-8)">
              <rect x="-6.5" y="-4.8" width="13" height="9.6" rx="3.2" fill="#fffdf7" stroke="#e2e8f0" stroke-width="1.1" />
            </g>
          </g>
        `;
        return;
      }

      // CYTRYNA W CUKRZE I KAWIE (NIKOLASZKA)
      if (id === 'cytryna_w_cukrze') {
        const x = s.rimRight - 4;
        const y = s.rimY - 2;
        hasTopCitrus.add('right');
        out.top += `
          <g>
            ${drawCitrusWheel(x, y, 16, '#eab308', '#fef08a')}
            <!-- Pół plasterka w cukrze, pół w mielonej kawie -->
            <path d="M ${x} ${y - 12} A 12 12 0 0 0 ${x} ${y + 12} Z" fill="rgba(255,255,255,0.62)" />
            <path d="M ${x} ${y - 12} A 12 12 0 0 1 ${x} ${y + 12} Z" fill="rgba(69,26,3,0.68)" />
            <g fill="#29150b">
              <circle cx="${x + 4}" cy="${y - 4}" r="1.2" /><circle cx="${x + 7}" cy="${y + 2}" r="1.1" /><circle cx="${x + 3}" cy="${y + 6}" r="1.2" />
            </g>
          </g>
        `;
        return;
      }

      // LIŚĆ LAUROWY
      if (id === 'lisc_laurowy') {
        const y0 = Math.min(s.bottomY - 20, surfY + 14);
        out.inside += `
          <g transform="translate(${(cx + 4).toFixed(1)} ${y0.toFixed(1)}) rotate(38)" opacity="0.92">
            <path d="M -18 0 C -10 -8 10 -8 18 0 C 10 8 -10 8 -18 0 Z" fill="#4d7c0f" stroke="#365314" stroke-width="1.3" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="#a3e635" stroke-width="1.1" />
          </g>
        `;
        return;
      }

      // PALUSZKI SŁONE ZAMIAST SŁOMKI
      if (id === 'paluszki_slone') {
        const xTop = cx + w * 0.14;
        const xBot = cx - w * 0.18;
        out.inside += `
          <line x1="${xBot.toFixed(1)}" y1="${(s.bottomY - 12).toFixed(1)}" x2="${xTop.toFixed(1)}" y2="${s.rimY}" stroke="#b45309" stroke-width="3.6" stroke-linecap="round" />
          <line x1="${(xBot + 9).toFixed(1)}" y1="${(s.bottomY - 10).toFixed(1)}" x2="${(xTop + 6).toFixed(1)}" y2="${s.rimY}" stroke="#d97706" stroke-width="3.4" stroke-linecap="round" />
        `;
        out.top += `
          <g>
            <line x1="${xTop.toFixed(1)}" y1="${(s.rimY + 2).toFixed(1)}" x2="${(xTop + 11).toFixed(1)}" y2="${(s.rimY - 38).toFixed(1)}" stroke="#b45309" stroke-width="3.8" stroke-linecap="round" />
            <line x1="${(xTop + 6).toFixed(1)}" y1="${(s.rimY + 2).toFixed(1)}" x2="${(xTop + 21).toFixed(1)}" y2="${(s.rimY - 34).toFixed(1)}" stroke="#d97706" stroke-width="3.6" stroke-linecap="round" />
            <!-- Kryształki soli -->
            <g fill="#f8fafc">
              <circle cx="${(xTop + 4).toFixed(1)}" cy="${(s.rimY - 14).toFixed(1)}" r="1.1" />
              <circle cx="${(xTop + 9).toFixed(1)}" cy="${(s.rimY - 28).toFixed(1)}" r="1.1" />
              <circle cx="${(xTop + 14).toFixed(1)}" cy="${(s.rimY - 16).toFixed(1)}" r="1.1" />
              <circle cx="${(xTop + 19).toFixed(1)}" cy="${(s.rimY - 26).toFixed(1)}" r="1" />
            </g>
          </g>
        `;
        return;
      }

      // CHIPSY SOLONE NA KRAWĘDZI
      if (id === 'chipsy_solone') {
        const x = s.rimRight - 8;
        const y = s.rimY - 6;
        out.top += `
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
            <path d="M -14 4 Q -6 -10 8 -6 Q 16 0 10 10 Q -2 12 -14 4 Z" fill="#eab308" stroke="#a16207" stroke-width="1.4" />
            <path d="M -8 -2 Q 2 -14 14 -8 Q 18 2 6 8 Q -4 6 -8 -2 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.3" />
            <circle cx="2" cy="-3" r="1.1" fill="#ffffff" /><circle cx="8" cy="1" r="1" fill="#ffffff" />
          </g>
        `;
        return;
      }

      // PLASTER SUROWEJ CEBULI
      if (id === 'cebula_plaster') {
        const x = s.rimLeft + 6;
        const y = s.rimY - 3;
        out.top += `
          <g>
            <circle cx="${x}" cy="${y}" r="15" fill="#f8fafc" stroke="#9333ea" stroke-width="2.4" />
            <circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#c084fc" stroke-width="1.6" />
            <circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#a855f7" stroke-width="1.4" />
            <circle cx="${x}" cy="${y}" r="3.2" fill="#e9d5ff" />
          </g>
        `;
        return;
      }

      // ŚLEDZIK NA WYKAŁACZCE
      if (id === 'sledzik') {
        const x = cx + 8;
        const y = s.rimY - 4;
        out.top += `
          <g>
            <line x1="${(x - 18).toFixed(1)}" y1="${(y + 20).toFixed(1)}" x2="${(x + 22).toFixed(1)}" y2="${(y - 22).toFixed(1)}" stroke="#fde68a" stroke-width="1.9" stroke-linecap="round" />
            <!-- Zawinięty koreczek ze śledzia + biały krążek cebuli -->
            <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-38)">
              <ellipse cx="0" cy="0" rx="13" ry="8.5" fill="#94a3b8" stroke="#475569" stroke-width="1.4" />
              <path d="M -8 -2 Q 0 5 8 -2" fill="none" stroke="#e2e8f0" stroke-width="2.6" stroke-linecap="round" />
              <circle cx="0" cy="-1" r="3.4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
            </g>
          </g>
        `;
        return;
      }

      // OGÓREK MAŁOSOLNY NA SZPADCE
      if (id === 'ogorek_malosolny') {
        const x = cx + 10;
        const y = s.rimY - 4;
        out.top += `
          <g>
            <line x1="${(x - 18).toFixed(1)}" y1="${(y + 20).toFixed(1)}" x2="${(x + 22).toFixed(1)}" y2="${(y - 22).toFixed(1)}" stroke="#fde68a" stroke-width="1.9" stroke-linecap="round" />
            <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-38)">
              <rect x="-15" y="-6.5" width="30" height="13" rx="6.5" fill="#65a30d" stroke="#3f6212" stroke-width="1.4" />
              <rect x="-11" y="-4" width="22" height="5" rx="2.5" fill="#bef264" opacity="0.55" />
              <circle cx="-6" cy="2" r="1.2" fill="#d9f99d" /><circle cx="4" cy="2" r="1.2" fill="#d9f99d" />
            </g>
          </g>
        `;
        return;
      }

      // KOREK OD SZAMPANA NA POWIERZCHNI
      if (id === 'korek_szampan') {
        const sy = surfY - 2;
        out.top += `
          <g transform="translate(${(cx + 8).toFixed(1)} ${sy.toFixed(1)}) rotate(22)">
            <path d="M -6 0 L -4 11 Q 0 13 4 11 L 6 0 Z" fill="#b45309" stroke="#78350f" stroke-width="1.1" />
            <ellipse cx="0" cy="-2" rx="8.5" ry="5.5" fill="#d97706" stroke="#78350f" stroke-width="1.2" />
            <path d="M -5 -3 Q 0 -6 5 -3" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.7" />
          </g>
        `;
        return;
      }

      // =================================================================
      // 0B. DEDYKOWANE DODATKI BEKOWE I SPECJALNE Z CZĘŚCI 3 i 4
      // =================================================================

      // CYGARO POŁOŻONE NA SZKLANCE
      if (id === 'cygaro') {
        const y = s.rimY - 6;
        const xLeft = cx - 44;
        out.top += `
          <g transform="rotate(-4 ${cx} ${y})">
            <g fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="1.8" stroke-linecap="round">
              <path class="mb-steam" d="M ${(xLeft + 88).toFixed(1)} ${(y - 6).toFixed(1)} Q ${(xLeft + 94).toFixed(1)} ${(y - 16).toFixed(1)} ${(xLeft + 86).toFixed(1)} ${(y - 26).toFixed(1)} T ${(xLeft + 91).toFixed(1)} ${(y - 40).toFixed(1)}" />
              <path class="mb-steam" style="animation-delay:-1.2s;" d="M ${(xLeft + 92).toFixed(1)} ${(y - 4).toFixed(1)} Q ${(xLeft + 99).toFixed(1)} ${(y - 14).toFixed(1)} ${(xLeft + 92).toFixed(1)} ${(y - 23).toFixed(1)}" />
            </g>
            <rect x="${xLeft.toFixed(1)}" y="${(y - 5.5).toFixed(1)}" width="78" height="11" rx="5" fill="#78350f" stroke="#451a03" stroke-width="1.3" />
            <g stroke="#5c2808" stroke-width="1.1" opacity="0.8">
              <line x1="${(xLeft + 12).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 17).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
              <line x1="${(xLeft + 46).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 51).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
              <line x1="${(xLeft + 62).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(xLeft + 67).toFixed(1)}" y2="${(y + 5).toFixed(1)}" />
            </g>
            <rect x="${(xLeft + 24).toFixed(1)}" y="${(y - 5.7).toFixed(1)}" width="13" height="11.4" fill="#b91c1c" stroke="#facc15" stroke-width="1.3" />
            <circle cx="${(xLeft + 30.5).toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#facc15" />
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
            <path class="mb-steam" d="M 16 -5 Q 22 -14 15 -22 T 19 -34" fill="none" stroke="rgba(203,213,225,0.45)" stroke-width="1.5" stroke-linecap="round" />
            <rect x="-24" y="-3.8" width="21" height="7.6" rx="1.6" fill="#d97706" stroke="#92400e" stroke-width="1" />
            <g fill="#fbbf24" opacity="0.65">
              <circle cx="-19" cy="-1" r="0.9" /><circle cx="-13" cy="1.2" r="0.8" /><circle cx="-8" cy="-1.2" r="0.9" />
            </g>
            <path d="M -3 -3.8 L 8 -4.4 L 11 0 L 7 4 L -3 3.8 Z" fill="#e5e7eb" stroke="#9ca3af" stroke-width="0.9" />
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

      // SŁOMKA BAMBUSOWA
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

    // Dedykowane miniatury 48x48 — Część 5
    if (id === 'klucz_10') {
      inner = `
        <g transform="translate(24 24) rotate(-42)">
          <rect x="-15" y="-3.5" width="24" height="7" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.2" />
          <path d="M 6 -9 C 14 -10 18 -5 18 0 C 18 5 14 10 6 9 L 6 4 L 13 4 L 13 -4 L 6 -4 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.2" />
        </g>
      `;
    } else if (id === 'sruba_m12') {
      inner = `
        <g transform="translate(24 24) rotate(-32)">
          <rect x="-14" y="-4" width="28" height="8" rx="1.5" fill="#94a3b8" stroke="#334155" stroke-width="1.2" />
          <rect x="-19" y="-8" width="8" height="16" rx="1.8" fill="#cbd5e1" stroke="#334155" stroke-width="1.2" />
          <rect x="4" y="-7.5" width="7.5" height="15" rx="1.5" fill="#e2e8f0" stroke="#334155" stroke-width="1.2" />
        </g>
      `;
    } else if (id === 'zapalka') {
      inner = `
        <g transform="translate(24 25) rotate(-34)">
          <rect x="-18" y="-2.2" width="26" height="4.4" rx="1" fill="#eab308" stroke="#92400e" stroke-width="0.9" />
          <ellipse cx="11" cy="0" rx="5.5" ry="4" fill="#1e293b" stroke="#475569" stroke-width="1" />
          <circle cx="10" cy="-0.8" r="1.4" fill="#f97316" />
        </g>
      `;
    } else if (id === 'kostka_rosolowa') {
      inner = `
        <rect x="11" y="14" width="26" height="20" rx="3.5" fill="#ca8a04" stroke="#854d0e" stroke-width="1.6" />
        <rect x="14" y="17" width="20" height="14" rx="2" fill="#eab308" opacity="0.65" />
        <circle cx="19" cy="22" r="1.4" fill="#15803d" /><circle cx="28" cy="26" r="1.5" fill="#15803d" /><circle cx="29" cy="21" r="1.2" fill="#15803d" />
      `;
    } else if (id === 'parowka') {
      inner = `
        <line x1="12" y1="38" x2="36" y2="10" stroke="#ef4444" stroke-width="11" stroke-linecap="round" />
        <line x1="12" y1="38" x2="36" y2="10" stroke="#f87171" stroke-width="8.5" stroke-linecap="round" />
        <line x1="11" y1="36" x2="33" y2="10" stroke="#fee2e2" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      `;
    } else if (id === 'kaczuszka') {
      inner = `
        <path d="M 10 31 C 9 24 16 22 23 24 C 28 25 32 23 37 21 C 41 26 39 35 32 37 L 16 37 C 11 37 10 34 10 31 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.3" />
        <circle cx="18" cy="18" r="7.5" fill="#facc15" stroke="#ca8a04" stroke-width="1.3" />
        <path d="M 11 18 L 5 20 L 11 22 Z" fill="#f97316" stroke="#c2410c" stroke-width="1" />
        <circle cx="15.5" cy="16.5" r="1.4" fill="#111827" />
      `;
    } else if (id === 'kolo_ratunkowe') {
      inner = `
        <circle cx="24" cy="24" r="14" fill="none" stroke="#f8fafc" stroke-width="7.5" />
        <circle cx="24" cy="24" r="14" fill="none" stroke="#ef4444" stroke-width="7.5" stroke-dasharray="11 11" />
      `;
    } else if (id === 'gumowa_rekawiczka') {
      inner = `
        <path d="M 16 38 L 13 24 C 12 18 17 17 18 23 L 19 14 C 19 8 24 8 24 15 L 25 12 C 25 6 30 6 30 13 L 31 16 C 32 11 36 12 35 19 L 34 29 L 39 25 C 42 23 44 27 40 31 L 32 38 Z"
          fill="#0ea5e9" stroke="#bae6fd" stroke-width="1.4" stroke-linejoin="round" />
      `;
    } else if (id === 'marshmallow') {
      inner = `
        <rect x="9" y="21" width="15" height="12" rx="4" transform="rotate(-12 16 27)" fill="#fffdf7" stroke="#cbd5e1" stroke-width="1.3" />
        <rect x="23" y="16" width="15" height="12" rx="4" transform="rotate(14 30 22)" fill="#fce7f3" stroke="#fbcfe8" stroke-width="1.3" />
      `;
    } else if (id === 'cytryna_w_cukrze') {
      inner = `
        ${drawCitrusWheel(24, 24, 15, '#eab308', '#fef08a')}
        <path d="M 24 11 A 13 13 0 0 0 24 37 Z" fill="rgba(255,255,255,0.58)" />
        <path d="M 24 11 A 13 13 0 0 1 24 37 Z" fill="rgba(69,26,3,0.68)" />
      `;
    } else if (id === 'lisc_laurowy') {
      inner = `
        <g transform="translate(24 24) rotate(-32)">
          <path d="M -18 0 C -10 -9 10 -9 18 0 C 10 9 -10 9 -18 0 Z" fill="#4d7c0f" stroke="#365314" stroke-width="1.5" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#a3e635" stroke-width="1.3" />
        </g>
      `;
    } else if (id === 'paluszki_slone') {
      inner = `
        <line x1="12" y1="39" x2="30" y2="9" stroke="#b45309" stroke-width="4.5" stroke-linecap="round" />
        <line x1="20" y1="39" x2="38" y2="11" stroke="#d97706" stroke-width="4.2" stroke-linecap="round" />
        <circle cx="21" cy="24" r="1.4" fill="#ffffff" /><circle cx="30" cy="23" r="1.4" fill="#ffffff" />
      `;
    } else if (id === 'chipsy_solone') {
      inner = `
        <path d="M 8 28 Q 16 12 30 16 Q 40 22 32 34 Q 18 38 8 28 Z" fill="#eab308" stroke="#a16207" stroke-width="1.5" />
        <path d="M 14 23 Q 24 10 36 16 Q 40 26 28 32 Q 16 30 14 23 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.4" />
      `;
    } else if (id === 'cebula_plaster') {
      inner = `
        <circle cx="24" cy="24" r="15" fill="#f8fafc" stroke="#9333ea" stroke-width="2.6" />
        <circle cx="24" cy="24" r="10.5" fill="none" stroke="#c084fc" stroke-width="1.8" />
        <circle cx="24" cy="24" r="6" fill="none" stroke="#a855f7" stroke-width="1.5" />
      `;
    } else if (id === 'sledzik') {
      inner = `
        <line x1="9" y1="39" x2="39" y2="9" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="24" cy="24" rx="13" ry="8.5" transform="rotate(-40 24 24)" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
        <circle cx="24" cy="24" r="3.6" fill="#f8fafc" />
      `;
    } else if (id === 'ogorek_malosolny') {
      inner = `
        <line x1="9" y1="39" x2="39" y2="9" stroke="#fde68a" stroke-width="2" stroke-linecap="round" />
        <g transform="translate(24 24) rotate(-42)">
          <rect x="-14" y="-6.5" width="28" height="13" rx="6.5" fill="#65a30d" stroke="#3f6212" stroke-width="1.4" />
          <rect x="-10" y="-4" width="20" height="4.5" rx="2" fill="#bef264" opacity="0.6" />
        </g>
      `;
    } else if (id === 'korek_szampan') {
      inner = `
        <path d="M 16 24 L 19 38 Q 24 41 29 38 L 32 24 Z" fill="#b45309" stroke="#78350f" stroke-width="1.4" />
        <ellipse cx="24" cy="19" rx="11" ry="7.5" fill="#d97706" stroke="#78350f" stroke-width="1.4" />
      `;
    } else if (id === 'smar_rim') {
      inner = `
        <line x1="6" y1="22" x2="42" y2="22" stroke="#1e293b" stroke-width="6" stroke-linecap="round" />
        <path d="M 14 22 L 15 32 Q 16.5 34 18 32 L 19 22 Z" fill="#0f172a" />
        <path d="M 30 22 L 31 35 Q 32.5 37 34 35 L 35 22 Z" fill="#0f172a" />
      `;
    } else if (id === 'rdza_rim') {
      inner = `
        <line x1="6" y1="24" x2="42" y2="24" stroke="#9a3412" stroke-width="5.5" stroke-linecap="round" />
        <circle cx="12" cy="21" r="2.2" fill="#ea580c" /><circle cx="20" cy="26" r="2.2" fill="#7c2d12" />
        <circle cx="28" cy="21" r="2.3" fill="#b45309" /><circle cx="36" cy="26" r="2.1" fill="#ea580c" />
      `;
    } else if (id === 'cygaro') {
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

/* ==========================================================================
   MECEPY BAR — Rozszerzenie Szklanek Customowych (Część 8A: 12 kształtów SVG)
   Doklejane 1:1 na samym końcu pliku bar/art-svg.js
   ========================================================================== */
(function () {
  'use strict';

  const base = window.BarArt;
  if (!base) return;

  const EXTRA_SHAPES_A = {
    alchemist_flask: {
      id: 'alchemist_flask',
      viewBox: '0 0 200 260',
      rimY: 50,
      topY: 60,
      bottomY: 226,
      rimLeft: 80,
      rimRight: 120,
      midWidth: 108,
      innerPath: 'M 84 60 L 116 60 L 116 112 C 148 124 162 152 158 184 C 154 214 130 228 100 228 C 70 228 46 214 42 184 C 38 152 52 124 84 112 Z',
      backSvg: `
        <path d="M 78 48 L 122 48 L 118 58 L 118 110 C 152 122 166 152 162 185 C 158 216 132 232 100 232 C 68 232 42 216 38 185 C 34 152 48 122 82 110 L 82 58 Z" fill="rgba(226,232,240,0.06)"/>
        <ellipse cx="100" cy="233" rx="34" ry="5" fill="rgba(168,85,247,0.16)" stroke="rgba(192,132,252,0.45)" stroke-width="1.6"/>
        <ellipse cx="100" cy="50" rx="22" ry="4.5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 78 50 L 82 58 L 82 110 C 48 122 34 152 38 185 C 42 216 68 232 100 232 C 132 232 158 216 162 185 C 166 152 152 122 118 110 L 118 58 L 122 50" fill="none" stroke="rgba(255,255,255,0.56)" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="100" cy="50" rx="22" ry="4.5" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <path d="M 80 86 Q 100 91 120 86" fill="none" stroke="rgba(192,132,252,0.75)" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 55 154 C 48 174 54 198 72 212" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="3" stroke-linecap="round"/>
        <line x1="128" y1="158" x2="142" y2="158" stroke="rgba(255,255,255,0.32)" stroke-width="1.3"/>
        <line x1="132" y1="172" x2="144" y2="172" stroke="rgba(255,255,255,0.32)" stroke-width="1.3"/>
        <line x1="128" y1="186" x2="141" y2="186" stroke="rgba(255,255,255,0.32)" stroke-width="1.3"/>
      `
    },

    ice_prism: {
      id: 'ice_prism',
      viewBox: '0 0 200 260',
      rimY: 64,
      topY: 68,
      bottomY: 228,
      rimLeft: 56,
      rimRight: 144,
      midWidth: 92,
      innerPath: 'M 58 68 L 142 68 L 152 132 L 136 224 L 100 232 L 64 224 L 48 132 Z',
      backSvg: `
        <polygon points="56,64 144,64 156,132 138,228 100,236 62,228 44,132" fill="rgba(186,230,253,0.08)"/>
        <path d="M 56 64 L 100 72 L 144 64" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <polygon points="56,64 144,64 156,132 138,228 100,236 62,228 44,132" fill="none" stroke="rgba(224,242,254,0.68)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 56 64 L 80 144 L 62 228 M 144 64 L 120 144 L 138 228 M 80 144 L 120 144 M 80 144 L 100 236 L 120 144" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M 54 128 L 76 144 L 66 206" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="2.4" stroke-linecap="round"/>
      `
    },

    lightbulb_glass: {
      id: 'lightbulb_glass',
      viewBox: '0 0 200 260',
      rimY: 50,
      topY: 76,
      bottomY: 222,
      rimLeft: 78,
      rimRight: 122,
      midWidth: 108,
      innerPath: 'M 76 76 L 124 76 L 124 96 C 146 108 158 132 156 160 C 154 198 130 222 100 222 C 70 222 46 198 44 160 C 42 132 54 108 76 96 Z',
      backSvg: `
        <path d="M 74 74 L 126 74 L 126 95 C 149 108 161 132 159 161 C 157 200 132 226 100 226 C 68 226 43 200 41 161 C 39 132 51 108 74 95 Z" fill="rgba(254,249,195,0.06)"/>
        <rect x="74" y="48" width="52" height="27" rx="4" fill="rgba(148,163,184,0.26)"/>
      `,
      frontSvg: `
        <path d="M 74 75 L 74 95 C 51 108 39 132 41 161 C 43 200 68 226 100 226 C 132 226 157 200 159 161 C 161 132 149 108 126 95 L 126 75" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.2"/>
        <rect x="74" y="48" width="52" height="27" rx="4" fill="none" stroke="rgba(250,204,21,0.72)" stroke-width="2"/>
        <line x1="76" y1="56" x2="124" y2="56" stroke="rgba(250,204,21,0.55)" stroke-width="1.6"/>
        <line x1="76" y1="64" x2="124" y2="64" stroke="rgba(250,204,21,0.55)" stroke-width="1.6"/>
        <ellipse cx="100" cy="48" rx="22" ry="3.5" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="1.6"/>
        <path d="M 56 142 C 52 164 58 190 74 206" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="3" stroke-linecap="round"/>
        <line x1="76" y1="226" x2="124" y2="226" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-linecap="round"/>
      `
    },

    hourglass_glass: {
      id: 'hourglass_glass',
      viewBox: '0 0 200 260',
      rimY: 54,
      topY: 58,
      bottomY: 222,
      rimLeft: 52,
      rimRight: 148,
      midWidth: 74,
      innerPath: 'M 54 58 L 146 58 C 142 104 118 128 116 142 C 118 156 142 182 144 222 Q 100 228 56 222 C 58 182 82 156 84 142 C 82 128 58 104 54 58 Z',
      backSvg: `
        <path d="M 52 54 L 148 54 C 144 104 120 128 118 142 C 120 156 144 182 146 226 Q 100 232 54 226 C 56 182 80 156 82 142 C 80 128 56 104 52 54 Z" fill="rgba(226,232,240,0.06)"/>
        <ellipse cx="100" cy="54" rx="48" ry="6" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 52 54 C 56 104 80 128 82 142 C 80 156 56 182 54 226 Q 100 232 146 226 C 144 182 120 156 118 142 C 120 128 144 104 148 54" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.2"/>
        <ellipse cx="100" cy="54" rx="48" ry="6" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <path d="M 80 142 Q 100 147 120 142" fill="none" stroke="rgba(34,211,238,0.55)" stroke-width="2" stroke-linecap="round"/>
        <path d="M 64 74 C 66 96 74 114 82 126" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 78 164 C 70 180 64 198 64 214" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.4" stroke-linecap="round"/>
      `
    },

    shell_chalice: {
      id: 'shell_chalice',
      viewBox: '0 0 200 260',
      rimY: 60,
      topY: 65,
      bottomY: 168,
      rimLeft: 46,
      rimRight: 154,
      midWidth: 96,
      innerPath: 'M 46 66 Q 64 56 82 64 Q 100 54 118 64 Q 136 56 154 66 C 152 118 132 158 100 168 C 68 158 48 118 46 66 Z',
      backSvg: `
        <path d="M 44 64 Q 63 53 82 62 Q 100 51 118 62 Q 137 53 156 64 C 154 120 134 162 100 172 C 66 162 46 120 44 64 Z" fill="rgba(165,243,252,0.08)"/>
        <path d="M 96 171 L 104 171 L 104 224 L 136 232 Q 100 238 64 232 L 96 224 Z" fill="rgba(226,232,240,0.14)"/>
      `,
      frontSvg: `
        <path d="M 44 64 Q 63 53 82 62 Q 100 51 118 62 Q 137 53 156 64 C 154 120 134 162 100 172 C 66 162 46 120 44 64 Z" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M 100 168 L 64 62 M 100 168 L 82 64 M 100 168 L 100 56 M 100 168 L 118 64 M 100 168 L 136 62" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.3"/>
        <circle cx="100" cy="178" r="5" fill="rgba(224,242,254,0.75)" stroke="rgba(255,255,255,0.85)" stroke-width="1.2"/>
        <path d="M 96 183 L 96 224 L 64 232 Q 100 238 136 232 L 104 224 L 104 183" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.8" stroke-linejoin="round"/>
      `
    },

    pirate_barrel: {
      id: 'pirate_barrel',
      viewBox: '0 0 200 260',
      rimY: 62,
      topY: 66,
      bottomY: 222,
      rimLeft: 62,
      rimRight: 138,
      midWidth: 106,
      innerPath: 'M 64 66 L 136 66 C 158 110 158 178 136 222 Q 100 228 64 222 C 42 178 42 110 64 66 Z',
      backSvg: `
        <path d="M 62 62 L 138 62 C 162 108 162 180 138 226 Q 100 232 62 226 C 38 180 38 108 62 62 Z" fill="rgba(217,119,6,0.08)"/>
        <ellipse cx="100" cy="62" rx="38" ry="5.5" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 62 62 C 38 108 38 180 62 226 Q 100 232 138 226 C 162 180 162 108 138 62" fill="none" stroke="rgba(255,255,255,0.56)" stroke-width="2.2"/>
        <ellipse cx="100" cy="62" rx="38" ry="5.5" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <path d="M 48 108 Q 100 116 152 108" fill="none" stroke="rgba(217,119,6,0.78)" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M 48 182 Q 100 190 152 182" fill="none" stroke="rgba(217,119,6,0.78)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="72" cy="111" r="1.7" fill="#fef3c7"/><circle cx="100" cy="112" r="1.7" fill="#fef3c7"/><circle cx="128" cy="111" r="1.7" fill="#fef3c7"/>
        <circle cx="72" cy="185" r="1.7" fill="#fef3c7"/><circle cx="100" cy="186" r="1.7" fill="#fef3c7"/><circle cx="128" cy="185" r="1.7" fill="#fef3c7"/>
        <path d="M 60 124 C 56 144 56 160 60 172" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.8" stroke-linecap="round"/>
      `
    },

    tilted_diamond: {
      id: 'tilted_diamond',
      viewBox: '0 0 200 260',
      rimY: 64,
      topY: 70,
      bottomY: 220,
      rimLeft: 54,
      rimRight: 144,
      midWidth: 96,
      innerPath: 'M 56 70 L 142 70 L 156 146 L 122 220 L 66 208 L 44 140 Z',
      backSvg: `
        <polygon points="54,66 144,66 160,146 124,228 64,214 40,140" fill="rgba(251,191,36,0.06)"/>
        <path d="M 64 214 L 124 228 L 128 234 L 70 221 Z" fill="rgba(255,255,255,0.16)"/>
      `,
      frontSvg: `
        <polygon points="54,66 144,66 160,146 124,228 64,214 40,140" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 54 66 L 96 144 L 64 214 M 144 66 L 96 144 L 124 228 M 40 140 L 160 146" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.3"/>
        <path d="M 54 134 L 72 198" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="2.6" stroke-linecap="round"/>
      `
    },

    glass_pipe: {
      id: 'glass_pipe',
      viewBox: '0 0 200 260',
      rimY: 76,
      topY: 82,
      bottomY: 214,
      rimLeft: 56,
      rimRight: 122,
      midWidth: 82,
      innerPath: 'M 58 82 L 120 82 C 134 114 136 156 124 188 C 114 210 98 216 88 216 C 64 216 44 192 44 156 C 44 124 50 100 58 82 Z',
      backSvg: `
        <path d="M 56 78 L 122 78 C 137 112 139 156 126 190 C 116 214 98 220 88 220 C 62 220 41 194 41 156 C 41 122 48 98 56 78 Z" fill="rgba(226,232,240,0.06)"/>
        <path d="M 118 196 C 142 184 152 140 154 74 C 155 64 162 58 168 58" fill="none" stroke="rgba(226,232,240,0.18)" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="88" cy="222" rx="28" ry="5" fill="rgba(255,255,255,0.14)"/>
      `,
      frontSvg: `
        <path d="M 56 78 C 48 98 41 122 41 156 C 41 194 62 220 88 220 C 98 220 116 214 126 190 C 139 156 137 112 122 78" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.2"/>
        <ellipse cx="89" cy="78" rx="33" ry="5.5" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <path d="M 118 196 C 142 184 152 140 154 74 C 155 64 162 58 168 58" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 122 202 C 149 188 159 142 161 76 C 162 68 166 64 170 64" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 54 134 C 50 158 55 184 70 202" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.8" stroke-linecap="round"/>
      `
    },

    cactus_glass: {
      id: 'cactus_glass',
      viewBox: '0 0 200 260',
      rimY: 54,
      topY: 60,
      bottomY: 224,
      rimLeft: 74,
      rimRight: 126,
      midWidth: 62,
      innerPath: 'M 76 60 L 124 60 L 124 126 L 140 126 C 146 126 148 120 148 112 L 148 88 C 148 76 164 76 164 88 L 164 124 C 164 142 152 148 136 148 L 124 148 L 124 224 Q 100 228 76 224 L 76 164 L 64 164 C 48 164 36 156 36 138 L 36 106 C 36 94 52 94 52 106 L 52 132 C 52 140 56 144 64 144 L 76 144 Z',
      backSvg: `
        <path d="M 74 56 L 126 56 L 126 124 L 140 124 C 145 124 146 120 146 112 L 146 88 C 146 73 166 73 166 88 L 166 124 C 166 144 153 150 136 150 L 126 150 L 126 226 Q 100 231 74 226 L 74 166 L 64 166 C 47 166 34 157 34 138 L 34 106 C 34 91 54 91 54 106 L 54 132 C 54 139 57 142 64 142 L 74 142 Z" fill="rgba(74,222,128,0.09)"/>
      `,
      frontSvg: `
        <path d="M 74 56 L 74 142 L 64 142 C 57 142 54 139 54 132 L 54 106 C 54 91 34 91 34 106 L 34 138 C 34 157 47 166 64 166 L 74 166 L 74 226 Q 100 231 126 226 L 126 150 L 136 150 C 153 150 166 144 166 124 L 166 88 C 166 73 146 73 146 88 L 146 112 C 146 120 145 124 140 124 L 126 124 L 126 56" fill="none" stroke="rgba(187,247,208,0.68)" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="100" cy="56" rx="26" ry="4.5" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <line x1="92" y1="68" x2="92" y2="218" stroke="rgba(255,255,255,0.2)" stroke-width="1.4"/>
        <line x1="108" y1="68" x2="108" y2="218" stroke="rgba(255,255,255,0.2)" stroke-width="1.4"/>
        <path d="M 68 84 L 74 86 M 68 112 L 74 114 M 126 84 L 132 82 M 166 102 L 171 100 M 29 124 L 34 126 M 68 192 L 74 194 M 126 192 L 132 190" stroke="rgba(187,247,208,0.62)" stroke-width="1.4" stroke-linecap="round"/>
      `
    },

    crystal_skull: {
      id: 'crystal_skull',
      viewBox: '0 0 200 260',
      rimY: 64,
      topY: 70,
      bottomY: 224,
      rimLeft: 62,
      rimRight: 138,
      midWidth: 96,
      innerPath: 'M 64 70 L 136 70 C 154 92 158 124 150 156 C 146 172 134 180 132 194 L 128 222 Q 100 228 72 222 L 68 194 C 66 180 54 172 50 156 C 42 124 46 92 64 70 Z',
      backSvg: `
        <path d="M 62 66 L 138 66 C 157 90 162 124 153 158 C 149 175 137 183 135 196 L 131 226 Q 100 232 69 226 L 65 196 C 63 183 51 175 47 158 C 38 124 43 90 62 66 Z" fill="rgba(226,232,240,0.07)"/>
        <ellipse cx="100" cy="66" rx="38" ry="5" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 62 66 C 43 90 38 124 47 158 C 51 175 63 183 65 196 L 69 226 Q 100 232 131 226 L 135 196 C 137 183 149 175 153 158 C 162 124 157 90 138 66" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
        <ellipse cx="100" cy="66" rx="38" ry="5" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
        <ellipse cx="78" cy="142" rx="14" ry="12" fill="rgba(7,10,18,0.34)" stroke="rgba(255,255,255,0.48)" stroke-width="1.6"/>
        <ellipse cx="122" cy="142" rx="14" ry="12" fill="rgba(7,10,18,0.34)" stroke="rgba(255,255,255,0.48)" stroke-width="1.6"/>
        <polygon points="100,158 93,174 107,174" fill="rgba(7,10,18,0.32)" stroke="rgba(255,255,255,0.42)" stroke-width="1.3" stroke-linejoin="round"/>
        <line x1="84" y1="196" x2="84" y2="218" stroke="rgba(255,255,255,0.36)" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="95" y1="197" x2="95" y2="220" stroke="rgba(255,255,255,0.36)" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="106" y1="197" x2="106" y2="220" stroke="rgba(255,255,255,0.36)" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="117" y1="196" x2="117" y2="218" stroke="rgba(255,255,255,0.36)" stroke-width="1.5" stroke-linecap="round"/>
      `
    },

    viking_horn: {
      id: 'viking_horn',
      viewBox: '0 0 200 260',
      rimY: 50,
      topY: 56,
      bottomY: 212,
      rimLeft: 46,
      rimRight: 132,
      midWidth: 78,
      innerPath: 'M 48 56 L 130 56 C 128 112 134 152 156 186 C 164 198 160 212 146 212 C 110 212 72 178 58 128 C 52 104 48 80 48 56 Z',
      backSvg: `
        <path d="M 46 52 L 132 52 C 130 112 137 153 160 188 C 168 201 163 216 146 216 C 108 216 69 180 55 129 C 49 104 46 78 46 52 Z" fill="rgba(245,158,11,0.08)"/>
        <path d="M 78 186 L 62 234 M 126 198 L 138 234 M 54 234 L 146 234" fill="none" stroke="rgba(148,163,184,0.55)" stroke-width="3.2" stroke-linecap="round"/>
      `,
      frontSvg: `
        <path d="M 46 52 C 46 78 49 104 55 129 C 69 180 108 216 146 216 C 163 216 168 201 160 188 C 137 153 130 112 132 52" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2.2"/>
        <ellipse cx="89" cy="52" rx="43" ry="6" fill="none" stroke="rgba(251,191,36,0.85)" stroke-width="2.4"/>
        <path d="M 47 64 Q 89 72 131 64" fill="none" stroke="rgba(245,158,11,0.75)" stroke-width="3"/>
        <path d="M 65 152 Q 102 158 138 148" fill="none" stroke="rgba(148,163,184,0.78)" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M 59 96 C 64 134 86 176 122 198" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.6" stroke-linecap="round"/>
      `
    },

    glass_can: {
      id: 'glass_can',
      viewBox: '0 0 200 260',
      rimY: 52,
      topY: 56,
      bottomY: 224,
      rimLeft: 66,
      rimRight: 134,
      midWidth: 96,
      innerPath: 'M 68 56 L 132 56 L 136 70 L 148 88 L 148 214 Q 148 224 134 224 L 66 224 Q 52 224 52 214 L 52 88 L 64 70 Z',
      backSvg: `
        <path d="M 66 52 L 134 52 L 138 69 L 151 87 L 151 216 Q 151 228 135 228 L 65 228 Q 49 228 49 216 L 49 87 L 62 69 Z" fill="rgba(226,232,240,0.06)"/>
        <ellipse cx="100" cy="52" rx="34" ry="5" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 66 52 L 62 69 L 49 87 L 49 216 Q 49 228 65 228 L 135 228 Q 151 228 151 216 L 151 87 L 138 69 L 134 52" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="100" cy="52" rx="34" ry="5" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2"/>
        <path d="M 52 88 Q 100 94 148 88" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.4"/>
        <line x1="63" y1="96" x2="63" y2="210" stroke="rgba(255,255,255,0.34)" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="138" y1="104" x2="138" y2="196" stroke="rgba(255,255,255,0.18)" stroke-width="1.6" stroke-linecap="round"/>
      `
    }
  };

  const mergedShapes = Object.freeze(Object.assign({}, base.GLASS_SHAPES, EXTRA_SHAPES_A));

  function getGlassShape(type) {
    const key = String(type || '').trim();
    if (key && EXTRA_SHAPES_A[key]) return EXTRA_SHAPES_A[key];
    return base.getGlassShape(type);
  }

  function renderGlassMini(glass) {
    const key = glass && (glass.svgType || glass.id);
    if (key && EXTRA_SHAPES_A[key]) {
      const sh = EXTRA_SHAPES_A[key];
      const acc = (glass && glass.accent) || '#38bdf8';
      return `<svg viewBox="${sh.viewBox || '0 0 200 260'}" width="100%" height="100%" aria-hidden="true">${sh.backSvg || ''}<path d="${sh.innerPath}" fill="${acc}" fill-opacity="0.24"/>${sh.frontSvg || ''}</svg>`;
    }
    return base.renderGlassMini(glass);
  }

  window.BarArt = Object.freeze(
    Object.assign({}, base, {
      GLASS_SHAPES: mergedShapes,
      getGlassShape,
      renderGlassMini
    })
  );
})();

/* ==========================================================================
   MECEPY BAR — Rozszerzenie Szklanek Customowych (Część 8B: 12 kształtów SVG)
   Doklejane 1:1 na samym końcu pliku bar/art-svg.js
   ========================================================================== */
(function () {
  'use strict';

  const base = window.BarArt;
  if (!base) return;

  const EXTRA_SHAPES_B = {
    lotus_goblet: {
      id: 'lotus_goblet',
      viewBox: '0 0 200 260',
      rimY: 66,
      topY: 72,
      bottomY: 168,
      rimLeft: 48,
      rimRight: 152,
      midWidth: 96,
      innerPath: 'M 48 72 C 62 60 80 70 100 62 C 120 70 138 60 152 72 C 154 118 134 158 100 168 C 66 158 46 118 48 72 Z',
      backSvg: `
        <path d="M 46 70 C 61 57 80 68 100 59 C 120 68 139 57 154 70 C 156 120 136 162 100 172 C 64 162 44 120 46 70 Z" fill="rgba(244,114,182,0.08)"/>
        <path d="M 96 171 L 104 171 L 104 224 L 136 232 Q 100 238 64 232 L 96 224 Z" fill="rgba(226,232,240,0.14)"/>
      `,
      frontSvg: `
        <path d="M 46 70 C 61 57 80 68 100 59 C 120 68 139 57 154 70 C 156 120 136 162 100 172 C 64 162 44 120 46 70 Z" fill="none" stroke="rgba(251,207,232,0.72)" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M 100 170 C 78 142 74 106 80 66 M 100 170 C 122 142 126 106 120 66" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.4"/>
        <path d="M 96 172 L 96 224 L 64 232 Q 100 238 136 232 L 104 224 L 104 172" fill="none" stroke="rgba(255,255,255,0.54)" stroke-width="1.8" stroke-linejoin="round"/>
      `
    },

    disco_ball: {
      id: 'disco_ball',
      viewBox: '0 0 200 260',
      rimY: 64,
      topY: 72,
      bottomY: 222,
      rimLeft: 76,
      rimRight: 124,
      midWidth: 132,
      innerPath: 'M 76 72 L 124 72 C 154 86 168 116 168 148 C 168 190 138 222 100 222 C 62 222 32 190 32 148 C 32 116 46 86 76 72 Z',
      backSvg: `
        <path d="M 74 68 L 126 68 C 157 83 171 115 171 148 C 171 192 140 226 100 226 C 60 226 29 192 29 148 C 29 115 43 83 74 68 Z" fill="rgba(232,121,249,0.08)"/>
        <ellipse cx="100" cy="228" rx="34" ry="5" fill="rgba(255,255,255,0.14)"/>
      `,
      frontSvg: `
        <path d="M 74 68 C 43 83 29 115 29 148 C 29 192 60 226 100 226 C 140 226 171 192 171 148 C 171 115 157 83 126 68" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
        <ellipse cx="100" cy="68" rx="26" ry="4.5" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
        <path d="M 38 118 Q 100 128 162 118 M 30 148 Q 100 158 170 148 M 38 178 Q 100 188 162 178" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <path d="M 100 72 L 100 225 M 74 76 C 58 124 58 174 74 220 M 126 76 C 142 124 142 174 126 220" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <rect x="64" y="122" width="12" height="10" fill="rgba(255,255,255,0.22)"/>
        <rect x="116" y="152" width="12" height="10" fill="rgba(232,121,249,0.34)"/>
      `
    },

    golden_pineapple: {
      id: 'golden_pineapple',
      viewBox: '0 0 200 260',
      rimY: 74,
      topY: 80,
      bottomY: 224,
      rimLeft: 66,
      rimRight: 134,
      midWidth: 112,
      innerPath: 'M 68 80 L 132 80 C 154 104 160 140 154 178 C 148 208 128 224 100 224 C 72 224 52 208 46 178 C 40 140 46 104 68 80 Z',
      backSvg: `
        <path d="M 74 74 L 54 44 L 84 64 L 100 32 L 116 64 L 146 44 L 126 74 Z" fill="rgba(34,197,94,0.28)" stroke="rgba(74,222,128,0.68)" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M 66 76 L 134 76 C 158 102 164 140 158 180 C 151 212 130 228 100 228 C 70 228 49 212 42 180 C 36 140 42 102 66 76 Z" fill="rgba(250,204,21,0.1)"/>
      `,
      frontSvg: `
        <path d="M 66 76 C 42 102 36 140 42 180 C 49 212 70 228 100 228 C 130 228 151 212 158 180 C 164 140 158 102 134 76" fill="none" stroke="rgba(253,224,71,0.75)" stroke-width="2.2"/>
        <ellipse cx="100" cy="76" rx="34" ry="5" fill="none" stroke="rgba(254,240,138,0.8)" stroke-width="1.8"/>
        <path d="M 52 118 L 124 222 M 44 152 L 94 226 M 74 84 L 150 194 M 148 118 L 76 222 M 156 152 L 106 226 M 126 84 L 50 194" fill="none" stroke="rgba(253,224,71,0.24)" stroke-width="1.2"/>
      `
    },

    lab_beaker: {
      id: 'lab_beaker',
      viewBox: '0 0 200 260',
      rimY: 58,
      topY: 64,
      bottomY: 224,
      rimLeft: 50,
      rimRight: 150,
      midWidth: 96,
      innerPath: 'M 52 64 L 148 64 L 148 214 Q 148 224 136 224 L 64 224 Q 52 224 52 214 Z',
      backSvg: `
        <path d="M 44 58 L 150 58 L 150 216 Q 150 228 136 228 L 64 228 Q 50 228 50 216 L 50 68 Z" fill="rgba(226,232,240,0.06)"/>
      `,
      frontSvg: `
        <path d="M 44 58 L 50 68 L 50 216 Q 50 228 64 228 L 136 228 Q 150 228 150 216 L 150 58 L 44 58" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="122" y1="96" x2="146" y2="96" stroke="rgba(56,189,248,0.72)" stroke-width="1.5"/>
        <line x1="130" y1="116" x2="146" y2="116" stroke="rgba(255,255,255,0.42)" stroke-width="1.3"/>
        <line x1="122" y1="136" x2="146" y2="136" stroke="rgba(56,189,248,0.72)" stroke-width="1.5"/>
        <line x1="130" y1="156" x2="146" y2="156" stroke="rgba(255,255,255,0.42)" stroke-width="1.3"/>
        <line x1="122" y1="176" x2="146" y2="176" stroke="rgba(56,189,248,0.72)" stroke-width="1.5"/>
        <line x1="130" y1="196" x2="146" y2="196" stroke="rgba(255,255,255,0.42)" stroke-width="1.3"/>
        <line x1="62" y1="78" x2="62" y2="210" stroke="rgba(255,255,255,0.34)" stroke-width="3" stroke-linecap="round"/>
      `
    },

    cloud_cup: {
      id: 'cloud_cup',
      viewBox: '0 0 200 260',
      rimY: 74,
      topY: 80,
      bottomY: 220,
      rimLeft: 62,
      rimRight: 138,
      midWidth: 118,
      innerPath: 'M 64 80 L 136 80 C 152 84 162 98 158 116 C 170 128 172 152 158 168 C 166 190 150 218 124 220 L 76 220 C 50 218 34 190 42 168 C 28 152 30 128 42 116 C 38 98 48 84 64 80 Z',
      backSvg: `
        <path d="M 62 76 L 138 76 C 155 81 166 96 161 115 C 174 128 176 154 161 170 C 169 194 152 222 124 224 L 76 224 C 48 222 31 194 39 170 C 24 154 26 128 39 115 C 34 96 45 81 62 76 Z" fill="rgba(186,230,253,0.09)"/>
      `,
      frontSvg: `
        <path d="M 62 76 C 45 81 34 96 39 115 C 26 128 24 154 39 170 C 31 194 48 222 76 224 L 124 224 C 152 222 169 194 161 170 C 176 154 174 128 161 115 C 166 96 155 81 138 76" fill="none" stroke="rgba(224,242,254,0.72)" stroke-width="2.2"/>
        <ellipse cx="100" cy="76" rx="38" ry="5.5" fill="none" stroke="rgba(255,255,255,0.74)" stroke-width="1.8"/>
        <path d="M 46 138 C 40 148 42 160 48 166" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="2.8" stroke-linecap="round"/>
      `
    },

    xmas_ornament: {
      id: 'xmas_ornament',
      viewBox: '0 0 200 260',
      rimY: 56,
      topY: 76,
      bottomY: 222,
      rimLeft: 82,
      rimRight: 118,
      midWidth: 132,
      innerPath: 'M 80 76 L 120 76 C 152 88 168 118 168 150 C 168 190 138 222 100 222 C 62 222 32 190 32 150 C 32 118 48 88 80 76 Z',
      backSvg: `
        <circle cx="100" cy="40" r="10" fill="none" stroke="rgba(251,191,36,0.85)" stroke-width="2.4"/>
        <rect x="78" y="52" width="44" height="22" rx="4" fill="rgba(251,191,36,0.28)"/>
        <path d="M 78 74 L 122 74 C 155 86 171 118 171 150 C 171 192 140 226 100 226 C 60 226 29 192 29 150 C 29 118 45 86 78 74 Z" fill="rgba(239,68,68,0.08)"/>
      `,
      frontSvg: `
        <path d="M 78 74 C 45 86 29 118 29 150 C 29 192 60 226 100 226 C 140 226 171 192 171 150 C 171 118 155 86 122 74" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
        <rect x="78" y="52" width="44" height="22" rx="4" fill="none" stroke="rgba(251,191,36,0.85)" stroke-width="2"/>
        <path d="M 52 132 C 46 158 54 188 74 206" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 100 132 L 100 164 M 84 148 L 116 148 M 89 137 L 111 159 M 111 137 L 89 159" stroke="rgba(255,255,255,0.24)" stroke-width="1.4" stroke-linecap="round"/>
      `
    },

    xmas_tree_glass: {
      id: 'xmas_tree_glass',
      viewBox: '0 0 200 260',
      rimY: 54,
      topY: 62,
      bottomY: 214,
      rimLeft: 80,
      rimRight: 120,
      midWidth: 112,
      innerPath: 'M 82 62 L 118 62 L 136 104 L 118 104 L 148 154 L 128 154 L 160 214 L 40 214 L 72 154 L 52 154 L 82 104 L 64 104 Z',
      backSvg: `
        <path d="M 80 58 L 120 58 L 140 106 L 122 106 L 152 156 L 132 156 L 164 218 L 36 218 L 68 156 L 48 156 L 78 106 L 60 106 Z" fill="rgba(34,197,94,0.09)"/>
        <rect x="86" y="218" width="28" height="14" rx="3" fill="rgba(180,83,9,0.45)" stroke="rgba(251,191,36,0.55)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <path d="M 80 58 L 60 106 L 78 106 L 48 156 L 68 156 L 36 218 L 164 218 L 132 156 L 152 156 L 122 106 L 140 106 L 120 58" fill="none" stroke="rgba(187,247,208,0.72)" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="100" cy="58" rx="20" ry="4" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
        <circle cx="88" cy="134" r="3" fill="rgba(248,113,113,0.78)"/>
        <circle cx="114" cy="144" r="3" fill="rgba(251,191,36,0.82)"/>
        <circle cx="76" cy="186" r="3.2" fill="rgba(251,191,36,0.82)"/>
        <circle cx="118" cy="192" r="3.2" fill="rgba(248,113,113,0.78)"/>
      `
    },

    star_flute: {
      id: 'star_flute',
      viewBox: '0 0 200 260',
      rimY: 48,
      topY: 54,
      bottomY: 168,
      rimLeft: 66,
      rimRight: 134,
      midWidth: 64,
      innerPath: 'M 68 54 L 132 54 L 124 128 Q 120 162 100 168 Q 80 162 76 128 Z',
      backSvg: `
        <polygon points="100,152 106,164 119,166 109,174 112,187 100,180 88,187 91,174 81,166 94,164" fill="rgba(253,224,71,0.34)" stroke="rgba(253,224,71,0.85)" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M 66 50 L 134 50 L 126 129 Q 122 165 100 172 Q 78 165 74 129 Z" fill="rgba(254,249,195,0.07)"/>
        <path d="M 97 182 L 103 182 L 103 226 L 132 234 Q 100 239 68 234 L 97 226 Z" fill="rgba(253,224,71,0.22)"/>
      `,
      frontSvg: `
        <path d="M 66 50 L 74 129 Q 78 165 100 172 Q 122 165 126 129 L 134 50" fill="none" stroke="rgba(254,240,138,0.75)" stroke-width="2"/>
        <ellipse cx="100" cy="50" rx="34" ry="4.5" fill="none" stroke="rgba(254,240,138,0.86)" stroke-width="1.8"/>
        <path d="M 97 182 L 97 226 L 68 234 Q 100 239 132 234 L 103 226 L 103 182" fill="none" stroke="rgba(253,224,71,0.72)" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="80" y1="68" x2="84" y2="140" stroke="rgba(255,255,255,0.34)" stroke-width="2.4" stroke-linecap="round"/>
      `
    },

    heart_chalice: {
      id: 'heart_chalice',
      viewBox: '0 0 200 260',
      rimY: 62,
      topY: 70,
      bottomY: 166,
      rimLeft: 44,
      rimRight: 156,
      midWidth: 102,
      innerPath: 'M 46 84 C 46 64 76 58 100 78 C 124 58 154 64 154 84 C 154 118 124 146 100 166 C 76 146 46 118 46 84 Z',
      backSvg: `
        <path d="M 43 83 C 43 60 76 54 100 76 C 124 54 157 60 157 83 C 157 120 125 150 100 170 C 75 150 43 120 43 83 Z" fill="rgba(251,113,133,0.1)"/>
        <path d="M 96 170 L 104 170 L 104 224 L 136 232 Q 100 238 64 232 L 96 224 Z" fill="rgba(251,113,133,0.18)"/>
      `,
      frontSvg: `
        <path d="M 43 83 C 43 60 76 54 100 76 C 124 54 157 60 157 83 C 157 120 125 150 100 170 C 75 150 43 120 43 83 Z" fill="none" stroke="rgba(253,164,175,0.78)" stroke-width="2.2"/>
        <path d="M 96 170 L 96 224 L 64 232 Q 100 238 136 232 L 104 224 L 104 170" fill="none" stroke="rgba(255,255,255,0.56)" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M 56 88 C 56 106 66 122 80 136" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.8" stroke-linecap="round"/>
      `
    },

    witch_cauldron: {
      id: 'witch_cauldron',
      viewBox: '0 0 200 260',
      rimY: 74,
      topY: 82,
      bottomY: 214,
      rimLeft: 56,
      rimRight: 144,
      midWidth: 126,
      innerPath: 'M 60 82 L 140 82 C 162 104 168 140 162 174 C 156 202 132 214 100 214 C 68 214 44 202 38 174 C 32 140 38 104 60 82 Z',
      backSvg: `
        <path d="M 54 74 L 146 74 L 142 84 C 166 106 172 142 166 176 C 159 206 134 218 100 218 C 66 218 41 206 34 176 C 28 142 34 106 58 84 Z" fill="rgba(15,23,42,0.52)"/>
        <path d="M 62 214 L 54 234 M 138 214 L 146 234 M 100 218 L 100 234" stroke="rgba(148,163,184,0.72)" stroke-width="5" stroke-linecap="round"/>
      `,
      frontSvg: `
        <path d="M 54 74 L 58 84 C 34 106 28 142 34 176 C 41 206 66 218 100 218 C 134 218 159 206 166 176 C 172 142 166 106 142 84 L 146 74" fill="none" stroke="rgba(163,230,53,0.68)" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="100" cy="74" rx="46" ry="6" fill="none" stroke="rgba(163,230,53,0.82)" stroke-width="2.2"/>
        <path d="M 38 124 C 24 128 24 150 36 154 M 162 124 C 176 128 176 150 164 154" fill="none" stroke="rgba(148,163,184,0.7)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="80" cy="60" r="4" fill="rgba(163,230,53,0.45)"/>
        <circle cx="116" cy="54" r="5" fill="rgba(163,230,53,0.38)"/>
        <circle cx="98" cy="44" r="3" fill="rgba(163,230,53,0.32)"/>
      `
    },

    easter_egg_cup: {
      id: 'easter_egg_cup',
      viewBox: '0 0 200 260',
      rimY: 66,
      topY: 74,
      bottomY: 192,
      rimLeft: 58,
      rimRight: 142,
      midWidth: 102,
      innerPath: 'M 58 76 L 72 68 L 86 78 L 100 66 L 114 78 L 128 68 L 142 76 C 154 114 150 158 130 180 C 120 190 110 194 100 194 C 90 194 80 190 70 180 C 50 158 46 114 58 76 Z',
      backSvg: `
        <path d="M 56 74 L 72 65 L 86 76 L 100 63 L 114 76 L 128 65 L 144 74 C 157 114 153 160 132 183 C 122 194 111 198 100 198 C 89 198 78 194 68 183 C 47 160 43 114 56 74 Z" fill="rgba(250,204,21,0.08)"/>
        <path d="M 88 197 L 112 197 L 118 228 L 136 234 Q 100 239 64 234 L 82 228 Z" fill="rgba(250,204,21,0.18)"/>
      `,
      frontSvg: `
        <path d="M 56 74 L 72 65 L 86 76 L 100 63 L 114 76 L 128 65 L 144 74 C 157 114 153 160 132 183 C 122 194 111 198 100 198 C 89 198 78 194 68 183 C 47 160 43 114 56 74 Z" fill="none" stroke="rgba(254,240,138,0.78)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 56 138 L 70 128 L 85 138 L 100 128 L 115 138 L 130 128 L 144 138" fill="none" stroke="rgba(244,114,182,0.52)" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M 88 198 L 82 228 L 64 234 Q 100 239 136 234 L 118 228 L 112 198" fill="none" stroke="rgba(255,255,255,0.56)" stroke-width="1.8" stroke-linejoin="round"/>
      `
    },

    crystal_ball: {
      id: 'crystal_ball',
      viewBox: '0 0 200 260',
      rimY: 56,
      topY: 64,
      bottomY: 196,
      rimLeft: 80,
      rimRight: 120,
      midWidth: 132,
      innerPath: 'M 80 64 L 120 64 C 150 76 168 104 168 134 C 168 172 138 198 100 198 C 62 198 32 172 32 134 C 32 104 50 76 80 64 Z',
      backSvg: `
        <path d="M 78 60 L 122 60 C 153 73 171 102 171 134 C 171 174 140 202 100 202 C 60 202 29 174 29 134 C 29 102 47 73 78 60 Z" fill="rgba(129,140,248,0.09)"/>
        <path d="M 64 196 L 136 196 L 148 228 Q 100 236 52 228 Z" fill="rgba(99,102,241,0.22)" stroke="rgba(165,180,252,0.68)" stroke-width="2" stroke-linejoin="round"/>
      `,
      frontSvg: `
        <path d="M 78 60 C 47 73 29 102 29 134 C 29 174 60 202 100 202 C 140 202 171 174 171 134 C 171 102 153 73 122 60" fill="none" stroke="rgba(199,210,254,0.75)" stroke-width="2.2"/>
        <ellipse cx="100" cy="60" rx="22" ry="4.5" fill="none" stroke="rgba(255,255,255,0.74)" stroke-width="1.8"/>
        <path d="M 52 114 C 46 138 54 166 74 182" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="100" cy="214" r="4" fill="rgba(253,224,71,0.75)"/>
      `
    }
  };

  const mergedShapes = Object.freeze(Object.assign({}, base.GLASS_SHAPES, EXTRA_SHAPES_B));

  function getGlassShape(type) {
    const key = String(type || '').trim();
    if (key && EXTRA_SHAPES_B[key]) return EXTRA_SHAPES_B[key];
    return base.getGlassShape(type);
  }

  function renderGlassMini(glass) {
    const key = glass && (glass.svgType || glass.id);
    if (key && EXTRA_SHAPES_B[key]) {
      const sh = EXTRA_SHAPES_B[key];
      const acc = (glass && glass.accent) || '#38bdf8';
      return `<svg viewBox="${sh.viewBox || '0 0 200 260'}" width="100%" height="100%" aria-hidden="true">${sh.backSvg || ''}<path d="${sh.innerPath}" fill="${acc}" fill-opacity="0.24"/>${sh.frontSvg || ''}</svg>`;
    }
    return base.renderGlassMini(glass);
  }

  window.BarArt = Object.freeze(
    Object.assign({}, base, {
      GLASS_SHAPES: mergedShapes,
      getGlassShape,
      renderGlassMini
    })
  );
})();

