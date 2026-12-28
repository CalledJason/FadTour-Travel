import { useEffect, useRef } from 'react';

const gyroSubscribers = new Set();
let gyroListening = false;
let permissionRequested = false;
let latestGyro = { nx: 0, ny: 0 };
let gyroRafId = null;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function notifyGyroSubscribers() {
  gyroRafId = null;
  for (const fn of gyroSubscribers) {
    fn(latestGyro);
  }
}

function handleDeviceOrientation(event) {
  if (event.beta == null || event.gamma == null) return;
  // Normalisasi sudut genggam ponsel (~40 deg) sebagai titik tengah
  const nx = clamp(event.gamma / 28, -1, 1);
  const ny = clamp((event.beta - 40) / 28, -1, 1);
  latestGyro = { nx, ny };

  if (gyroRafId === null) {
    gyroRafId = window.requestAnimationFrame(notifyGyroSubscribers);
  }
}

function startGyroListener() {
  if (gyroListening || typeof window === 'undefined') return;
  if (!('DeviceOrientationEvent' in window)) return;

  window.addEventListener('deviceorientation', handleDeviceOrientation, {
    passive: true,
  });
  gyroListening = true;
}

function requestGyroPermissionOnce() {
  if (permissionRequested || typeof window === 'undefined') return;
  permissionRequested = true;

  const DOE = window.DeviceOrientationEvent;
  if (DOE && typeof DOE.requestPermission === 'function') {
    DOE.requestPermission()
      .then((state) => {
        if (state === 'granted') {
          startGyroListener();
        }
      })
      .catch(() => {
        // Abaikan jika user menolak izin sensor orientasi
      });
  } else {
    startGyroListener();
  }
}

/**
 * Pembungkus card dengan efek 3D Gyroscope (mengikuti kursor di desktop & sensor orientasi di smartphone).
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  glare = true,
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const isHoveringRef = useRef(false);
  const pointerRafRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const applyTransform = (nx, ny, activeScale) => {
      const el = cardRef.current;
      if (!el) return;
      const rotateY = (nx * maxTilt).toFixed(2);
      const rotateX = (-ny * maxTilt).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${activeScale}, ${activeScale}, ${activeScale})`;

      if (glare && glareRef.current) {
        const gx = ((nx + 1) * 50).toFixed(1);
        const gy = ((ny + 1) * 50).toFixed(1);
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 65%)`;
        glareRef.current.style.opacity = '1';
      }
    };

    const onGyro = ({ nx, ny }) => {
      if (isHoveringRef.current) return;
      const el = cardRef.current;
      if (!el) return;
      el.style.transition = 'transform 160ms ease-out';
      applyTransform(nx, ny, 1);
    };

    gyroSubscribers.add(onGyro);

    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission !== 'function') {
      startGyroListener();
    }

    const handleFirstTouch = () => {
      requestGyroPermissionOnce();
    };
    window.addEventListener('touchstart', handleFirstTouch, {
      once: true,
      passive: true,
    });

    return () => {
      gyroSubscribers.delete(onGyro);
      window.removeEventListener('touchstart', handleFirstTouch);
      if (pointerRafRef.current) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
      if (gyroSubscribers.size === 0 && gyroListening) {
        window.removeEventListener('deviceorientation', handleDeviceOrientation);
        gyroListening = false;
        if (gyroRafId !== null) {
          window.cancelAnimationFrame(gyroRafId);
          gyroRafId = null;
        }
      }
    };
  }, [glare, maxTilt]);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    if (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    isHoveringRef.current = true;
    const rect = el.getBoundingClientRect();
    const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current);
    }

    pointerRafRef.current = window.requestAnimationFrame(() => {
      if (!cardRef.current) return;
      cardRef.current.style.transition = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)';
      const rotateY = (nx * maxTilt).toFixed(2);
      const rotateX = (-ny * maxTilt).toFixed(2);
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;

      if (glare && glareRef.current) {
        const gx = ((nx + 1) * 50).toFixed(1);
        const gy = ((ny + 1) * 50).toFixed(1);
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 65%)`;
        glareRef.current.style.opacity = '1';
      }
    });
  };

  const handlePointerLeave = () => {
    isHoveringRef.current = false;
    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current);
    }
    const el = cardRef.current;
    if (el) {
      el.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative transform-gpu will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
