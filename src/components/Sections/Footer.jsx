import React from "react";
import styled from "styled-components";
// Assets
import LogoImg from "../../assets/svg/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Wrapper>
      <Top>
        <div className="container">
          <Columns className="flexSpaceBetween">
            <Col>
              <LogoRow className="flexCenter">
                <LogoImg />
                <Brand>ProMarket</Brand>
              </LogoRow>
              <Desc>The world's most trusted marketplace for premium professional services.</Desc>
            </Col>

            <Col>
              <ColTitle>Explore</ColTitle>
              <List>
                <li>Legal Services</li>
                <li>Financial Experts</li>
                <li>Engineering Pros</li>
                <li>Educational Tutors</li>
              </List>
            </Col>

            <Col>
              <ColTitle>Company</ColTitle>
              <List>
                <li>About ProMarket</li>
                <li>Careers</li>
                <li>Trust &amp; Safety</li>
                <li>Contact</li>
              </List>
            </Col>

            <Col>
              <ColTitle>Subscribe</ColTitle>
              <SubText>Stay updated with the latest professional insights.</SubText>
              <SubscribeForm onSubmit={(e) => e.preventDefault()} className="flex">
                <EmailInput type="email" placeholder="Your email" aria-label="Your email" />
                <SubscribeBtn aria-label="Subscribe">➤</SubscribeBtn>
              </SubscribeForm>
            </Col>
          </Columns>
        </div>
      </Top>

      <Bottom>
        <div className="container">
          <BottomInner className="flexSpaceBetween">
            <Copyright>© {year} ProMarket Inc. All rights reserved.</Copyright>
            <SmallLinks className="flexNullCenter">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Settings</a>
            </SmallLinks>
          </BottomInner>
        </div>
      </Bottom>
    </Wrapper>
  );
}

/* Styled Components */
const Wrapper = styled.footer`
  width: 100%;
  color: #455a64;
`;
const Top = styled.div`
  padding: 60px 0;
`;
const Columns = styled.div`
  gap: 30px;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  align-items: start;
  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    text-align: left;
    gap: 18px;
  }
`;
const Col = styled.div``;
const LogoRow = styled.div`
  svg { width: 28px; height: 28px; }
`;
const Brand = styled.h3`
  margin-left: 10px;
  font-size: 18px;
  color: #0e6b66;
`;
const Desc = styled.p`
  margin-top: 14px;
  color: #6b7f7f;
  max-width: 300px;
  font-size: 14px;
  line-height: 1.6;
`;
const ColTitle = styled.h4`
  font-size: 16px;
  margin-bottom: 12px;
  color: #21343a;
`;
const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  li { margin-bottom: 10px; color: #6b7f7f; font-size: 14px; }
`;
const SubText = styled.p`
  margin: 0 0 10px 0;
  color: #6b7f7f;
  font-size: 14px;
`;
const SubscribeForm = styled.form`
  margin-top: 10px;
  display: flex;
  gap: 8px;
  max-width: 320px;
  @media (max-width: 560px) { width: 100%; }
`;
const EmailInput = styled.input`
  flex: 1;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #e6efee;
  background: #f8f9f9;
  outline: none;
`;
const SubscribeBtn = styled.button`
  background: #0e6b66;
  color: #fff;
  border: none;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
`;
const Bottom = styled.div`
  border-top: 1px solid #eeefef;
  padding: 18px 0;
  background: #fff;
`;
const BottomInner = styled.div``;
const Copyright = styled.p`
  margin: 0;
  color: #6b7f7f;
  font-size: 13px;
`;
const SmallLinks = styled.div`
  display: flex;
  gap: 18px;
  a { color: #9aa8a8; font-size: 13px; text-decoration: none; }
`;
