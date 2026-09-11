export function InkFilters() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none absolute opacity-0"
    >
      <defs>
        <filter id="fray" x="-30%" y="-12%" width="160%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045 0.7"
            numOctaves="3"
            seed="7"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="frayDry" x="-30%" y="-12%" width="160%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.09 1.1"
            numOctaves="4"
            seed="21"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="frayFine" x="-40%" y="-40%" width="180%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.14 0.9"
            numOctaves="3"
            seed="4"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="frayVert" x="-80%" y="-6%" width="260%" height="112%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.9"
            numOctaves="4"
            seed="13"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="11"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="frayVertDry" x="-90%" y="-8%" width="280%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.09 1.4"
            numOctaves="4"
            seed="31"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="tornPlate" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="3"
            seed="23"
            result="tpWave"
          />
          <feDisplacementMap
            in="SourceAlpha"
            in2="tpWave"
            scale="9"
            xChannelSelector="R"
            yChannelSelector="G"
            result="tpEdge"
          />
          <feComposite in="SourceGraphic" in2="tpEdge" operator="in" />
        </filter>
        <filter id="sheetEdge" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="3"
            seed="23"
            result="seWave"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="seWave"
            scale="8"
            xChannelSelector="R"
            yChannelSelector="G"
            result="seTorn"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.11"
            numOctaves="4"
            seed="9"
            result="seGrain"
          />
          <feDisplacementMap
            in="seTorn"
            in2="seGrain"
            scale="4.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter
          id="sheetEdgeSmall"
          x="-12%"
          y="-18%"
          width="124%"
          height="136%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves="3"
            seed="37"
            result="sesWave"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="sesWave"
            scale="2.6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="sesTorn"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.24"
            numOctaves="4"
            seed="15"
            result="sesGrain"
          />
          <feDisplacementMap
            in="sesTorn"
            in2="sesGrain"
            scale="2.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="brktRough" x="-60%" y="-40%" width="220%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.55"
            numOctaves="4"
            seed="19"
            result="bn"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="bn"
            scale="4.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="ibEdge" x="-60%" y="-40%" width="220%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.55"
            numOctaves="4"
            seed="19"
            result="e"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="e"
            scale="4.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="ibEdgeWorn" x="-65%" y="-45%" width="230%" height="190%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06 0.6"
            numOctaves="4"
            seed="43"
            result="e"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="e"
            scale="6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="brktRoughText" x="-40%" y="-40%" width="180%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.5"
            numOctaves="4"
            seed="19"
            result="tn"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="tn"
            scale="1.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="sgInkRough" x="-20%" y="-25%" width="140%" height="150%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02 0.15"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="3"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 0"
            result="grainAlpha"
          />
          <feComposite
            in="displaced"
            in2="grainAlpha"
            operator="out"
            result="textured"
          />
          <feMerge>
            <feMergeNode in="textured" />
            <feMergeNode in="displaced" />
          </feMerge>
        </filter>
        <clipPath id="sgReveal">
          <rect
            x="-10"
            y="0"
            width="280"
            height="100"
            style={{
              transformOrigin: "0 0",
              transform: "scaleX(0)",
              animation:
                "sig-reveal 1.4s cubic-bezier(.3,.7,.2,1) .3s forwards",
            }}
          />
        </clipPath>
        <filter
          id="brktRoughSmall"
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.08 0.7"
            numOctaves="3"
            seed="19"
            result="tn"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="tn"
            scale="0.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="quoteInkRough" x="-12%" y="-20%" width="126%" height="142%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02 0.14"
            numOctaves="3"
            seed="11"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="4.5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            seed="5"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.28 0"
            result="grainAlpha"
          />
          <feComposite
            in="displaced"
            in2="grainAlpha"
            operator="out"
            result="textured"
          />
          <feMerge>
            <feMergeNode in="textured" />
            <feMergeNode in="displaced" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
