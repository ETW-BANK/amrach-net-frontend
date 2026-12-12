import { Link } from "react-router-dom";
import logoImage from "@/assets/image/LOGOCLEAN.png";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <Link to="/" className={className} aria-label="AmrachNet home">
      <img src={logoImage} alt="AmrachNet" className="h-12 md:h-48 w-auto" />
    </Link>
  );
}
