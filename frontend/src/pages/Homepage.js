import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import HomePageImage from "../assets/home_page.png";
import { LightPurpleButton } from '../components/buttonStyles';

const Homepage = () => {
    return (
        <>
        <FullPageImageContainer>
            <Overlay>
                <TextContainer>
                    <LearnCodingText>Jitendra Vaghela</LearnCodingText>
                    <StyledTitle>
                        Welcome to <Highlight>Star Academy</Highlight>
                    </StyledTitle>
                    <StyledText>
                        Star Academy, we believe that every student has the potential to shine bright. Established with a vision to provide quality education and holistic development, we are committed to nurturing young minds with knowledge, confidence, and creativity.
                    </StyledText>
                    <StyledBox>
                        <StyledLink to="/choose">
                            <LightPurpleButton variant="contained" fullWidth>
                                Login
                            </LightPurpleButton>
                        </StyledLink>
                    </StyledBox>
                </TextContainer>
            </Overlay>
        </FullPageImageContainer>
        <AboutSection>
            <AboutTitle>About Us</AboutTitle>
            <AboutText>
                Star Academy, we believe that every student has the potential to shine bright. Established with a vision to provide quality education and holistic development, we are committed to nurturing young minds with knowledge, confidence, and creativity.
                <br /><br />
                Our team of dedicated educators and mentors work passionately to create a learning environment that is engaging, supportive, and inspiring. Whether it’s academic excellence, competitive exam preparation, or personality development, Star Academy equips students with the skills and mindset they need to succeed in today’s dynamic world.
            </AboutText>
        </AboutSection>
        <ContactSection>
            <ContactTitle>Contact Details</ContactTitle>
            <ContactContent>
                <MapImage src="https://cdn-icons-png.flaticon.com/512/684/684908.png" alt="Map" />
                <ContactInfo>
                    <ContactName>Star Academy</ContactName>
                    <ContactAddress>
                        Star Academy, address
                    </ContactAddress>
                    <ContactPhone>+91 1111111111</ContactPhone>
                    <ContactEmail>
                      <a href="mailto:Test@gmail.com" style={{color: '#28a745', textDecoration: 'none'}}>
                        jeetvaghela7924@gmail.com
                      </a>
                    </ContactEmail>
                </ContactInfo>
            </ContactContent>
        </ContactSection>
        </>
    );
};

export default Homepage;

const FullPageImageContainer = styled.div`
  height: 100vh;
  width: 100%;
  background-image: url(${HomePageImage});
  background-size: cover;
  background-position: center;
  position: relative;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const TextContainer = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  max-width: 900px;
  color: white;
  text-align: center;
`;

const LearnCodingText = styled.p`
  background-color: rgba(255, 255, 255, 0.3);
  display: inline-block;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 0.9rem;
  margin-bottom: 20px;
`;

const StyledTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin: 0 0 20px 0;
`;

const Highlight = styled.span`
  color: #FFD700; /* Gold color */
`;

const StyledText = styled.p`
  font-size: 1.1rem;
  line-height: 1.5;
  margin-bottom: 30px;
`;

const StyledBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;

const AboutSection = styled.section`
  padding: 40px 20px;
  max-width: 900px;
  margin: 40px auto;
  text-align: center;
`;

const AboutTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 20px;
`;

const AboutText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
`;

const ContactSection = styled.section`
  padding: 40px 20px;
  max-width: 900px;
  margin: 40px auto;
  text-align: center;
`;

const ContactTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 20px;
`;

const ContactContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
`;

const MapImage = styled.img`
  width: 150px;
  height: 150px;
`;

const ContactInfo = styled.div`
  max-width: 400px;
  text-align: left;
`;

const ContactName = styled.h3`
  font-weight: bold;
  margin-bottom: 10px;
`;

const ContactAddress = styled.p`
  color: #666;
  margin-bottom: 10px;
`;

const ContactPhone = styled.p`
  color: #007bff;
  font-weight: bold;
  margin-bottom: 5px;
`;

const ContactEmail = styled.p`
  color: #28a745;
  font-weight: bold;
`;
