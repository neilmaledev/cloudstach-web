import Image from "next/image";
import inkLogo from "../../public/brand/cloudstach-logo.png";
import whiteLogo from "../../public/brand/cloudstach-logo-white.png";

/** Both versions are here so the header can change with the sky behind it. */
export function Logo({ onDark }: { onDark: boolean }) {
  const size = "h-8 w-auto md:h-9";
  return (
    <>
      <Image
        src={inkLogo}
        alt="CloudStach"
        sizes="180px"
        className={`${size} ${onDark ? "hidden" : "dark:hidden"}`}
      />
      <Image
        src={whiteLogo}
        alt="CloudStach"
        sizes="180px"
        className={`${size} ${onDark ? "" : "hidden dark:block"}`}
      />
    </>
  );
}
