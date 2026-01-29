import Image from "next/image";

export default function Logo() {
  return (
    <div className="w-38 h-16 relative">
      <Image src="/logo.png" alt="logo" fill className="object-contain" />
    </div>
  );
}
