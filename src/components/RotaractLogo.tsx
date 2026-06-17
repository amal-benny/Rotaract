import rotaryLogo from "../assets/rotary-logo.png";

export function RotaractLogo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <img
      src={rotaryLogo}
      alt="Rotary International Logo"
      className={`${className} object-contain`}
    />
  );
}
