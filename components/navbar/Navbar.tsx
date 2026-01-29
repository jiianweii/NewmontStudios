import Logo from "../common/Logo";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Button } from "../ui/button";

export default function Navbar() {
  return (
    <div className="grid grid-cols-[1fr_2fr_1fr] text-black py-4">
      <div className="flex items-center justify-start gap-x-12 py-3 font-semibold text-sm">
        <Link href="/">Home</Link>
        <Link href="/">Collection</Link>
        <Link href="/">New Arrivals</Link>
        <Link href="/">Gallery</Link>
      </div>
      <div className="flex justify-center">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <div className="flex items-center justify-end gap-x-4 px-4 py-3 ">
        <Button variant="outline">
          <Icon icon="solar:bag-linear" fontSize={20} />
        </Button>
        <Button variant="outline">
          <Icon icon="mynaui:user-solid" fontSize={23} />
        </Button>
      </div>
    </div>
  );
}
