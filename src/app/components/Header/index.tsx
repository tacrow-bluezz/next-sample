"use client";

import Link from "next/link";
import Button from "@/components/atoms/Button";
import ContactButtons from "@/components/molecules/ContactButtons";
import Popover from "./Popover";
import styles from "./styles.module.css";

interface NavItem {
  id: string;
  label: string;
  href: string;
  interestfor?: string;
}

interface NavItemSp {
  id: string;
  label: string;
  href?: string;
  commandfor?: string;
}

const navItems: NavItem[] = [
  { id: "top", label: "トップ", href: "/" },
  { id: "beginner", label: "初めての方へ", href: "/", interestfor: "beginner" },
  { id: "reason", label: "選ばれる理由", href: "/", interestfor: "reason" },
  { id: "plans", label: "葬儀プランと費用", href: "/", interestfor: "plans" },
  { id: "hall", label: "葬儀場を探す", href: "/", interestfor: "hall" },
  { id: "services", label: "関連サービス", href: "/", interestfor: "services" },
  { id: "company", label: "会社情報", href: "/" },
];

const navItemsSp: NavItemSp[] = [
  { id: "plans", label: "費用とプラン", commandfor: "plans-sp" },
  { id: "halls", label: "葬儀場一覧", commandfor: "hall-sp" },
  { id: "emergency", label: "緊急の方へ", commandfor: "emergency-sp" },
  { id: "menu", label: "メニュー", commandfor: "menu-sp" },
];

const Header = () => {
  return (
    <header className={styles["c-header"]}>
      <div className={styles["c-header-inner"]}>
        <h1>
          <Link href="/" className={styles["c-header-logo"]}>
            LOGO
          </Link>
        </h1>
        <div className={styles["c-button-group"]}>
          <ContactButtons />
        </div>
      </div>
      <nav className="u-pc">
        <ul className={styles["c-header-nav"]}>
          {navItems.map((item) => (
            <li className={`${styles["c-header-nav__item"]} u-fs-12`}
              key={item.id}>
              <Link href={item.href}
                interestfor={item.interestfor}
                style={{ anchorName: "--menu-anchor" }}>
                  {item.label}
              </Link>

              {item.interestfor && (
                <Popover
                  id={item.interestfor}
                  label={item.label}
                  positionAnchor="--menu-anchor"
                />
              )}
            </li>
          ))}
        </ul>
      </nav>
      <nav className="u-sp">
        <ul className={styles["c-header-nav--sp"]}>
          {navItemsSp.map((item) => (
            <li className={`${styles["c-header-nav__item--sp"]} u-fs-10`}
              key={item.id}>
              <button
                className={styles["c-menu-btn"]}
                command="toggle-popover"
                commandfor={item.commandfor}
                style={{ anchorName: "--menu-anchor-sp" }}>
                  {item.label}
              </button>

              {item.commandfor && (
                <Popover
                  id={item.commandfor}
                  label={item.label}
                  positionAnchor="--menu-anchor-sp"
                  onClick={(e) =>
                    e.target === e.currentTarget &&
                    (e.currentTarget as HTMLElement).hidePopover()
                  }
                />
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
