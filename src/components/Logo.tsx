const Logo = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0066cc" />
          <stop offset="100%" stop-color="#004080" />
        </linearGradient>
        <linearGradient id="greenGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#00aa66" />
          <stop offset="100%" stop-color="#006644" />
        </linearGradient>
        <linearGradient
          id="blueGreenGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stop-color="#0066cc" />
          <stop offset="50%" stop-color="#00aa66" />
          <stop offset="100%" stop-color="#004080" />
        </linearGradient>
      </defs>

      <g transform="translate(200, 120)">
        <polygon
          points="0,85 74,42.5 74,-42.5 0,-85 -74,-42.5 -74,42.5"
          fill="url(#blueGradient)"
          opacity="0.9"
        />

        <polygon
          points="37,105 111,62.5 111,-22.5 37,-65 -37,-22.5 -37,62.5"
          fill="url(#greenGradient)"
          opacity="0.8"
        />
        <polygon
          points="-37,105 37,62.5 37,-22.5 -37,-65 -111,-22.5 -111,62.5"
          fill="url(#blueGreenGradient)"
          opacity="0.7"
        />

        <polygon
          points="0,40 35,20 35,-20 0,-40 -35,-20 -35,20"
          fill="url(#blueGradient)"
          opacity="0.5"
        />
        <polygon
          points="18,50 53,30 53,-10 18,-30 -17,-10 -17,30"
          fill="url(#greenGradient)"
          opacity="0.4"
        />
        <polygon
          points="-18,50 17,30 17,-10 -18,-30 -53,-10 -53,30"
          fill="url(#blueGreenGradient)"
          opacity="0.3"
        />
      </g>

      <text
        x="200"
        y="255"
        font-family="Arial, sans-serif"
        font-size="24"
        font-weight="bold"
        text-anchor="middle"
        fill="#333333"
      >
        WORLD OF OPEN CODE
      </text>
    </svg>
  );
};

export default Logo;
