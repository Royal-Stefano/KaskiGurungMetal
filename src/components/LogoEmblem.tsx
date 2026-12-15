interface LogoEmblemProps {
  className?: string;
  variant?: 'crimson' | 'light' | 'dark';
}

export function LogoEmblem({
  className = 'w-11 h-11',
  variant = 'crimson',
}: LogoEmblemProps) {
  const src =
    variant === 'light' ? '/images/logo-silver.png' : '/images/logo-red.png';

  return (
    <img
      src={src}
      alt="Kaski Gurung Metal Workshop Logo"
      className={`${className} object-contain`}
    />
  );
}
