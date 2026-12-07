import { useEffect } from "react";

// Llama a onEscape al pulsar Esc mientras isActive sea true.
// El detector se elimina al desactivarse o al desmontar el componente.
export default function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) return undefined;

    function handleKeyDown(evt) {
      if (evt.key === "Escape") {
        onEscape();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onEscape]);
}
