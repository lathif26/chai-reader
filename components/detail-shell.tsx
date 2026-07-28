import type { ReactNode } from "react";
import { NAVIGATION_ITEMS } from "../lib/navigation";
import { Icon } from "./icons";

export function DetailShell({ children }: { children: ReactNode }) {
  return (
    <div className="detailApp">
      <aside className="detailSidebar">
        <a className="detailBrand" href="/#browse"><span><Icon name="book" /></span><b>Chai</b> Reader</a>
        <nav aria-label="Catalog navigation">
          {NAVIGATION_ITEMS.filter(item => item.target !== "settings").map(item => (
            <a href={`/#${item.target}`} key={item.target}>
              <span aria-hidden="true"><Icon name={item.icon} /></span>{item.label}
            </a>
          ))}
        </nav>
      </aside>
      {children}
    </div>
  );
}
