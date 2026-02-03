import React, { useState, useEffect } from "react";
import styled from "styled-components";
import ProjectImg2 from "../../assets/img/projects/2.png";
import ProjectImg3 from "../../assets/img/projects/3.png";
import ProjectImg4 from "../../assets/img/projects/4.png";
import ProjectImg5 from "../../assets/img/projects/5.png";
import ProjectImg6 from "../../assets/img/projects/6.png";

export default function Services() {
  const professionals = [
    { id: 1, category: 'Corporate Law', name: 'Marcus Sterling, Esq.', location: 'San Francisco, CA', rating: 4.9, image: ProjectImg2 },
    { id: 2, category: 'Civil Engineering', name: 'Dr. Sarah Jenkins', location: 'Austin, TX', rating: 5.0, image: ProjectImg3 },
    { id: 3, category: 'Financial Advisory', name: 'Elena Rodriguez, CPA', location: 'Miami, FL', rating: 4.8, image: ProjectImg4 },
    { id: 4, category: 'Language Arts', name: 'Prof. David Chen', location: 'Seattle, WA', rating: 4.7, image: ProjectImg5 },
    { id: 5, category: 'IT Consulting', name: 'Priya Kaur', location: 'Boston, MA', rating: 4.9, image: ProjectImg6 },
    { id: 6, category: 'Marketing', name: 'Oliver Smith', location: 'New York, NY', rating: 4.8, image: ProjectImg2 },
    { id: 7, category: 'UX Design', name: 'Ana Gomez', location: 'Los Angeles, CA', rating: 4.7, image: ProjectImg3 },
    { id: 8, category: 'Accounting', name: 'Marcus Lee, CPA', location: 'Chicago, IL', rating: 4.9, image: ProjectImg4 },
    { id: 9, category: 'Engineering', name: 'Dr. Lina Patel', location: 'Denver, CO', rating: 4.6, image: ProjectImg5 },
    { id: 10, category: 'Education', name: 'Prof. Karen Liu', location: 'Portland, OR', rating: 4.8, image: ProjectImg6 }
  ];

  // carousel state
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [page, setPage] = useState(0);

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w < 560) setItemsPerPage(1);
      else if (w < 960) setItemsPerPage(2);
      else setItemsPerPage(4);
    }
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // ensure page is valid when itemsPerPage changes
  useEffect(() => {
    const pageCount = Math.ceil(professionals.length / itemsPerPage);
    if (page >= pageCount) setPage(0);
  }, [itemsPerPage]);

  const pageCount = Math.ceil(professionals.length / itemsPerPage);
  const prev = () => setPage((p) => (p - 1 + pageCount) % pageCount);
  const next = () => setPage((p) => (p + 1) % pageCount);

  const visible = professionals.slice(page * itemsPerPage, page * itemsPerPage + itemsPerPage);

  return (
    <Wrapper id="services">
      <div className="lightBg" style={{ padding: "60px 0" }}>
        <div className="container">
          <Inner>
            <Header>
              <Title>How ProMarket Works</Title>
              <Subtitle>Three simple steps to connect with the best in the industry.</Subtitle>
            </Header>
            <Steps>
              <Step>
                <Badge>1</Badge>
                <StepTitle>Search Expertise</StepTitle>
                <StepText>Browse through thousands of verified professionals based on skills, location, and rating.</StepText>
              </Step>
              <Step>
                <Badge>2</Badge>
                <StepTitle>Compare & Review</StepTitle>
                <StepText>Read authentic client reviews and compare portfolios to find your perfect match.</StepText>
              </Step>
              <Step>
                <Badge>3</Badge>
                <StepTitle>Book Instantly</StepTitle>
                <StepText>Schedule a consultation or project start date directly through our secure platform.</StepText>
              </Step>
            </Steps>

            {/* Top Rated Professionals */}
            <TopRated>
              <TopHeader className="flexSpaceCenter">
                <h3 className="extraBold">Top Rated Professionals</h3>
                <div className="flexNullCenter">
                  <NavBtn onClick={prev} aria-label="previous">{'‹'}</NavBtn>
                  <NavBtn onClick={next} style={{ marginLeft: 10 }} aria-label="next">{'›'}</NavBtn>
                </div>
              </TopHeader>

              <CardsViewport>
                <CardsGrid>
                  {visible.map((p) => (
                    <ProCard key={p.id}>
                      <ImageWrap>
                        <img src={p.image} alt={p.name} />
                        <Rating>{p.rating.toFixed(1)} <span>★</span></Rating>
                      </ImageWrap>
                      <ProCategory>{p.category}</ProCategory>
                      <ProName>{p.name}</ProName>
                      <ProLocation>{p.location}</ProLocation>
                      <ProfileLink href={`/profile/${p.id}`} target="_self">View Profile</ProfileLink>
                    </ProCard>
                  ))}
                </CardsGrid>
              </CardsViewport>

              <Dots className="flexCenter">
                {Array.from({ length: pageCount }).map((_, i) => (
                  <Dot key={i} active={i === page} onClick={() => setPage(i)} />
                ))}
              </Dots>
            </TopRated>

            <Banner>
              <BannerInner className="flexSpaceCenter">
                <BannerText>
                  <BannerTitle>Ready to share your expertise?</BannerTitle>
                  <BannerSub>Join ProMarket today and connect with thousands of clients looking for your skills.</BannerSub>
                </BannerText>
                <BannerActions>
                  <ApplyBtn href="#">Apply as an Expert</ApplyBtn>
                  <LearnBtn href="#">Learn More</LearnBtn>
                </BannerActions>
              </BannerInner>
            </Banner>

          </Inner>
        </div>
      </div>
    </Wrapper>
  );
}

