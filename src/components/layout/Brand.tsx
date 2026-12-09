import Image from "next/image";
import Link from "next/link";

export function Brand({ name = "Auspx Express" }: { name?: string }) {
  return (
    <Link href="/" className="ae-brand-link" aria-label={name + " home"}>
      <Image src="/brand/auspx-logo.webp" alt="" width={68} height={24} unoptimized />
      <span>{name}</span>
    </Link>
  );
}
