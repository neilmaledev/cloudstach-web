import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Glass } from "./glass";
import { LegalContents } from "./legal-contents";
import styles from "./legal-page.module.css";
import { SkySection } from "./sky";

const slug = (text: string) => text.toLowerCase().replace(/[^a-z]+/g, "-");

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  const headings: { id: string; label: string }[] = [];
  const text = Children.map(children, (child) => {
    if (!isValidElement(child) || child.type !== "h2") return child;
    const heading = child as ReactElement<{ id?: string; children: string }>;
    const label = heading.props.children;
    const id = `${slug(title)}-${slug(label)}`;
    headings.push({ id, label });
    return cloneElement(heading, { id });
  });

  return (
    <SkySection hour="haze" clouds="legal" className={styles.legal}>
      <header>
        <h1>{title}</h1>
        <p>Last updated {updated}</p>
      </header>
      <LegalContents headings={headings} />
      <Glass blur={14} className={styles.sheet}>
        {text}
      </Glass>
    </SkySection>
  );
}
