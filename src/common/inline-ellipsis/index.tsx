import { forwardRef } from "react";

import { EllipsisPosition } from "../../utils/findEllipsisPosition";

import * as S from "./styled";

type InlineEllipsisProps = {
  position: EllipsisPosition | null;
  isVisible?: boolean;
  /** CSS time to wait before fading in, e.g. while a collapse animation runs */
  fadeInDelay?: string;
};

/**
 * "..." at the end of the last visible line of clamped text. Use together
 * with the useInlineEllipsis hook and render it inside the clamped container,
 * which must be `position: relative`.
 */
const InlineEllipsis = forwardRef<HTMLSpanElement, InlineEllipsisProps>(
  function InlineEllipsis(
    { position, isVisible = true, fadeInDelay = "0s" },
    ref
  ) {
    return (
      <S.InlineEllipsis
        data-ellipsis
        aria-hidden
        isVisible={isVisible && !!position}
        fadeInDelay={fadeInDelay}
        style={
          position
            ? {
                top: position.top,
                left: position.left,
                height: position.height,
                lineHeight: `${position.height}px`,
              }
            : undefined
        }
      >
        <span ref={ref}>...</span>
      </S.InlineEllipsis>
    );
  }
);

export default InlineEllipsis;
