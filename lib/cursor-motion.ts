import { CUSTOM_CURSOR } from "@/lib/constants";

const { easing, open, close, crumpleTilt, ballSize } = CUSTOM_CURSOR;

/** CSS transitions for the strip, the ball and the words, as the strip opens or folds back. */
export function cursorTransitions(opened: boolean) {
  const timing = opened ? open : close;
  const fadeDelay = opened ? 0 : close.stripMs - close.fadeMs;
  const ballDelay = opened ? 0 : close.ballDelayMs;
  const wordsDelay = opened ? open.wordsDelayMs : 0;
  return {
    strip: `transform ${timing.stripMs}ms ${easing}, opacity ${timing.fadeMs}ms ${easing} ${fadeDelay}ms`,
    ball: `transform ${timing.ballMs}ms ${easing} ${ballDelay}ms, opacity ${timing.ballMs}ms ${easing} ${ballDelay}ms`,
    words: `opacity ${timing.wordsMs}ms ${easing} ${wordsDelay}ms`,
  };
}

/** The strip squeezed down to the ball's footprint and tipped, as it sits before it opens. */
export function crumpledTransform(width: number, height: number) {
  const x = Math.min(1, ballSize / width);
  const y = Math.min(1, ballSize / height);
  return `rotate(${crumpleTilt}deg) scale(${x}, ${y})`;
}
