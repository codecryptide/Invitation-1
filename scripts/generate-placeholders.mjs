/**
 * Generates true RGBA transparent-background editorial fashion PNG placeholders
 * for Bara & Setiani (900x1200) inside public/images/prewed/.
 *
 * When you have your actual cutout prewedding PNG photos, simply overwrite:
 *   public/images/prewed/hero-1.png
 *   public/images/prewed/hero-2.png
 *   public/images/prewed/hero-3.png
 *   public/images/prewed/hero-4.png
 *   public/images/prewed/solo-bara.png
 *   public/images/prewed/solo-setiani.png
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/images/prewed');

// High-fashion editorial SVG art rendered to genuine alpha-transparent PNGs
// Designed with clean human fashion proportions, dramatic couture silhouettes,
// crisp editorial rim-lighting, and 100% transparent background!
function makeHero1Svg() {
  // Pose 01: Iconic Power Stance — Groom in sharp tailored black tux + Bride in sculptural ivory satin gown
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="suit1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1b1b1e"/>
      <stop offset="55%" stop-color="#09090b"/>
      <stop offset="100%" stop-color="#222228"/>
    </linearGradient>
    <linearGradient id="gown1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f3efe9"/>
      <stop offset="100%" stop-color="#dcd5ca"/>
    </linearGradient>
    <linearGradient id="skin1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e9c4a7"/>
      <stop offset="100%" stop-color="#cf9e7c"/>
    </linearGradient>
    <filter id="drop" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000000" flood-opacity="0.32"/>
    </filter>
  </defs>

  <g filter="url(#drop)">
    <!-- GROOM (LEFT) -->
    <!-- Legs -->
    <path d="M235 670 L325 670 L345 1135 L286 1135 L278 860 L256 1135 L198 1135 Z" fill="#0d0d10"/>
    <!-- Shoes -->
    <path d="M196 1135 L264 1135 L272 1168 L176 1168 Q174 1146 196 1135 Z" fill="#050505"/>
    <path d="M286 1135 L350 1135 Q368 1146 364 1168 L284 1168 Z" fill="#050505"/>
    <!-- Tailored Double-Breasted Jacket -->
    <path d="M210 340 Q282 316 355 342 L404 425 L380 688 L195 688 L168 440 Z" fill="url(#suit1)"/>
    <!-- Crisp White Shirt V & Bowtie -->
    <polygon points="262,332 316,332 292,475" fill="#ffffff"/>
    <path d="M268 356 L290 366 L312 356 L312 378 L290 368 L268 378 Z" fill="#0a0a0a"/>
    <!-- Satin Peak Lapels -->
    <path d="M258 332 L232 396 L284 482 L262 332 Z" fill="#2b2b32"/>
    <path d="M320 332 L346 396 L296 482 L316 332 Z" fill="#2b2b32"/>
    <!-- Crimson Pocket Square -->
    <polygon points="328,426 356,418 352,436 326,438" fill="#ff211e"/>
    <!-- Groom Left Arm (Hand in Pocket) -->
    <path d="M210 342 L152 496 L195 612 L236 592 L208 492 L238 410 Z" fill="#131317"/>
    <!-- Neck & Head -->
    <rect x="266" y="276" width="44" height="62" rx="14" fill="url(#skin1)"/>
    <path d="M242 204 Q242 146 290 146 Q338 146 338 204 L334 256 Q330 296 290 300 Q250 296 246 256 Z" fill="url(#skin1)"/>
    <!-- Sharp Modern Hair -->
    <path d="M238 214 Q232 142 288 134 Q346 130 348 196 Q344 218 334 216 Q326 176 286 176 Q254 176 246 218 Z" fill="#111114"/>
    <!-- Editorial Facial Shadow Lines -->
    <path d="M268 220 L282 220 M302 220 L318 220" stroke="#181818" stroke-width="4" stroke-linecap="round"/>
    <path d="M282 266 Q294 272 308 265" stroke="#9e6d52" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- Rim Light Edge -->
    <path d="M210 342 L152 496 L192 608" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" fill="none"/>

    <!-- BRIDE (RIGHT, OVERLAPPING FOR DEPTH) -->
    <!-- Flowing Architectural Gown Skirt -->
    <path d="M466 535 L584 535 L736 1168 L352 1168 Z" fill="url(#gown1)"/>
    <!-- Dramatic Gown Folds -->
    <path d="M510 545 L452 1168 L522 1168 L538 545 Z" fill="#e6dfd4" opacity="0.72"/>
    <path d="M565 545 L635 1168 L692 1168 L584 545 Z" fill="#d4cabd" opacity="0.65"/>
    <path d="M485 550 L398 1168" stroke="#ffffff" stroke-width="5" opacity="0.8"/>
    <!-- Sculptural Satin Bodice & Structured Off-Shoulder Wrap -->
    <path d="M454 378 Q526 354 596 378 L584 542 L466 542 Z" fill="#faf7f2"/>
    <path d="M430 388 Q526 346 624 388 L606 436 Q526 404 446 436 Z" fill="#ffffff" stroke="#e4ddd2" stroke-width="2"/>
    <!-- Crimson Satin Ribbon Accent at Waist -->
    <rect x="464" y="524" width="122" height="14" fill="#ff211e"/>
    <!-- Arms -->
    <path d="M446 410 L394 522 L454 568 L474 542 L434 514 L468 432 Z" fill="url(#skin1)"/>
    <path d="M604 410 L654 536 L588 574 L574 546 L614 522 L584 432 Z" fill="url(#skin1)"/>
    <!-- Neck & Shoulders -->
    <path d="M498 294 L550 294 L558 374 Q525 388 492 374 Z" fill="url(#skin1)"/>
    <!-- Head & Sleek Modern Updo -->
    <circle cx="546" cy="184" r="36" fill="#141418"/>
    <path d="M478 214 Q478 156 524 156 Q570 156 570 214 L564 264 Q556 304 524 306 Q492 304 484 264 Z" fill="url(#skin1)"/>
    <path d="M474 222 Q472 152 524 148 Q576 152 574 222 Q560 184 524 184 Q488 184 474 222 Z" fill="#141418"/>
    <!-- Pearl Earrings -->
    <circle cx="478" cy="256" r="5" fill="#ffffff"/>
    <circle cx="570" cy="256" r="5" fill="#ffffff"/>
    <!-- Delicate Editorial Features -->
    <path d="M498 228 Q507 224 516 228 M532 228 Q541 224 550 228" stroke="#1b1b1b" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M512 270 Q524 277 536 270" stroke="#c84343" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <!-- Translucent Flowing Editorial Veil -->
    <path d="M558 174 Q690 250 755 540 Q690 490 618 440 Q646 310 554 205 Z" fill="#ffffff" fill-opacity="0.34" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2"/>
  </g>
</svg>`;
}

function makeHero2Svg() {
  // Pose 02: Intimate Diagonal Editorial — Groom & Bride leaning gently close + Single Red Calla Lily
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="suit2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#202026"/>
      <stop offset="100%" stop-color="#070709"/>
    </linearGradient>
    <linearGradient id="silk2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="#f5f3ef"/>
      <stop offset="100%" stop-color="#ded8ce"/>
    </linearGradient>
    <linearGradient id="skin2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eac6aa"/>
      <stop offset="100%" stop-color="#ce9d7b"/>
    </linearGradient>
    <filter id="drop2" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000000" flood-opacity="0.28"/>
    </filter>
  </defs>
  <g filter="url(#drop2)">
    <!-- GROOM LEANING RIGHT -->
    <path d="M276 690 L388 690 L414 1155 L344 1155 L332 880 L306 1155 L240 1155 Z" fill="#0b0b0e"/>
    <path d="M254 344 Q338 320 412 356 L456 472 L404 705 L242 705 L212 456 Z" fill="url(#suit2)"/>
    <!-- Open Collar Crisp White Shirt -->
    <polygon points="318,334 380,342 356,482" fill="#ffffff"/>
    <path d="M312 334 L286 398 L348 486 L322 334 Z" fill="#2c2c34"/>
    <path d="M382 342 L408 408 L360 486 L376 342 Z" fill="#2c2c34"/>
    <!-- Groom Arm Embracing Waist -->
    <path d="M402 368 L516 488 L496 544 L388 468 Z" fill="#141418"/>
    <!-- Neck & Head Tilted Slightly Right -->
    <g transform="rotate(6 348 245)">
      <rect x="326" y="276" width="44" height="62" rx="14" fill="url(#skin2)"/>
      <path d="M302 204 Q302 146 350 146 Q398 146 398 204 L394 256 Q388 296 350 300 Q312 296 306 256 Z" fill="url(#skin2)"/>
      <path d="M298 214 Q296 140 352 134 Q408 134 406 202 Q396 218 390 214 Q382 174 348 174 Q314 174 306 218 Z" fill="#101014"/>
      <path d="M332 224 L348 224 M364 224 L380 224" stroke="#181818" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M346 266 Q358 274 372 265" stroke="#9e6d52" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>

    <!-- BRIDE LEANING LEFT IN SILK COLUMN GOWN -->
    <path d="M454 516 L584 516 L660 1162 L386 1162 Z" fill="url(#silk2)"/>
    <path d="M494 522 L448 1162 L512 1162 L532 522 Z" fill="#e9e2d8" opacity="0.72"/>
    <path d="M450 378 Q522 356 592 384 L584 526 L454 526 Z" fill="#ffffff"/>
    <!-- Minimalist Asymmetric Shoulder Strap -->
    <path d="M542 354 L592 384 L564 424 L528 370 Z" fill="#f2ede6"/>
    <!-- Head Tilted Gently Left -->
    <g transform="rotate(-7 518 248)">
      <path d="M494 294 L544 294 L550 374 Q520 388 490 374 Z" fill="url(#skin2)"/>
      <!-- Soft Flowing Hair -->
      <path d="M466 226 Q464 150 522 148 Q582 150 584 246 Q590 330 568 380 L534 366 Q550 300 546 240 Z" fill="#16161b"/>
      <path d="M474 218 Q474 162 520 162 Q564 162 564 218 L558 266 Q550 304 518 306 Q486 304 478 266 Z" fill="url(#skin2)"/>
      <path d="M470 220 Q474 156 522 154 Q568 156 568 220 Q554 188 520 188 Q488 188 470 220 Z" fill="#16161b"/>
      <path d="M492 228 Q501 224 510 228 M524 228 Q533 224 542 228" stroke="#1c1c1c" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M506 270 Q518 278 530 270" stroke="#cc3b3b" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <!-- Bride Arms Holding Single Dramatic Red Calla Lily -->
    <path d="M454 398 L412 518 L478 566 L496 538 L448 504 L476 426 Z" fill="url(#skin2)"/>
    <path d="M588 408 L602 526 L514 568 L502 540 L566 512 L564 430 Z" fill="url(#skin2)"/>
    <!-- Single Red Calla Lily Accent -->
    <path d="M484 558 L442 668" stroke="#1f5a38" stroke-width="5" stroke-linecap="round"/>
    <path d="M486 556 Q466 502 514 482 Q528 522 492 558 Z" fill="#ff211e"/>
    <path d="M495 538 L508 504" stroke="#fdd35c" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>`;
}

function makeHero3Svg() {
  // Pose 03: Midnight Crimson Formal — Black Tux + Glamorous Deep Crimson Velvet Gown
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="velvet3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c91822"/>
      <stop offset="48%" stop-color="#7d0b14"/>
      <stop offset="100%" stop-color="#3a0409"/>
    </linearGradient>
    <linearGradient id="tux3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#19191d"/>
      <stop offset="100%" stop-color="#050507"/>
    </linearGradient>
    <linearGradient id="skin3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e7c1a2"/>
      <stop offset="100%" stop-color="#c99573"/>
    </linearGradient>
    <filter id="drop3" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#000000" flood-opacity="0.42"/>
    </filter>
  </defs>
  <g filter="url(#drop3)">
    <!-- GROOM BEHIND RIGHT -->
    <path d="M446 680 L558 680 L580 1160 L512 1160 L500 870 L478 1160 L414 1160 Z" fill="#09090b"/>
    <path d="M424 332 Q502 308 584 338 L628 450 L588 696 L418 696 L390 444 Z" fill="url(#tux3)"/>
    <polygon points="484,324 538,324 510,486" fill="#f7f5f0"/>
    <!-- Sleek Black Necktie -->
    <polygon points="504,352 518,352 522,474 511,488 500,474" fill="#0c0c0e"/>
    <!-- Gold Tie Clip -->
    <rect x="502" y="408" width="18" height="4" fill="#fdd35c"/>
    <rect x="488" y="268" width="44" height="62" rx="14" fill="url(#skin3)"/>
    <path d="M464 198 Q464 140 512 140 Q560 140 560 198 L556 250 Q550 290 512 294 Q474 290 468 250 Z" fill="url(#skin3)"/>
    <path d="M460 206 Q458 134 514 128 Q568 128 568 196 Q560 212 552 210 Q544 170 510 170 Q478 170 468 210 Z" fill="#0f0f12"/>
    <path d="M488 214 L504 214 M520 214 L536 214" stroke="#181818" stroke-width="3.8" stroke-linecap="round"/>

    <!-- BRIDE FOREGROUND LEFT IN DRAMATIC CRIMSON VELVET COUTURE -->
    <path d="M308 520 L432 520 L558 1168 L178 1168 Z" fill="url(#velvet3)"/>
    <!-- Velvet Highlights & Dramatic High Slit Shadow -->
    <path d="M352 528 L296 1168 L368 1168 L384 528 Z" fill="#a8121c" opacity="0.55"/>
    <path d="M410 532 L494 1168" stroke="#ff5252" stroke-opacity="0.32" stroke-width="6"/>
    <!-- Sculpted Strapless Velvet Bodice -->
    <path d="M304 388 Q368 416 436 388 L432 530 L308 530 Z" fill="url(#velvet3)"/>
    <!-- Gold Couture Waist Accent -->
    <path d="M306 516 L434 516 L432 528 L308 528 Z" fill="#fdd35c"/>
    <!-- Opera Gloves in Black -->
    <path d="M304 412 L252 536 L306 604 L334 584 L294 528 L322 442 Z" fill="#0d0d10"/>
    <path d="M434 412 L486 524 L424 580 L404 556 L448 518 L416 442 Z" fill="#0d0d10"/>
    <!-- Neck & Head -->
    <path d="M342 300 L394 300 L402 386 Q368 400 334 386 Z" fill="url(#skin3)"/>
    <!-- Gold Choker Necklace -->
    <path d="M340 342 Q368 356 396 342" stroke="#fdd35c" stroke-width="4" fill="none"/>
    <path d="M320 220 Q320 162 368 162 Q414 162 414 220 L408 268 Q400 308 368 310 Q336 308 328 268 Z" fill="url(#skin3)"/>
    <!-- Glamorous Side-Swept Waves -->
    <path d="M312 224 Q312 152 370 150 Q426 152 424 236 Q426 308 394 344 L382 322 Q398 278 398 228 Q386 190 352 192 Q324 196 318 232 Z" fill="#121216"/>
    <path d="M342 232 Q350 228 358 232 M376 232 Q384 228 392 232" stroke="#181818" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M354 274 Q368 282 382 274" stroke="#b5121b" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;
}

function makeHero4Svg() {
  // Pose 04: Pop-Art Modern Joy — Stylish Sunglasses Blazer + Short Modern Couture Dress & Fluttering Veil
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="blazer4" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#222228"/>
      <stop offset="100%" stop-color="#0a0a0d"/>
    </linearGradient>
    <linearGradient id="mini4" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#e9e3d8"/>
    </linearGradient>
    <linearGradient id="skin4" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ecc7aa"/>
      <stop offset="100%" stop-color="#d09e7d"/>
    </linearGradient>
    <filter id="drop4" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000000" flood-opacity="0.26"/>
    </filter>
  </defs>
  <g filter="url(#drop4)">
    <!-- DYNAMIC FLUTTERING VEIL BEHIND COUPLE -->
    <path d="M555 182 Q730 140 835 280 Q785 435 660 465 Q700 320 562 225 Z" fill="#ffffff" fill-opacity="0.48" stroke="#ffffff" stroke-width="2.5"/>

    <!-- GROOM STRIDING LEFT -->
    <path d="M236 680 L346 680 L398 1132 L334 1138 L294 868 L236 1138 L174 1128 Z" fill="#101014"/>
    <path d="M172 1128 L244 1138 L248 1166 L154 1160 Z" fill="#ffffff" stroke="#111" stroke-width="3"/>
    <path d="M332 1138 L408 1130 L424 1160 L330 1166 Z" fill="#ffffff" stroke="#111" stroke-width="3"/>
    <!-- Oversized Chic Black Blazer over White Tee -->
    <path d="M204 348 Q286 324 364 352 L408 468 L368 692 L198 692 L166 456 Z" fill="url(#blazer4)"/>
    <rect x="256" y="346" width="66" height="332" fill="#ffffff"/>
    <!-- Groom Holding Bride Hand -->
    <path d="M358 370 L452 522 L428 552 L340 448 Z" fill="#141418"/>
    <rect x="268" y="280" width="44" height="62" rx="14" fill="url(#skin4)"/>
    <path d="M244 208 Q244 150 292 150 Q340 150 340 208 L336 258 Q330 298 292 302 Q254 298 248 258 Z" fill="url(#skin4)"/>
    <path d="M240 214 Q236 140 294 136 Q350 136 348 206 Q336 176 292 176 Q256 176 248 214 Z" fill="#111115"/>
    <!-- Sleek Black Editorial Sunglasses -->
    <rect x="254" y="212" width="34" height="18" rx="4" fill="#050505"/>
    <rect x="296" y="212" width="34" height="18" rx="4" fill="#050505"/>
    <line x1="288" y1="218" x2="296" y2="218" stroke="#050505" stroke-width="3"/>
    <!-- Joyful Smile -->
    <path d="M276 264 Q292 280 310 264 Z" fill="#ffffff"/>

    <!-- BRIDE JOYFUL WALKING RIGHT -->
    <!-- Legs & Heels -->
    <path d="M510 785 L552 785 L524 1126 L486 1126 Z" fill="url(#skin4)"/>
    <path d="M570 785 L612 785 L654 1126 L614 1126 Z" fill="url(#skin4)"/>
    <path d="M484 1124 L530 1124 L544 1164 L478 1164 Z" fill="#ff211e"/>
    <path d="M610 1124 L658 1124 L676 1164 L608 1164 Z" fill="#ff211e"/>
    <!-- Sculptural Short Modern Couture Dress -->
    <path d="M498 518 L616 518 L684 806 L446 806 Z" fill="url(#mini4)"/>
    <path d="M534 522 L502 806 L562 806 L574 522 Z" fill="#ece5da" opacity="0.72"/>
    <path d="M494 384 Q556 362 620 384 L616 524 L498 524 Z" fill="#ffffff"/>
    <!-- Dramatic Bow at Shoulder -->
    <path d="M606 376 L668 352 L658 416 Z" fill="#ffffff" stroke="#e2dbd0" stroke-width="2"/>
    <!-- Hand Holding Groom -->
    <path d="M498 408 L428 532 L454 554 L512 448 Z" fill="url(#skin4)"/>
    <path d="M616 408 L684 486 L658 512 L598 442 Z" fill="url(#skin4)"/>
    <!-- Head -->
    <path d="M532 296 L580 296 L586 378 Q556 392 526 378 Z" fill="url(#skin4)"/>
    <path d="M510 218 Q510 160 556 160 Q602 160 602 218 L596 266 Q588 304 556 306 Q524 304 516 266 Z" fill="url(#skin4)"/>
    <path d="M506 222 Q508 152 558 150 Q610 152 608 222 Q592 186 556 186 Q522 186 506 222 Z" fill="#15151a"/>
    <!-- Chic Cat-Eye Sunglasses -->
    <path d="M518 218 L552 222 L548 238 L522 236 Z" fill="#ff211e"/>
    <path d="M560 222 L594 218 L590 236 L564 238 Z" fill="#ff211e"/>
    <path d="M540 266 Q556 282 574 266 Z" fill="#ffffff"/>
  </g>
</svg>`;
}

function makeSoloBaraSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="sb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e1e24"/>
      <stop offset="100%" stop-color="#060608"/>
    </linearGradient>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eac4a6"/>
      <stop offset="100%" stop-color="#cc9976"/>
    </linearGradient>
    <filter id="dsb" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <g filter="url(#dsb)">
    <path d="M350 720 L550 720 L586 1180 L482 1180 L452 910 L422 1180 L318 1180 Z" fill="#0a0a0d"/>
    <path d="M294 378 Q450 326 606 378 L666 565 L592 745 L308 745 L234 565 Z" fill="url(#sb)"/>
    <polygon points="396,356 504,356 450,564" fill="#ffffff"/>
    <path d="M408 394 L450 412 L492 394 L492 432 L450 414 L408 432 Z" fill="#09090b"/>
    <path d="M392 356 L346 454 L440 572 L404 356 Z" fill="#2c2c34"/>
    <path d="M508 356 L554 454 L460 572 L496 356 Z" fill="#2c2c34"/>
    <polygon points="528,484 574,472 568,498 524,502" fill="#ff211e"/>
    <rect x="412" y="280" width="76" height="92" rx="22" fill="url(#sk)"/>
    <path d="M372 192 Q372 108 450 108 Q528 108 528 192 L520 274 Q510 330 450 336 Q390 330 380 274 Z" fill="url(#sk)"/>
    <path d="M364 204 Q358 96 452 90 Q544 90 542 194 Q528 214 516 208 Q502 150 448 150 Q394 150 380 208 Z" fill="#101014"/>
    <path d="M406 218 L434 218 M466 218 L494 218" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <path d="M430 282 Q450 292 472 280" stroke="#99684e" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;
}

function makeSoloSetianiSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f5f0e8"/>
      <stop offset="100%" stop-color="#dcd4c8"/>
    </linearGradient>
    <linearGradient id="sks" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ecc7ab"/>
      <stop offset="100%" stop-color="#cf9e7c"/>
    </linearGradient>
    <filter id="dss" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity="0.3"/>
    </filter>
  </defs>
  <g filter="url(#dss)">
    <path d="M510 155 Q720 265 795 660 Q680 610 578 525 Q620 340 502 195 Z" fill="#ffffff" fill-opacity="0.36" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2.5"/>
    <path d="M352 574 L548 574 L742 1185 L158 1185 Z" fill="url(#sg)"/>
    <path d="M412 580 L330 1185 L438 1185 L466 580 Z" fill="#e8e0d4" opacity="0.7"/>
    <path d="M342 396 Q450 364 558 396 L548 584 L352 584 Z" fill="#ffffff"/>
    <path d="M298 412 Q450 354 602 412 L580 472 Q450 432 320 472 Z" fill="#ffffff" stroke="#e4ddd2" stroke-width="2.5"/>
    <rect x="350" y="564" width="200" height="16" fill="#ff211e"/>
    <path d="M412 292 L488 292 L498 398 Q450 416 402 398 Z" fill="url(#sks)"/>
    <circle cx="494" cy="148" r="46" fill="#141418"/>
    <path d="M382 198 Q382 118 450 118 Q518 118 518 198 L510 272 Q498 326 450 330 Q402 326 390 272 Z" fill="url(#sks)"/>
    <path d="M376 206 Q374 112 450 108 Q526 112 524 206 Q504 156 450 156 Q396 156 376 206 Z" fill="#141418"/>
    <circle cx="382" cy="256" r="7" fill="#ffffff"/>
    <circle cx="518" cy="256" r="7" fill="#ffffff"/>
    <path d="M410 220 Q424 214 438 220 M462 220 Q476 214 490 220" stroke="#1a1a1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M430 278 Q450 290 470 278" stroke="#c83c3c" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;
}

const ASSETS = [
  { name: 'hero-1.png', svg: makeHero1Svg() },
  { name: 'hero-2.png', svg: makeHero2Svg() },
  { name: 'hero-3.png', svg: makeHero3Svg() },
  { name: 'hero-4.png', svg: makeHero4Svg() },
  { name: 'solo-bara.png', svg: makeSoloBaraSvg() },
  { name: 'solo-setiani.png', svg: makeSoloSetianiSvg() },
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const item of ASSETS) {
    const outPath = path.join(OUT_DIR, item.name);
    await sharp(Buffer.from(item.svg))
      .png({ compressionLevel: 9, palette: false })
      .toFile(outPath);
    console.log(`Generated transparent PNG: ${outPath}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
