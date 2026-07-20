import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export default function BrandLogo({
  className = "",
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      aria-label="Nodvanta"
    >
      <Image
        src="/nodvanta-logo-oficial.png"
        alt="Nodvanta"
        width={1672}
        height={941}
        priority={priority}
        className="absolute left-1/2 top-1/2 h-auto w-[140%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