// Styled components adjusted to project sizing
const Wrapper = styled.section`
  width: 100%;
`;
const Inner = styled.div`
  width: 100%;
  max-width: 1200px; /* match header hero width */
  background: #eef6f5;
  border-radius: 12px;
  padding: 56px 48px; /* slightly increased top padding to match header spacing */
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.06);
  margin: 0 auto;
  @media (max-width: 960px) {
    padding: 36px 28px;
  }
  @media (max-width: 560px) {
    padding: 24px 16px;
    border-radius: 12px;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;
const Title = styled.h2`
  font-size: 40px;
  margin: 0 0 12px 0;
  font-weight: 700;
  @media (max-width: 560px) {
    font-size: 28px;
  }
`;
const Subtitle = styled.p`
  margin: 0;
  color: #6b7680;
  font-size: 14px;
`;
const Steps = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 960px) {
    flex-direction: column;
    gap: 18px;
  }
`;
const Step = styled.div`
  width: 33.333%;
  text-align: center;
  padding: 24px 18px;
  @media (max-width: 960px) {
    width: 100%;
    padding: 18px 12px;
  }
`;
const Badge = styled.div`
  width: 72px;
  height: 72px;
  margin: 0 auto 20px auto;
  border-radius: 16px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  color: #2e7270;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.09);
  font-size: 22px;
`;
const StepTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 700;
`;
const StepText = styled.p`
  margin: 0;
  color: #5a6468;
  font-size: 14px;
  line-height: 1.6;
`;

/* --- Top Rated Professionals styles --- */
const TopRated = styled.div`
  margin-top: 48px;
`;
const TopHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
`;
const NavBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #e6efee;
  background: #fff;
  color: #0e6b66;
  cursor: pointer;
`
const Dots = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
`;
const Dot = styled.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${(p) => (p.active ? '#0e6b66' : '#e6efee')};
  border: none;
  cursor: pointer;
`;
const CardsViewport = styled.div`
  overflow: hidden;
  margin-top: 8px;
`;
const CardsGrid = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  align-items: stretch;
`;
const ProCard = styled.div`
  background: #fff;
  border: 1px solid #e6f0ef;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(3, 12, 12, 0.04);
  display: flex;
  flex-direction: column;
`;
const ImageWrap = styled.div`
  position: relative;
  height: 180px;
  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;
const Rating = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #fff;
  padding: 6px 10px;
  border-radius: 16px;
  font-weight: 700;
  color: #333;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
`;
const ProCategory = styled.div`
  text-transform: uppercase;
  font-size: 12px;
  color: #4ba6a0;
  padding: 14px 18px 0 18px;
`;
const ProName = styled.h4`
  margin: 6px 0 0 18px;
  font-size: 16px;
`;
const ProLocation = styled.div`
  color: #6b7f7f;
  font-size: 13px;
  padding: 6px 18px 14px 18px;
`;
const ProfileLink = styled.a`
  display: block;
  text-align: center;
  width: calc(100% - 36px);
  margin: 0 18px 18px 18px;
  background: #eaf6f4;
  color: #0e6b66;
  padding: 10px 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-decoration: none;
`;

/* --- CTA Banner (bottom) --- */
const Banner = styled.div`
  margin-top: 48px;
  background: linear-gradient(180deg, #0e6b66 0%, #0a5250 100%);
  border-radius: 14px;
  padding: 26px;
  color: #fff;
`;
const BannerInner = styled.div`
  width: 100%;
  max-width: 1200px; /* match header/inner width */
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  @media (max-width: 560px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
const BannerText = styled.div``;
const BannerTitle = styled.h3`
  margin: 0 0 6px 0;
  font-size: 22px;
  font-weight: 800;
  color: #fff;
`;
const BannerSub = styled.p`
  margin: 0;
  color: rgba(255,255,255,0.95);
  font-size: 14px;
`;
const BannerActions = styled.div`
  display: flex;
  gap: 12px;
  @media (max-width: 560px) {
    width: 100%;
    margin-top: 12px;
    justify-content: flex-start;
  }
`;
const ApplyBtn = styled.a`
  background: #fff;
  color: #0a5b57;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 800;
  box-shadow: 0 8px 22px rgba(2,13,13,0.14);
  text-decoration: none;
`;
const LearnBtn = styled.a`
  background: transparent;
  color: rgba(255,255,255,0.95);
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.18);
  text-decoration: none;
  font-weight: 700;
`;







