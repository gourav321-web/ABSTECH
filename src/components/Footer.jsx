import React from 'react';
import { Box, Container, Grid, Typography, Link, styled } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

// Company logos from public/assets/footerlogo
const companyLogos = [
  '/assets/footerlogo/Absit.png',
  '/assets/footerlogo/Abspub.png',
  '/assets/footerlogo/Archsoft.png',
  '/assets/footerlogo/DesignLab.png',
  '/assets/footerlogo/Envato.png',
  '/assets/footerlogo/Fedex.png',
  '/assets/footerlogo/Shazam.png',
  '/assets/footerlogo/Spotify.png'
];

// Keyframes for infinite scroll animation
const scroll = {
  '@keyframes scroll': {
    '0%': { transform: 'translateX(0)' },
    '100%': { transform: 'translateX(calc(-250px * 4))' } // Adjust based on logo width * number of logos
  }
};

const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  overflow: 'hidden',
  padding: theme.spacing(4, 0),
  position: 'relative',
  width: '100%',
  height: '100px', // Fixed height for the container
  margin: '0 auto',
  '&:before, &:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    width: '100px',
    height: '100%',
    zIndex: 2,
  },
  '&:before': {
    left: 0,
    background: 'linear-gradient(to left, rgba(255, 255, 255, 0), white)'
  },
  '&:after': {
    right: 0,
    background: 'linear-gradient(to right, rgba(255, 255, 255, 0), white)'
  },
  '& .logo-slide': {
    display: 'flex',
    animation: 'scroll 30s linear infinite',
    alignItems: 'center',
    minWidth: '100%',
    padding: '0 20px',
    height: '100%', // Ensure it takes full height of container
  },
  '& .logo-slide:hover': {
    animationPlayState: 'paused',
  },
  '& img': {
    height: (props) => {
      // Alternate between small and large logos
      const index = props['data-index'];
      return index % 2 === 0 ? '70px' : '40px';
    },
    width: 'auto',
    maxWidth: (props) => (props['data-index'] % 2 === 0 ? '140px' : '80px'),
    minWidth: (props) => (props['data-index'] % 2 === 0 ? '120px' : '60px'),
    margin: '0 25px',
    objectFit: 'contain',
    opacity: 0.9,
    flexShrink: 0,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
      opacity: 1
    }
  },
  '&::-webkit-scrollbar': {
    height: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: theme.palette.grey[300],
    borderRadius: 2,
  },
}));

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        backgroundColor: '#1a1a1a',
        color: 'white',
        pt: 0,  // Removed top padding
        pb: 6,
        mt: 0,  // Removed auto margin top
      }}
    >
      {/* Get in Touch Section */}
      <Box sx={{ width: '100%', backgroundColor: 'white', py: 6, mt: 0 }}>
        <Container maxWidth="lg" sx={{ color: '#1a1a1a' }}>
          <Typography variant="h4" component="h2" sx={{ 
            fontWeight: 'bold',
            mb: 3,
            color: '#1a1a1a',
            fontSize: { xs: '1.8rem', sm: '2.125rem' },
            textAlign: 'center'
          }}>
            Get in Touch
          </Typography>
          <Typography variant="body1" sx={{ 
            color: '#4a4a4a',
            maxWidth: '800px',
            mx: 'auto',
            textAlign: 'center',
            mb: 4,
            lineHeight: 1.7,
            fontSize: { xs: '1rem', sm: '1.1rem' }
          }}>
            Whether one is looking for more support, more opportunity or more reward, Absit is the name you can count on. Employees' contribution—no matter how small or how big never goes unnoticed. Absit offers opportunities that help the employees vroom ahead in their career.
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Link
              href="/contact"
              component={RouterLink}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#000000',
                color: '#ffffff',
                px: 5,
                py: 1.8,
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1.05rem',
                letterSpacing: '0.3px',
                border: '2px solid #000000',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  backgroundColor: '#ffffff',
                  color: '#000000',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }
              }}
            >
              Contact Us
            </Link>
          </Box>
        </Container>
      </Box>

      {/* Company Logos Section */}
      <Box sx={{ width: '100%', backgroundColor: 'white', py: 4 }}>
        <Container maxWidth={false} sx={{ maxWidth: '1200px', px: { xs: 2, sm: 3, md: 4 } }}>
          <LogoContainer>
            <style jsx global>{`
              @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(-250px * 4)); }
              }
            `}</style>
            <div className="logo-slide">
              {[...companyLogos, ...companyLogos].map((logo, index) => (
                <Box key={index} sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '200px',
                  height: '100%',
                }}>
                  <img 
                    src={logo} 
                    alt={`Company ${index % companyLogos.length + 1}`}
                    data-index={index % companyLogos.length}
                    style={{
                      width: 'auto',
                      height: 'auto',
                      maxHeight: '70px',
                    }}
                  />
                </Box>
              ))}
            </div>
          </LogoContainer>
        </Container>
      </Box>

      <Container maxWidth="lg">
        
        <Box sx={{ 
          mt: 4, 
          pt: 3, 
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2
        }}>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            Copyright © {new Date().getFullYear()} | Powered by Absit software
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            gap: 3,
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', sm: 'flex-end' },
            width: { xs: '100%', sm: 'auto' },
            mt: { xs: 2, sm: 0 }
          }}>
            <Link 
              component={RouterLink}
              to="/terms/legal" 
              color="inherit" 
              underline="hover" 
              variant="body2" 
              sx={{ 
                '&:hover': { 
                  color: '#1976d2',
                  textDecoration: 'none',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Legal
            </Link>
            <Link 
              component={RouterLink}
              to="/terms/suggestions" 
              color="inherit" 
              underline="hover" 
              variant="body2" 
              sx={{ 
                '&:hover': { 
                  color: '#1976d2',
                  textDecoration: 'none',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Suggestions
            </Link>
            <Link 
              component={RouterLink}
              to="/terms" 
              color="inherit" 
              underline="hover" 
              variant="body2" 
              sx={{ 
                '&:hover': { 
                  color: '#1976d2',
                  textDecoration: 'none',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Terms & Conditions
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
