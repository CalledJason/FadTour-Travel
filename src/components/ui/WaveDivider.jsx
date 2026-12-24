export default function WaveDivider({
  topColor = '#091d3a',
  bottomColor = '#ffffff',
  variant = 'layered',
  flip = false,
  className = 'h-12 sm:h-16 md:h-20',
}) {
  return (
    <div
      className="relative -mt-px -mb-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full ${className} ${flip ? '-scale-x-100' : ''}`}
      >
        {variant === 'layered' && (
          <path
            d="M0,56 C240,112 480,8 720,44 C960,80 1200,16 1440,58 L1440,120 L0,120 Z"
            fill={bottomColor}
            fillOpacity="0.32"
          />
        )}
        <path
          d={
            variant === 'layered'
              ? 'M0,74 C220,24 460,108 740,68 C1020,28 1240,94 1440,56 L1440,120 L0,120 Z'
              : 'M0,64 C320,12 640,112 960,64 C1180,30 1340,46 1440,72 L1440,120 L0,120 Z'
          }
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}