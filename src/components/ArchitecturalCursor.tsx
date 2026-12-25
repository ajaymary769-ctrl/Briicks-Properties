import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  resolveCursorStateFromElement,
  type CursorState,
} from '../utils/cursorIntent';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

/**
 * Minimal architectural mouse pointer inspired by yshomes.in's Swiss aesthetic:
 * - Preserves the crisp native OS pointer (zero lag, zero obscured arrow tip)
 * - Trails a subtle sharp 8px Briicks accent square pixel offset cleanly from the tip
 * - Expands into a crisp hollow square registration mark on interactive controls
 * - Reveals a sharp [ VIEW ] / [ PLAY ] dark obsidian bracket tag on showcase media
 * - Smoothly hides over text inputs so typing remains completely unobstructed
 */
export function ArchitecturalCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>({
    mode: 'default',
    label: '',
  });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Silky damped follow matching refined architectural motion
  const followX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.35 });
  const followY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const syncPointerCapability = () => {
      setEnabled(finePointerQuery.matches);
    };
    syncPointerCapability();

    finePointerQuery.addEventListener('change', syncPointerCapability);
    return () => finePointerQuery.removeEventListener('change', syncPointerCapability);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    let lastX = -100;
    let lastY = -100;
    let scrollRaf = 0;

    const syncCursorTarget = (target: EventTarget | null) => {
      const nextState = resolveCursorStateFromElement(target);
      setCursorState((prev) =>
        prev.mode === nextState.mode && prev.label === nextState.label ? prev : nextState
      );
    };

    const handleMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(lastX);
      mouseY.set(lastY);
      setVisible(true);
      syncCursorTarget(e.target);
    };

    const handleScroll = () => {
      if (lastX < 0 || lastY < 0 || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const underCursor = document.elementFromPoint(lastX, lastY);
        syncCursorTarget(underCursor);
      });
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isAction = cursorState.mode === 'action';
  const isInteractive = cursorState.mode === 'interactive';
  const isText = cursorState.mode === 'text';

  const markerOpacity = !visible || isText ? 0 : 1;
  // Offset slightly below-right of the native arrow tip so the pointer hotspot stays crystal clear
  const offsetX = isAction ? 16 : 14;
  const offsetY = isAction ? 18 : 14;

  return (
    <div
      data-testid="custom-cursor"
      data-cursor-mode={cursorState.mode}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none overflow-hidden select-none"
    >
      <motion.div
        style={{ x: followX, y: followY }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          animate={{
            x: offsetX,
            y: offsetY,
            opacity: markerOpacity,
            scale: pressed ? 0.82 : 1,
          }}
          transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
        >
          {isAction && cursorState.label ? (
            <motion.div
              key={cursorState.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#141316]/94 text-white border border-white/15 shadow-[0_6px_18px_rgba(20,19,22,0.22)]"
            >
              <span className="w-[5px] h-[5px] bg-[#F05228] shrink-0" />
              <span className="font-display font-medium text-[10px] tracking-[0.12em] uppercase whitespace-nowrap">
                [ {cursorState.label} ]
              </span>
            </motion.div>
          ) : (
            <motion.div
              animate={{
                width: isInteractive ? 18 : 8,
                height: isInteractive ? 18 : 8,
                backgroundColor: isInteractive
                  ? 'rgba(212, 63, 23, 0.08)'
                  : 'rgba(212, 63, 23, 0.95)',
                borderColor: isInteractive
                  ? 'rgba(212, 63, 23, 0.9)'
                  : 'rgba(255, 255, 255, 0.65)',
              }}
              transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
              className="relative flex items-center justify-center border shadow-[0_2px_8px_rgba(20,19,22,0.16)]"
            >
              {isInteractive && (
                <span className="w-[3px] h-[3px] bg-[#D43F17] shrink-0" />
              )}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
