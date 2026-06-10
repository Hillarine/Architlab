"use client";

import { useState, useCallback, useEffect } from "react";

interface ContextMenuState {
  isOpen: boolean;
  x: number;
  y: number;
  targetId: string | null;
}

export function useContextMenu() {
  const [menu, setMenu] = useState<ContextMenuState>({
    isOpen: false,
    x: 0,
    y: 0,
    targetId: null,
  });

  const openMenu = useCallback((e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const menuWidth = 240;
    const menuHeight = 420;

    // Position : au-dessus et à gauche du bouton
    let x = rect.left - menuWidth;
    let y = rect.top - menuHeight;

    // Si ça dépasse en haut, mettre en dessous
    if (y < 8) {
      y = rect.bottom + 4;
    }

    // Si ça dépasse à gauche, mettre à droite du bouton
    if (x < 8) {
      x = rect.right + 4;
    }

    // Si ça dépasse à droite de l'écran
    if (x + menuWidth > window.innerWidth - 8) {
      x = rect.left - menuWidth;
    }

    // Si ça dépasse en bas
    if (y + menuHeight > window.innerHeight - 8) {
      y = rect.top - menuHeight;
    }

    setMenu({ isOpen: true, x, y, targetId });
  }, []);

  const closeMenu = useCallback(() => {
    setMenu({ isOpen: false, x: 0, y: 0, targetId: null });
  }, []);

  useEffect(() => {
    if (!menu.isOpen) return;
    const handler = () => closeMenu();
    document.addEventListener("click", handler);
    document.addEventListener("scroll", handler, true);
    return () => {
      document.removeEventListener("click", handler);
      document.removeEventListener("scroll", handler, true);
    };
  }, [menu.isOpen, closeMenu]);

  return { menu, openMenu, closeMenu };
}