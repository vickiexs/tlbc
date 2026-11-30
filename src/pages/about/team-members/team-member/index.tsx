import { useState, useRef } from "react";
import { useTheme } from "styled-components";
import { useMediaQuery } from "usehooks-ts";

import { PortableText } from "@portabletext/react";

import Typography from "../../../../components/typography";
import Image from "../../../../common/image";
import Button from "../../../../common/button";
import Modal from "../../../../components/modal";
import CloseButton from "../../../../components/modal/close-button";
import IconLink from "../../../../common/icon-link";
import InlineEllipsis from "../../../../common/inline-ellipsis";

import { useOutsideClick } from "../../../../utils/hooks/handleOutsideClick";
import { useInlineEllipsis } from "../../../../utils/hooks/useInlineEllipsis";

import {
  StyledContainer,
  StyledName,
  StyledRole,
  StyledImageContainer,
  StyledInfoContainer,
  StyledModalContent,
  StyledModalImageContainer,
  StyledModalTextContainer,
  StyledBio,
} from "./styled";
import { TeamMemberProps } from "./type";

export default function TeamMember({
  name,
  role,
  instagram,
  image,
  bio,
  bioSummary,
  imageLeft,
  buttonLabel,
}: TeamMemberProps) {
  const theme = useTheme();
  const [displayModal, setDisplayModal] = useState<boolean>(false);

  const isBreakpointMd = useMediaQuery(theme.breakpoints.md);

  const openModal = () => {
    const html = document.getElementsByTagName("html")[0];
    html.classList.add("lock-scroll");

    setDisplayModal(true);
  };

  const closeModal = () => {
    const html = document.getElementsByTagName("html")[0];
    html.classList.remove("lock-scroll");

    setDisplayModal(false);
  };

  const modalRef = useRef(null);
  useOutsideClick(modalRef, closeModal);

  // "..." at the end of the last visible line of the bio preview
  const bioRef = useRef<HTMLDivElement>(null);
  const { isClamped, position, ellipsisRef } = useInlineEllipsis(bioRef);

  const imageSection = (
    <StyledImageContainer key="image">
      <Image {...image} />
    </StyledImageContainer>
  );

  const infoSection = (
    <StyledInfoContainer key="info">
      <StyledName>
        {name}
        {instagram && (
          <IconLink link={instagram} icon="instagram" target="_blank" />
        )}
      </StyledName>
      <StyledRole>{role}</StyledRole>
      <StyledBio ref={bioRef}>
        {bioSummary}
        {isClamped && <InlineEllipsis ref={ellipsisRef} position={position} />}
      </StyledBio>
      <Button label={buttonLabel} handleClick={openModal} />
    </StyledInfoContainer>
  );

  return (
    <StyledContainer>
      {imageLeft || isBreakpointMd
        ? [imageSection, infoSection]
        : [infoSection, imageSection]}
      {displayModal && (
        <Modal borderRadius={10}>
          <StyledModalContent ref={modalRef}>
            <CloseButton handleClick={closeModal} />
            <StyledModalImageContainer>
              <Image {...image} />
            </StyledModalImageContainer>
            <StyledModalTextContainer>
              <StyledName>
                {name}
                {instagram && (
                  <IconLink link={instagram} icon="instagram" target="_blank" />
                )}
              </StyledName>
              <StyledRole>{role}</StyledRole>
              <Typography variation="body">
                <PortableText value={bio} />
              </Typography>
            </StyledModalTextContainer>
          </StyledModalContent>
        </Modal>
      )}
    </StyledContainer>
  );
}
