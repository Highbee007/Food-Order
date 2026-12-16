import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import classes from "./Modal.module.css";

const focusableControls = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

export default function Modal({ title, onClose, children }) {
  const dialog = useRef(null);
  const heading = useRef(null);

  useLayoutEffect(() => {
    const page = document.getElementById("root");
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const wasInert = page?.hasAttribute("inert");
    page?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";

    return () => {
      if (!wasInert) page?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useLayoutEffect(() => {
    heading.current.focus();
  }, [title]);

  useLayoutEffect(() => {
    if (!dialog.current.contains(document.activeElement)) heading.current.focus();
  });

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;

    const controls = Array.from(dialog.current.querySelectorAll(focusableControls));
    const position = controls.indexOf(document.activeElement);
    if (event.shiftKey && position <= 0) {
      event.preventDefault();
      controls[controls.length - 1]?.focus();
    } else if (!event.shiftKey && (position === -1 || position === controls.length - 1)) {
      event.preventDefault();
      controls[0]?.focus();
    }
  }

  return createPortal(
    <div className={classes.backdrop} onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        ref={dialog}
        className={classes.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-dialog-title"
        onKeyDown={handleKeyDown}
      >
        <header className={classes.header}>
          <h2 id="cart-dialog-title" ref={heading} tabIndex={-1}>{title}</h2>
          <button className={classes.close} type="button" aria-label="Close cart" onClick={onClose}>×</button>
        </header>
        {children}
      </section>
    </div>,
    document.getElementById("overlay")
  );
}

