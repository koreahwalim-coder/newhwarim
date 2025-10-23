import Image from "next/image";
import Link from "next/link";

interface ComplexCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ComplexCard({
  title,
  description,
  image,
  link,
}: ComplexCardProps) {
  return (
    <Link
      href={link}
      className="group rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl border border-transparent hover:border-brand-gold transition-all duration-300"
    >
      <div className="relative w-full h-52 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-brand-blue mb-1">
          {title}
        </h3>
        <p className="text-sm text-neutral-600">{description}</p>
      </div>
    </Link>
  );
}
