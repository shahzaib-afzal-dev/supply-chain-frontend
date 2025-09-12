import Image from "next/image";
import { carrierLogos } from "@/constants/carrierLogos";

type CarrierLogoProps = {
  name: string;
  size?: number;
};

export default function CarrierLogo({ name, size = 40 }: CarrierLogoProps) {
  const logo = carrierLogos[name?.toUpperCase()];

  return logo ? (
    <Image
      src={logo}
      alt={`${name} logo`}
      width={size}
      height={size}
      className="object-contain"
    />
  ) : (
    <span className="text-sm text-gray-500">{name}</span>
  );
}
