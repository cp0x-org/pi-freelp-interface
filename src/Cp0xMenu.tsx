import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { CP0X_NAV, type Cp0xNavGroup, type Cp0xNavLink } from "./cp0xNav";
import "./cp0x-menu.css";

// How long the pointer may be off a dropdown before it closes: enough to
// cross the gap to the panel.
const HOVER_CLOSE_MS = 150;

function isOutside(
  target: EventTarget | null,
  root: RefObject<HTMLElement | null>,
) {
  return target instanceof Node && !root.current?.contains(target);
}

// An open dropdown closes on Escape (focus returns to its button), on a press
// outside it, and when keyboard focus moves outside it.
function useDismiss(
  open: boolean,
  close: () => void,
  root: RefObject<HTMLElement | null>,
  trigger: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      close();
      trigger.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (isOutside(event.target, root)) close();
    };
    const node = root.current;
    node?.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      node?.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("pointerdown", onOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}

// A mouse opens the dropdown by hovering and closes it by leaving; a mouse
// click must not close what its hover opened. Keyboard and touch toggle it.
function useHoverMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressedWith = useRef<string | null>(null);
  const cancelClose = () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  useEffect(() => cancelClose, []);
  return {
    open,
    close: () => setOpen(false),
    enter: (pointerType: string) => {
      if (pointerType !== "mouse") return;
      cancelClose();
      setOpen(true);
    },
    leave: (pointerType: string) => {
      if (pointerType !== "mouse") return;
      cancelClose();
      closeTimer.current = setTimeout(() => setOpen(false), HOVER_CLOSE_MS);
    },
    press: (pointerType: string) => {
      pressedWith.current = pointerType;
    },
    click: () => {
      const byMouse = pressedWith.current === "mouse";
      pressedWith.current = null;
      cancelClose();
      setOpen((wasOpen) => byMouse || !wasOpen);
    },
  };
}

// The icon tile of a link: its image, or the first letter of the label if
// the image fails to load.
function ItemIcon({ icon, label }: Pick<Cp0xNavLink, "icon" | "label">) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <span className="cp0x-menu-icon cp0x-menu-letter" aria-hidden="true">
        {label.replace(/^\./, "").trim().charAt(0).toUpperCase()}
      </span>
    );
  return (
    <span className="cp0x-menu-icon" aria-hidden="true">
      <img
        src={`${import.meta.env.BASE_URL}cp0x-icons/${icon}`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

function MenuLink({ item }: { item: Cp0xNavLink }) {
  return (
    <a
      className="cp0x-menu-link"
      href={item.href}
      target="_blank"
      rel="noreferrer"
    >
      <ItemIcon icon={item.icon} label={item.label} />
      <span className="cp0x-menu-text">
        <span className="cp0x-menu-title">{item.label}</span>
        {item.description ? (
          <span className="cp0x-menu-description">{item.description}</span>
        ) : null}
      </span>
    </a>
  );
}

function Dropdown({ group }: { group: Cp0xNavGroup }) {
  const menu = useHoverMenu();
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useDismiss(menu.open, menu.close, root, trigger);
  return (
    <div
      ref={root}
      className="cp0x-menu"
      onPointerEnter={(event) => menu.enter(event.pointerType)}
      onPointerLeave={(event) => menu.leave(event.pointerType)}
    >
      <button
        ref={trigger}
        type="button"
        className="cp0x-menu-trigger"
        aria-expanded={menu.open}
        aria-controls={panelId}
        onPointerDown={(event) => menu.press(event.pointerType)}
        onClick={(event) => {
          // The phone menu closes on any click inside it; a group only expands.
          event.stopPropagation();
          menu.click();
        }}
      >
        {group.label}
        <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12">
          <path
            d="m2.5 4.5 3.5 3 3.5-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div id={panelId} className="cp0x-menu-panel" hidden={!menu.open}>
        <div className="cp0x-menu-list" onClick={menu.close}>
          {group.items.map((item) => (
            <MenuLink key={item.href} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

// The cp0x dropdowns of the header: Permissionless, Tools, Dashboards and
// Explore cp0x.
export function Cp0xMenus() {
  return CP0X_NAV.map((group) => <Dropdown key={group.label} group={group} />);
}
