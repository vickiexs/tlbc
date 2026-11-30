import { useState, useMemo, useRef, useLayoutEffect } from "react";
import { useTheme } from "styled-components";
import { PortableText } from "@portabletext/react";
import { useWindowSize, useMediaQuery } from "@uidotdev/usehooks";
import classNames from "classnames";

import Typography from "../../../../components/typography";
import Avatar from "../../../../common/avatar";
import Image from "../../../../common/image";
import ArrowIcon from "../../../../common/icons/arrow";
import InlineEllipsis from "../../../../common/inline-ellipsis";

import { useInlineEllipsis } from "../../../../utils/hooks/useInlineEllipsis";

import * as S from "./styled";
import { Testimonial } from "../type";

export default function TestimonialCard({
  fullName,
  age,
  location,
  trips,
  testimonial,
  image,
  index,
  expandTextLabel,
  collapseTextLabel,
}: Testimonial) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.md);

  const { width } = useWindowSize();

  const textRef = useRef<HTMLDivElement>(null);

  const [isExpanded, setIsExpanded] = useState(false);
  // Full height of the text in px, so max-height can transition to a real value
  const [expandedHeight, setExpandedHeight] = useState<number>();

  // "..." at the end of the last visible line while collapsed
  const {
    isClamped: isTextClamped,
    position: ellipsisPosition,
    ellipsisRef,
    measure,
  } = useInlineEllipsis(textRef, !isExpanded);

  const avatarSize = useMemo(() => (isMobile ? 60 : 70), [isMobile]);

  // While expanded, keep the inline max-height in sync when the text reflows
  useLayoutEffect(() => {
    if (isExpanded && textRef.current) {
      setExpandedHeight(textRef.current.scrollHeight);
    }
  }, [isExpanded, width]);

  const toggleExpanded = () => {
    if (textRef.current) {
      setExpandedHeight(textRef.current.scrollHeight);
    }
    setIsExpanded((prevState) => !prevState);
  };

  return (
    <S.TestimonialCard>
      <S.CardHeader>
        <Avatar size={avatarSize}>
          <Image {...image} />
        </Avatar>
        <S.GuestDetails>
          <S.Heading>{`${fullName} (AGE ${age})`}</S.Heading>
          <S.Heading className="location">{location}</S.Heading>
        </S.GuestDetails>
      </S.CardHeader>
      <S.Testimonial
        ref={textRef}
        id={`testimonial-${index}`}
        style={{ maxHeight: isExpanded ? expandedHeight : undefined }}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) measure();
        }}
      >
        <Typography variation="body">
          <PortableText value={testimonial} />
          {isTextClamped && (
            <InlineEllipsis
              ref={ellipsisRef}
              position={ellipsisPosition}
              isVisible={!isExpanded}
              fadeInDelay={S.EXPAND_DURATION}
            />
          )}
        </Typography>
        <S.Heading className="trip">{trips}</S.Heading>
      </S.Testimonial>
      {isTextClamped && (
        <S.Button
            onClick={toggleExpanded}
            aria-expanded={isExpanded}
            aria-controls={`testimonial-${index}`}
            className={classNames({ "read-less": isExpanded })}
          >
            {isExpanded ? collapseTextLabel : expandTextLabel}
            <ArrowIcon />
        </S.Button>
      )}
    </S.TestimonialCard>
  );
}
