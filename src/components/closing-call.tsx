import Link from "next/link";
import type { ReactNode } from "react";
import type { CloudName } from "@/art/clouds";
import styles from "./closing-call.module.css";
import { SkySection, type Hour } from "./sky";

/** The invitation to get in touch that ends an inner page. */
export function ClosingCall({
  title,
  previous,
  clouds,
  children,
}: {
  title: string;
  previous: Hour;
  clouds: CloudName;
  children: ReactNode;
}) {
  return (
    <SkySection
      hour="afternoon"
      previous={previous}
      next="late"
      clouds={clouds}
      className={styles.call}
    >
      <h2>{title}</h2>
      <p className="lead">{children}</p>
      <Link href="/contact" className="btn">
        Contact us
      </Link>
    </SkySection>
  );
}
