import { profile } from "./content"

const edge = "M220 1254Q222 1160 238 1079Q250 995 259 922Q263 831 301 812Q332 791 406 759Q480 718 503 708L527 667L522 612Q491 587 488 511Q463 522 451 478Q430 392 449 367Q460 359 482 385L473 334L470 283L470 246L474 223L484 194L480 163Q475 125 505 107L533 86Q565 47 607 66L641 72Q669 52 695 64L724 77L740 92L767 87L794 98L811 119L815 149Q844 171 849 208L846 227L851 243L838 280L828 326L810 394Q836 378 832 408L808 494L793 534L782 580L765 615Q801 660 823 679Q866 690 915 712Q1066 765 1105 784Q1152 806 1148 907Q1192 1018 1205 1193L1205 1254Z"

export function Portrait() {
  return <div className="portrait">
    <svg viewBox="0 0 1320 1280" role="img" aria-label={profile.name}>
      <defs>
        <clipPath id="silhouette"><path d={edge} /></clipPath>
        <linearGradient id="disc" x1="0" y1="0" x2=".24" y2="1">
          <stop stopColor="#82ffcf" /><stop offset=".36" stopColor="#46edb4" />
          <stop offset=".74" stopColor="#1aba91" /><stop offset="1" stopColor="#0a6858" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".62" stopColor="white" /><stop offset=".77" stopColor="white" stopOpacity=".8" />
          <stop offset=".97" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="fade-out"><rect width="1320" height="1280" fill="url(#fade)" /></mask>
        <pattern id="screen" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.4" fill="black" opacity=".23" /></pattern>
      </defs>
      <g mask="url(#fade-out)">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="668" cy="608" r="536" opacity=".18"/>
          <circle cx="668" cy="608" r="492" strokeDasharray="3 10" opacity=".5"/>
          <ellipse cx="668" cy="608" rx="692" ry="267" transform="rotate(-32 668 608)" opacity=".42"/>
        </g>
        <circle cx="668" cy="608" r="448" fill="url(#disc)" />
        <circle cx="668" cy="608" r="448" fill="url(#screen)" />
        <g fill="currentColor" className="nodes">
          <circle cx="230" cy="299" r="8"/><circle cx="1163" cy="402" r="6"/>
          <circle cx="1052" cy="301" r="10"/><circle cx="145" cy="725" r="9"/>
        </g>
        <image href={profile.portrait} width="1254" height="1254" clipPath="url(#silhouette)" style={{filter: "grayscale(1) contrast(1.09) brightness(1.04)"}} />
      </g>
    </svg>
  </div>
}

