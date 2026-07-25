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
    <span className={`relative block ${className}`} aria-label="Nodvanta">
      <Image
        src="/nodvanta-logo.png"
        alt="Nodvanta"
        fill
        priority={priority}
        sizes="200px"
        className="object-contain object-left"
      />
    </span>
  );
}
