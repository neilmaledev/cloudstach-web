import Image from "next/image";
import inkLogo from "../../public/brand/cloudstach-logo.png";
import whiteLogo from "../../public/brand/cloudstach-logo-white.png";

export function Logo() {
  return (
    <>
      <Image src={inkLogo} alt="CloudStach" sizes="180px" className="h-10 w-auto dark:hidden" />
      <Image
        src={whiteLogo}
        alt="CloudStach"
        sizes="180px"
        className="hidden h-10 w-auto dark:block"
      />
    </>
  );
}
