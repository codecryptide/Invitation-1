/**
 * Generates true RGBA transparent-background Nusantara Maritime Wedding PNG placeholders
 * matching the exact Coral-Rose, Seafoam-Turquoise & Woven Gold attire in the reference video.
 *
 * Replace any file in public/images/prewed/ with your real cutout prewedding .png photos anytime!
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/images/prewed');

function makeCoupleNusantara1Svg() {
  // Exact video finale pose: Bride (left) in coral-pink & turquoise silk traditional dress + gold floral crown,
  // Groom (right) in coral-rose beskap, gold songkok, and turquoise-gold flowing sarung!
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="coralSilk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f5989d"/>
      <stop offset="55%" stop-color="#e4727c"/>
      <stop offset="100%" stop-color="#c95663"/>
    </linearGradient>
    <linearGradient id="tealSarong" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#79ddd2"/>
      <stop offset="50%" stop-color="#47b8af"/>
      <stop offset="100%" stop-color="#2e8b88"/>
    </linearGradient>
    <linearGradient id="goldOrn" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae199"/>
      <stop offset="50%" stop-color="#d7a84e"/>
      <stop offset="100%" stop-color="#9e7429"/>
    </linearGradient>
    <linearGradient id="skinWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2cfb3"/>
      <stop offset="100%" stop-color="#d8a886"/>
    </linearGradient>
    <filter id="softDrop" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#1a1432" flood-opacity="0.32"/>
    </filter>
  </defs>

  <g filter="url(#softDrop)" stroke="#5b3a3a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <!-- GROOM (RIGHT) — Coral Beskap, Gold Songkok, Flowing Turquoise Tenun Sarong -->
    <!-- Flowing Turquoise Silk Scarf / Sash -->
    <path d="M510 580 Q655 595 755 695 Q690 745 585 695 Q615 760 665 815 Q570 795 510 715 Z" fill="url(#tealSarong)" opacity="0.95"/>
    <!-- Trousers -->
    <path d="M462 700 L592 700 L618 1125 L550 1125 L532 885 L506 1125 L438 1125 Z" fill="#2c7b78"/>
    <!-- Shoes -->
    <path d="M432 1122 L512 1122 Q518 1158 430 1158 Q414 1144 432 1122 Z" fill="#4f3529"/>
    <path d="M548 1122 L626 1122 Q642 1144 624 1158 L544 1158 Z" fill="#4f3529"/>
    <!-- Woven Turquoise & Gold Tenun Sarong Wrap -->
    <path d="M446 572 L606 572 L628 845 Q530 870 432 845 Z" fill="url(#tealSarong)"/>
    <line x1="444" y1="640" x2="612" y2="640" stroke="#fae199" stroke-width="3.5"/>
    <line x1="438" y1="720" x2="620" y2="720" stroke="#fae199" stroke-width="3.5"/>
    <line x1="435" y1="795" x2="624" y2="795" stroke="#e8848c" stroke-width="4.5"/>
    <!-- Coral-Rose Beskap Jacket -->
    <path d="M444 374 Q526 346 608 378 L656 508 L610 618 L438 618 L408 492 Z" fill="url(#coralSilk)"/>
    <!-- Gold Embroidered Lapel & Keris Detail -->
    <path d="M500 364 L528 456 L558 364" fill="none" stroke="url(#goldOrn)" stroke-width="5"/>
    <line x1="528" y1="456" x2="528" y2="612" stroke="#fae199" stroke-width="3"/>
    <circle cx="542" cy="488" r="4.5" fill="#fae199"/>
    <circle cx="542" cy="522" r="4.5" fill="#fae199"/>
    <circle cx="542" cy="556" r="4.5" fill="#fae199"/>
    <!-- Ceremonial Gold Keris Hilt at Waist -->
    <path d="M492 558 L552 608 L542 622 L482 572 Z" fill="url(#goldOrn)"/>
    <!-- Groom Right Arm Resting Warmly -->
    <path d="M604 390 L666 534 L594 598 L572 568 L618 524 L578 442 Z" fill="url(#coralSilk)"/>
    <ellipse cx="578" cy="588" rx="18" ry="14" fill="url(#skinWarm)"/>
    <!-- Groom Neck & Head -->
    <rect x="502" y="302" width="46" height="66" rx="16" fill="url(#skinWarm)"/>
    <path d="M476 236 Q476 178 526 178 Q576 178 576 236 L570 288 Q562 328 526 332 Q490 328 482 288 Z" fill="url(#skinWarm)"/>
    <!-- Traditional Gold Songkok / Peci Nusantara -->
    <path d="M472 232 L486 154 Q526 122 566 154 L580 232 Q526 218 472 232 Z" fill="url(#goldOrn)"/>
    <path d="M476 216 Q526 202 576 216" fill="none" stroke="#8f1f3a" stroke-width="4"/>
    <polygon points="526,144 536,166 526,184 516,166" fill="#fff3c4"/>

    <!-- BRIDE (LEFT, LEANING WARMLY INTO GROOM) — Coral Silk Kebaya/Baju Bodo + Turquoise Tenun Sarong + Gold Crown -->
    <!-- Flowing Coral-Pink Transparent Silk Selendang / Stole -->
    <path d="M262 436 Q180 540 164 670 Q216 704 268 620 Z" fill="#f3a6ae" fill-opacity="0.72"/>
    <!-- Woven Turquoise & Coral Traditional Skirt -->
    <path d="M276 610 L424 610 L452 1142 L238 1142 Z" fill="url(#tealSarong)"/>
    <!-- Woven Horizontal Gold & Coral Heritage Bands on Skirt -->
    <path d="M268 710 L432 710" stroke="#fae199" stroke-width="5"/>
    <path d="M260 820 L438 820" stroke="#e8848c" stroke-width="14"/>
    <path d="M254 920 L444 920" stroke="#fae199" stroke-width="5"/>
    <path d="M246 1030 L448 1030" stroke="#e8848c" stroke-width="18"/>
    <path d="M242 1085 L450 1085" stroke="#fae199" stroke-width="4"/>
    <!-- Bride Translucent Coral-Pink Baju Bodo / Kebaya Top -->
    <path d="M276 410 Q352 382 430 412 L446 626 Q352 650 256 626 Z" fill="url(#coralSilk)"/>
    <!-- Gold Necklace & Filigree Belt -->
    <path d="M312 406 Q352 456 394 406" fill="none" stroke="url(#goldOrn)" stroke-width="7"/>
    <path d="M322 418 Q352 472 384 418" fill="none" stroke="#fae199" stroke-width="3.5"/>
    <rect x="272" y="596" width="156" height="18" rx="4" fill="url(#goldOrn)"/>
    <!-- Bride Arms Clasping Groom's Arm -->
    <path d="M282 432 L238 548 L314 606 L334 580 L282 542 L310 458 Z" fill="url(#coralSilk)"/>
    <path d="M418 434 L484 532 L456 566 L396 482 Z" fill="url(#coralSilk)"/>
    <ellipse cx="476" cy="558" rx="16" ry="12" fill="url(#skinWarm)"/>
    <!-- Neck & Head -->
    <rect x="330" y="328" width="42" height="62" rx="14" fill="url(#skinWarm)"/>
    <!-- Traditional Dark Sanggul Hair + Floral Gold Headpiece (Bando/Siger) -->
    <circle cx="318" cy="244" r="38" fill="#2c1f24"/>
    <path d="M306 254 Q306 196 352 196 Q398 196 398 254 L392 302 Q384 338 352 340 Q320 338 312 302 Z" fill="url(#skinWarm)"/>
    <path d="M302 258 Q302 188 352 186 Q402 188 400 258 Q384 222 352 222 Q320 222 302 258 Z" fill="#2c1f24"/>
    <!-- Delicate Gold Crown & Pearl Pins matching the video illustration! -->
    <path d="M304 224 Q352 178 400 224" fill="none" stroke="url(#goldOrn)" stroke-width="9"/>
    <circle cx="314" cy="184" r="7" fill="#fae199"/>
    <circle cx="336" cy="166" r="8" fill="#fae199"/>
    <circle cx="362" cy="164" r="8" fill="#fae199"/>
    <circle cx="386" cy="178" r="7" fill="#fae199"/>
    <circle cx="306" cy="288" r="5.5" fill="#fae199"/>
    <circle cx="396" cy="288" r="5.5" fill="#fae199"/>
  </g>
</svg>`;
}

function makeCoupleNusantara2Svg() {
  // Pose 02: Romantic Side-by-Side Walking by the Sea in Ivory-Cream & Turquoise Coastal Attire
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="ivoryCoat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fdf9f1"/>
      <stop offset="60%" stop-color="#efe3ce"/>
      <stop offset="100%" stop-color="#d8c3a3"/>
    </linearGradient>
    <linearGradient id="roseSilk2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7b2b8"/>
      <stop offset="55%" stop-color="#e6828d"/>
      <stop offset="100%" stop-color="#c45c69"/>
    </linearGradient>
    <linearGradient id="seaTeal2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8ae5da"/>
      <stop offset="100%" stop-color="#389e9a"/>
    </linearGradient>
    <linearGradient id="skin2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2cfb3"/>
      <stop offset="100%" stop-color="#d7a684"/>
    </linearGradient>
    <filter id="drop2" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#2b3d3b" flood-opacity="0.24"/>
    </filter>
  </defs>
  <g filter="url(#drop2)" stroke="#5b3a3a" stroke-width="2.5" stroke-linejoin="round">
    <!-- GROOM LEFT in Warm Ivory Coastal Suit + Maroon Tie & Gold Brooch -->
    <path d="M262 678 L384 678 L412 1142 L342 1142 L328 872 L302 1142 L236 1142 Z" fill="#3a605e"/>
    <path d="M236 356 Q326 328 408 360 L446 492 L404 692 L240 692 L204 476 Z" fill="url(#ivoryCoat)"/>
    <polygon points="308,346 364,352 336,482" fill="#ffffff"/>
    <polygon points="330,368 344,368 348,468 336,482 326,468" fill="#8f1f3a"/>
    <path d="M396 382 L494 504 L472 544 L382 466 Z" fill="url(#ivoryCoat)"/>
    <rect x="314" y="282" width="44" height="64" rx="14" fill="url(#skin2)"/>
    <path d="M288 214 Q288 158 336 158 Q384 158 384 214 L380 264 Q374 302 336 306 Q298 302 292 264 Z" fill="url(#skin2)"/>
    <path d="M284 222 Q284 150 338 144 Q394 146 392 212 Q378 182 336 182 Q300 182 292 222 Z" fill="#2c2226"/>

    <!-- BRIDE RIGHT in Flowing Pastel Seafoam & Coral Bouquet Dress -->
    <path d="M466 534 L594 534 L708 1148 L382 1148 Z" fill="url(#ivoryCoat)"/>
    <path d="M510 540 L452 1148 L526 1148 L544 540 Z" fill="url(#seaTeal2)" opacity="0.38"/>
    <path d="M462 390 Q530 366 600 394 L594 542 L466 542 Z" fill="url(#roseSilk2)"/>
    <rect x="466" y="524" width="128" height="16" fill="#d7a84e"/>
    <path d="M498 304 L550 304 L556 386 Q526 398 494 386 Z" fill="url(#skin2)"/>
    <path d="M478 228 Q478 172 526 172 Q572 172 572 228 L566 276 Q558 312 526 314 Q494 312 486 276 Z" fill="url(#skin2)"/>
    <path d="M472 234 Q474 164 528 162 Q582 166 584 252 Q590 326 566 376 L544 358 Q560 296 558 238 Q544 202 518 202 Q488 202 472 234 Z" fill="#2c2226"/>
    <!-- Delicate Coral & White Coastal Bouquet -->
    <circle cx="478" cy="542" r="24" fill="#e8848c"/>
    <circle cx="504" cy="532" r="20" fill="#fdf9f1"/>
    <circle cx="494" cy="560" r="18" fill="#8f1f3a"/>
    <path d="M452 558 L428 588 M522 556 L544 584" stroke="#3c9b92" stroke-width="5"/>
  </g>
</svg>`;
}

function makeCoupleNusantara3Svg() {
  // Pose 03: Evening Maritime Gala — Deep Maroon-Burgundy & Gold Songket Elegance
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="maroonVelv" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a82644"/>
      <stop offset="55%" stop-color="#7b1831"/>
      <stop offset="100%" stop-color="#4d0d1f"/>
    </linearGradient>
    <linearGradient id="navyIndigo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#352b63"/>
      <stop offset="100%" stop-color="#1d183b"/>
    </linearGradient>
    <linearGradient id="gold3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae199"/>
      <stop offset="100%" stop-color="#c4943a"/>
    </linearGradient>
    <linearGradient id="skin3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1ceb2"/>
      <stop offset="100%" stop-color="#d5a381"/>
    </linearGradient>
    <filter id="drop3" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#191334" flood-opacity="0.34"/>
    </filter>
  </defs>
  <g filter="url(#drop3)" stroke="#3e242c" stroke-width="2.5" stroke-linejoin="round">
    <!-- GROOM RIGHT in Starlit Indigo Evening Beskap + Gold Songket Wrap -->
    <path d="M446 680 L562 680 L584 1152 L516 1152 L502 872 L478 1152 L414 1152 Z" fill="#1b1636"/>
    <path d="M424 342 Q504 316 586 348 L628 468 L588 700 L418 700 L390 452 Z" fill="url(#navyIndigo)"/>
    <path d="M478 336 L512 456 L546 336" fill="none" stroke="url(#gold3)" stroke-width="5"/>
    <rect x="488" y="274" width="44" height="62" rx="14" fill="url(#skin3)"/>
    <path d="M464 206 Q464 148 512 148 Q560 148 560 206 L556 258 Q550 296 512 300 Q474 296 468 258 Z" fill="url(#skin3)"/>
    <path d="M460 212 Q462 140 514 136 Q568 136 568 202 Q554 176 512 176 Q476 176 468 212 Z" fill="#231c24"/>

    <!-- BRIDE LEFT in Deep Maroon-Berry Couture Songket Gown -->
    <path d="M308 524 L434 524 L560 1158 L176 1158 Z" fill="url(#maroonVelv)"/>
    <path d="M276 820 L486 820" stroke="#fae199" stroke-width="4" opacity="0.8"/>
    <path d="M240 960 L516 960" stroke="#6bd2c6" stroke-width="7" opacity="0.75"/>
    <path d="M214 1060 L536 1060" stroke="#fae199" stroke-width="4" opacity="0.8"/>
    <path d="M304 394 Q370 420 436 394 L434 532 L308 532 Z" fill="url(#maroonVelv)"/>
    <rect x="306" y="516" width="130" height="16" fill="url(#gold3)"/>
    <path d="M342 304 L394 304 L402 390 Q368 402 334 390 Z" fill="url(#skin3)"/>
    <path d="M342 344 Q368 358 394 344" stroke="#fae199" stroke-width="4.5" fill="none"/>
    <path d="M320 224 Q320 166 368 166 Q414 166 414 224 L408 272 Q400 310 368 312 Q336 310 328 272 Z" fill="url(#skin3)"/>
    <path d="M312 228 Q314 156 370 154 Q426 156 424 238 Q426 308 394 344 L382 322 Q398 278 398 228 Q386 192 352 194 Q324 198 318 234 Z" fill="#231c24"/>
  </g>
</svg>`;
}

function makeCoupleNusantara4Svg() {
  // Pose 04: Joyful Beachside Breeze — Cream & Coral Casual Prewed with Fluttering Veil
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="sandLinen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f9f2e4"/>
      <stop offset="100%" stop-color="#dec9a8"/>
    </linearGradient>
    <linearGradient id="coralBreeze" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7b4ba"/>
      <stop offset="100%" stop-color="#e37c86"/>
    </linearGradient>
    <linearGradient id="skin4" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2cfb3"/>
      <stop offset="100%" stop-color="#d6a483"/>
    </linearGradient>
    <filter id="drop4" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#2a353b" flood-opacity="0.24"/>
    </filter>
  </defs>
  <g filter="url(#drop4)" stroke="#5b3a3a" stroke-width="2.4" stroke-linejoin="round">
    <!-- Fluttering Translucent Sea-Breeze Veil -->
    <path d="M555 186 Q735 142 840 282 Q788 438 662 466 Q702 322 562 226 Z" fill="#fdf9f1" fill-opacity="0.58"/>
    <!-- GROOM LEFT in Beach Linen Suit -->
    <path d="M236 680 L346 680 L398 1132 L334 1138 L294 868 L236 1138 L174 1128 Z" fill="#469e99"/>
    <path d="M204 352 Q286 328 364 356 L408 470 L368 692 L198 692 L166 458 Z" fill="url(#sandLinen)"/>
    <rect x="262" y="350" width="60" height="330" fill="#ffffff"/>
    <path d="M358 374 L452 524 L428 552 L340 448 Z" fill="url(#sandLinen)"/>
    <rect x="268" y="282" width="44" height="62" rx="14" fill="url(#skin4)"/>
    <path d="M244 210 Q244 152 292 152 Q340 152 340 210 L336 260 Q330 300 292 304 Q254 300 248 260 Z" fill="url(#skin4)"/>
    <path d="M240 216 Q238 142 294 138 Q350 138 348 208 Q334 178 292 178 Q256 178 248 216 Z" fill="#2c2226"/>

    <!-- BRIDE RIGHT in Breezy Coral-Cream Midi Dress -->
    <path d="M510 785 L552 785 L524 1126 L486 1126 Z" fill="url(#skin4)"/>
    <path d="M570 785 L612 785 L654 1126 L614 1126 Z" fill="url(#skin4)"/>
    <path d="M498 518 L616 518 L692 820 L440 820 Z" fill="url(#coralBreeze)"/>
    <path d="M494 388 Q556 364 620 388 L616 524 L498 524 Z" fill="#fdf9f1"/>
    <path d="M498 410 L428 532 L454 554 L512 450 Z" fill="url(#skin4)"/>
    <path d="M532 298 L580 298 L586 380 Q556 394 526 380 Z" fill="url(#skin4)"/>
    <path d="M510 220 Q510 162 556 162 Q602 162 602 220 L596 268 Q588 306 556 308 Q524 306 516 268 Z" fill="url(#skin4)"/>
    <path d="M506 224 Q508 154 558 152 Q610 154 608 224 Q592 188 556 188 Q522 188 506 224 Z" fill="#2c2226"/>
  </g>
</svg>`;
}

function makeSoloBaraSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="coralB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f4979d"/>
      <stop offset="100%" stop-color="#cf5d6a"/>
    </linearGradient>
    <linearGradient id="tealB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#76dcd1"/>
      <stop offset="100%" stop-color="#31908c"/>
    </linearGradient>
    <linearGradient id="goldB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae199"/>
      <stop offset="100%" stop-color="#b98932"/>
    </linearGradient>
    <linearGradient id="skB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f2cfb3"/>
      <stop offset="100%" stop-color="#d5a381"/>
    </linearGradient>
  </defs>
  <g stroke="#5b3a3a" stroke-width="3" stroke-linejoin="round">
    <path d="M344 720 L556 720 L590 1180 L482 1180 L452 910 L422 1180 L314 1180 Z" fill="#2d7c79"/>
    <path d="M320 690 L580 690 L608 980 Q450 1010 292 980 Z" fill="url(#tealB)"/>
    <line x1="312" y1="780" x2="588" y2="780" stroke="#fae199" stroke-width="5"/>
    <line x1="304" y1="880" x2="596" y2="880" stroke="#e8848c" stroke-width="8"/>
    <path d="M294 388 Q450 338 606 388 L664 576 L592 735 L308 735 L236 576 Z" fill="url(#coralB)"/>
    <path d="M394 370 L450 512 L506 370" fill="none" stroke="url(#goldB)" stroke-width="7"/>
    <rect x="412" y="286" width="76" height="92" rx="22" fill="url(#skB)"/>
    <path d="M372 204 Q372 122 450 122 Q528 122 528 204 L520 282 Q510 338 450 344 Q390 338 380 282 Z" fill="url(#skB)"/>
    <path d="M366 196 L388 94 Q450 52 512 94 L534 196 Q450 176 366 196 Z" fill="url(#goldB)"/>
    <path d="M372 174 Q450 154 528 174" fill="none" stroke="#8f1f3a" stroke-width="6"/>
  </g>
</svg>`;
}

function makeSoloSetianiSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
  <defs>
    <linearGradient id="coralS" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7a0a7"/>
      <stop offset="100%" stop-color="#d46370"/>
    </linearGradient>
    <linearGradient id="tealS" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7ce0d5"/>
      <stop offset="100%" stop-color="#359792"/>
    </linearGradient>
    <linearGradient id="goldS" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fae199"/>
      <stop offset="100%" stop-color="#b98932"/>
    </linearGradient>
    <linearGradient id="skS" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3d1b6"/>
      <stop offset="100%" stop-color="#d7a685"/>
    </linearGradient>
  </defs>
  <g stroke="#5b3a3a" stroke-width="3" stroke-linejoin="round">
    <path d="M332 612 L568 612 L680 1185 L220 1185 Z" fill="url(#tealS)"/>
    <path d="M294 760 L606 760" stroke="#fae199" stroke-width="6"/>
    <path d="M270 900 L630 900" stroke="#e8848c" stroke-width="18"/>
    <path d="M248 1040 L652 1040" stroke="#fae199" stroke-width="6"/>
    <path d="M316 404 Q450 368 584 404 L574 624 L326 624 Z" fill="url(#coralS)"/>
    <path d="M388 398 Q450 472 512 398" fill="none" stroke="url(#goldS)" stroke-width="9"/>
    <rect x="326" y="604" width="248" height="22" rx="6" fill="url(#goldS)"/>
    <path d="M412 298 L488 298 L498 402 Q450 420 402 402 Z" fill="url(#skS)"/>
    <circle cx="496" cy="176" r="52" fill="#2c1f24"/>
    <path d="M382 204 Q382 126 450 126 Q518 126 518 204 L510 278 Q498 332 450 336 Q402 332 390 278 Z" fill="url(#skS)"/>
    <path d="M376 210 Q376 118 450 114 Q524 118 524 210 Q502 162 450 162 Q398 162 376 210 Z" fill="#2c1f24"/>
    <path d="M374 170 Q450 112 526 170" fill="none" stroke="url(#goldS)" stroke-width="11"/>
    <circle cx="394" cy="118" r="10" fill="#fae199"/>
    <circle cx="428" cy="96" r="11" fill="#fae199"/>
    <circle cx="468" cy="96" r="11" fill="#fae199"/>
    <circle cx="504" cy="116" r="10" fill="#fae199"/>
  </g>
</svg>`;
}

const ASSETS = [
  { name: 'hero-1.png', svg: makeCoupleNusantara1Svg() },
  { name: 'hero-2.png', svg: makeCoupleNusantara2Svg() },
  { name: 'hero-3.png', svg: makeCoupleNusantara3Svg() },
  { name: 'hero-4.png', svg: makeCoupleNusantara4Svg() },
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
    console.log(`Generated Nusantara Maritime PNG: ${outPath}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
