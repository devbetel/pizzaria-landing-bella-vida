type BrandMarkProps = {
  size?: number;
  className?: string;
};

/** Chama de fogo da Bella Vida — usada no cabeçalho, rodapé e selo circular. */
export default function BrandMark({ size = 38, className = "" }: BrandMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="var(--ember)" />
      <path
        d="M20.2 7.4c3.3 4.3 7.2 6.8 7.2 12.6a7.4 7.4 0 0 1-14.8 0c0-5.8 4.3-8.3 7.6-12.6Z"
        fill="#170C07"
      />
      <path
        d="M20 19.2c1.7 2.3 3.3 3.3 3.3 5.8a3.3 3.3 0 0 1-6.6 0c0-2.5 1.6-3.5 3.3-5.8Z"
        fill="var(--cream)"
      />
    </svg>
  );
}
