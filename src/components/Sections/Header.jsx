import React, { useState } from "react";
import styled from "styled-components";
import BrowserIcon from "../../assets/svg/Services/BrowserIcon";
import MonitorIcon from "../../assets/svg/Services/MonitorIcon";
import PrinterIcon from "../../assets/svg/Services/PrinterIcon";
import RollerIcon from "../../assets/svg/Services/RollerIcon";

export default function Header() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for "${query}" in "${location}"`);
  };

  return (
    <Wrapper id="home">
      <Hero>
        <Inner>
          <Title>
            Expertise for every <Highlight>ambition.</Highlight>
          </Title>
          <Subtitle>
            Connect with elite lawyers, accountants, engineers, and teachers vetted for excellence.
          </Subtitle>

          <SearchBox>
            <form onSubmit={handleSearch} style={{ width: "100%" }}>
              <InputGroup>
                <Field>
                  <Icon aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#9aa8a6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 21L16.65 16.65" stroke="#9aa8a6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Icon>
                  <Input
                    aria-label="profession or service"
                    placeholder="Profession or service..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </Field>

                <Divider />

                <Field>
                  <Icon aria-hidden>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 10C21 16 12 21 12 21C12 21 3 16 3 10C3 7.34784 5.23858 5 8 5C10.7614 5 13 7.34784 13 10C13 7.34784 15.2386 5 18 5C20.7614 5 23 7.34784 23 10" stroke="#9aa8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Icon>
                  <Input
                    aria-label="city or zipcode"
                    placeholder="City or zip code"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </Field>

                <SearchButton type="submit">Search</SearchButton>
              </InputGroup>
            </form>
          </SearchBox>

          <Trusted>TRUSTED BY 10K+ BUSINESSES</Trusted>
        </Inner>
      </Hero>

      <BrowseWrap>
        <BrowseInner>
          <BrowseHeaderRow>
            <div>
              <BrowseTitle>Browse by Specialty</BrowseTitle>
              <BrowseSubtitle>Find the right expert for your specific needs</BrowseSubtitle>
            </div>
            <ViewAllLink>View all →</ViewAllLink>
          </BrowseHeaderRow>

          <Cards>
            <Card>
              <IconBox><BrowserIcon /></IconBox>
              <CardTitle>Legal</CardTitle>
              <CardDesc>Attorneys, consultants, and legal advisors.</CardDesc>
            </Card>

            <Card>
              <IconBox><MonitorIcon /></IconBox>
              <CardTitle>Finance</CardTitle>
              <CardDesc>CPAs, financial planners, and auditors.</CardDesc>
            </Card>

            <Card>
              <IconBox><PrinterIcon /></IconBox>
              <CardTitle>Engineering</CardTitle>
              <CardDesc>Structural, civil, and software experts.</CardDesc>
            </Card>

            <Card>
              <IconBox><RollerIcon /></IconBox>
              <CardTitle>Education</CardTitle>
              <CardDesc>Tutors, language coaches, and professors.</CardDesc>
            </Card>
          </Cards>
        </BrowseInner>
      </BrowseWrap>

    </Wrapper>
  );
}

/* Styled */
const Wrapper = styled.header`
  width: 100%;
  padding: 20px 16px;
`;
const Hero = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(180deg, #0f4e4c 0%, #072c2b 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 72px 48px;
  box-shadow: 0 24px 60px rgba(4, 22, 23, 0.35);
  min-height: 360px;
  display: flex;
  align-items: center;
  @media (max-width: 860px) {
    padding: 48px 24px;
    min-height: auto;
  }
`;
const Inner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;
const Title = styled.h1`
  font-size: 48px;
  line-height: 1.05;
  font-weight: 800;
  margin: 0 0 14px 0;
  @media (max-width: 860px) {
    font-size: 34px;
  }
  @media (max-width: 560px) {
    font-size: 26px;
  }
`;
const Highlight = styled.span`
  display: block;
  color: #5ac7c1;
  font-size: 48px;
  line-height: 1;
  margin-top: 6px;
  font-weight: 800;
  text-shadow: 0 4px 12px rgba(0,0,0,0.14);
  @media (max-width: 860px) {
    font-size: 36px;
  }
  @media (max-width: 560px) {
    font-size: 28px;
  }
`;
const Subtitle = styled.p`
  margin: 0 auto 24px auto;
  color: rgba(255,255,255,0.9);
  max-width: 640px;
  font-size: 15px;
  @media (max-width: 560px) {
    font-size: 14px;
  }
`;
const SearchBox = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  width: 76%;
  max-width: 820px;
  box-shadow: 0 20px 40px rgba(2, 20, 20, 0.12);
  border: 4px solid rgba(255,255,255,0.06);
  @media (max-width: 860px) {
    width: 100%;
    padding: 12px;
  }
`;
const InputGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  @media (max-width: 560px) {
    flex-direction: column;
    gap: 12px;
  }
`;
const Field = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  padding: 10px 12px;
  @media (max-width: 560px) {
    width: 100%;
    padding: 12px 10px;
  }
`;
const Icon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  svg { display: block; }
`;
const Divider = styled.div`
  width: 1px;
  height: 44px;
  background: #e6eded;
  border-radius: 1px;
  @media (max-width: 560px) {
    display: none;
  }
`;
const Input = styled.input`
  flex: 1;
  border: none;
  padding: 10px 6px;
  font-size: 14px;
  outline: none;
  background: transparent;
  color: #243a38;
  ::placeholder { color: #9aa8a6; }
`;
const SearchButton = styled.button`
  background: #0e6b66;
  color: #fff;
  padding: 12px 20px;
  border-radius: 10px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(6, 55, 52, 0.25);
  outline: 4px solid rgba(255,255,255,1);
  outline-offset: -4px;
  @media (max-width: 560px) {
    width: 100%;
    outline-offset: 0;
    outline: none;
    border-radius: 8px;
  }
`;
const Trusted = styled.div`
  margin-top: 18px;
  color: rgba(255,255,255,0.65);
  font-size: 12px;
  letter-spacing: 1px;
`;

/* --- Browse by Specialty --- */
const BrowseWrap = styled.section`
  width: 100%;
  padding: 40px 16px;
`;
const BrowseInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;
const BrowseHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  @media (max-width: 560px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;
const BrowseTitle = styled.h3`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
`;
const BrowseSubtitle = styled.div`
  color: #6b7f7f;
  margin-top: 6px;
  font-size: 14px;
`;
const ViewAllLink = styled.a`
  color: #0e6b66;
  font-weight: 700;
`;
const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 12px;
  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;
const Card = styled.div`
  background: #fff;
  border: 1px solid #e6f0ef;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: #eaf7f6;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const CardTitle = styled.h4`
  margin: 0;
  font-size: 16px;
`;
const CardDesc = styled.div`
  color: #6b7f7f;
  font-size: 13px;
`;


