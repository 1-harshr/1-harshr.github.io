/** The launcher icon's scene drawn wide: two green ridges with its hiker standing on the nearer one. */
export function Backdrop() {
  return (
    <svg className="pb-ridges" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path fill="#2c6b50" d="M0 330 170 236 300 312 470 206 640 300 800 176 980 316 1180 120 1330 250 1440 180V560H0Z" />
      <path fill="#3a8a66" d="M0 470 150 392 270 440 430 330 600 452 735 372 900 486 1070 404 1220 474 1350 416 1440 452V560H0Z" />
      <g className="pb-hiker" fill="#fff" transform="translate(655 393) scale(.155)">
        <path d="M420,-379L351,-65q-2,11 -11,18t-20,7q-15,0 -24.5,-11.5T289,-77l114,-583q5,-24 23,-37t38,-13q20,0 37.5,9t28.5,26l39,64q19,32 52.5,57t78.5,39v-55q0,-8 6,-14t14,-6q8,0 14,6t6,14v510q0,8 -6,14t-14,6q-8,0 -14,-6t-6,-14v-394q-51,-11 -96,-39t-80,-69l-29,145 76,72q5,5 7,10.5t2,11.5v253q0,13 -8.5,21.5T550,-40q-13,0 -21.5,-8.5T520,-70v-214l-100,-95ZM270,-448l-46,-9q-12,-2 -18.5,-12.5T201,-492l30,-157q5,-29 31,-44.5t57,-9.5q12,2 19,13t5,23l-38,195q-2,12 -12.5,19t-22.5,5ZM530,-754q-30,0 -51.5,-21.5T457,-827q0,-30 21.5,-51.5T530,-900q30,0 51.5,21.5T603,-827q0,30 -21.5,51.5T530,-754Z" />
      </g>
    </svg>
  );
}
