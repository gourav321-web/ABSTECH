import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout';

// Import Page Components
import Home from './pages/Home/Home';

// About Us Imports
import About from './pages/AboutPage/About';
import BusinessProfile from './pages/AboutPage/BusinessProfile';
import OurApproach from './pages/AboutPage/OurApproach';
import Culture from './pages/AboutPage/Culture';
import Diversity from './pages/AboutPage/Diversity';
import Investor from './pages/AboutPage/Investor';
import BeyondBusiness from './pages/AboutPage/BeyoundBusiness';

// Services Imports
import Services from './pages/OurServices/Services';
import AbsitTraining from './pages/OurServices/AbsitTraining';
import AbsoluteSmsing from './pages/OurServices/AbsoluteSmsing';
import MsgBar from './pages/OurServices/MsgBar';

// Products Imports
import Products from './pages/Products/Products';
import ArchStudio from './pages/Products/ArchStudio';
import BestofArchitects from './pages/Products/BestofArchitects';
import CadMaxTutorial from './pages/Products/CadMaxTutorial';
import CadMaxTutorialHindi from './pages/Products/CadMaxTutorialHindi';
import HighTechDigitalDining from './pages/Products/HighTechDigitalDining';
import RenderingEngine from './pages/Products/RenderingEngine';

// Industries Imports
import Industries from './pages/Industries/Industries';
import Architecture from './pages/Industries/Architecture';
import Education from './pages/Industries/Education';
import Hospitality from './pages/Industries/Hospitality';
import Marketing from './pages/Industries/Marketing';

// Terms of Use Imports
import Terms from './pages/TermOfUse/Terms';
import Careers from './pages/TermOfUse/Careers';
import Employees from './pages/TermOfUse/Employees';
import Legal from './pages/TermOfUse/Legal';
import OurClients from './pages/TermOfUse/OurClients';
import Suggestions from './pages/TermOfUse/Suggestions';

import Contact from './pages/Contact/Contact';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a73e8',
      light: '#63a4ff',
      dark: '#0046b5',
      contrastText: '#fff',
    },
    secondary: {
      main: '#f50057',
      light: '#ff4081',
      dark: '#c51162',
      contrastText: '#fff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#4a4a4a',
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      marginBottom: '1.5rem',
      [createTheme().breakpoints.down('md')]: {
        fontSize: '2.5rem',
      },
    },
    h2: {
      fontSize: '2.75rem',
      fontWeight: 700,
      lineHeight: 1.2,
      marginBottom: '1.25rem',
      [createTheme().breakpoints.down('md')]: {
        fontSize: '2rem',
      },
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
      marginBottom: '1rem',
      [createTheme().breakpoints.down('md')]: {
        fontSize: '1.75rem',
      },
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.3,
      marginBottom: '0.75rem',
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
      marginBottom: '0.5rem',
    },
    h6: {
      fontSize: '1.1rem',
      fontWeight: 600,
      lineHeight: 1.4,
      marginBottom: '0.5rem',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      color: '#4a4a4a',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: '#666',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.5px',
    },
    subtitle1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
      color: '#4a4a4a',
    },
    subtitle2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: '#666',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          boxShadow: 'none',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9375rem',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.05)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 8px 25px 0 rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '& fieldset': {
              borderColor: '#e0e0e0',
            },
            '&:hover fieldset': {
              borderColor: '#1a73e8',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#1a73e8',
              borderWidth: '1px',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 10px 0 rgba(0, 0, 0, 0.05)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          color: '#1a1a1a',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#1a73e8',
          textDecoration: 'none',
          fontWeight: 500,
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          
          {/* About Us Routes */}
          <Route path="/about" element={<About />}>
            <Route index element={null} />
            <Route path="our-approach" element={<OurApproach />} />
            <Route path="culture" element={<Culture />} />
            <Route path="diversity" element={<Diversity />} />
            <Route path="investor" element={<Investor />} />
            <Route path="beyond-business" element={<BeyondBusiness />} />
          </Route>
          <Route path="/about/business-profile" element={<BusinessProfile />} />
          
          {/* Services Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/absit-training" element={<AbsitTraining />} />
          <Route path="/services/absolute-smsing" element={<AbsoluteSmsing />} />
          <Route path="/services/msg-bar" element={<MsgBar />} />
          
          {/* Products Routes */}
          <Route path="/products" element={<Products />}>
            <Route index element={null} />
            <Route path="arch-studio" element={<ArchStudio />} />
            <Route path="best-of-architects" element={<BestofArchitects />} />
            <Route path="cadmax-tutorial" element={<CadMaxTutorial />} />
            <Route path="cadmax-tutorial-hindi" element={<CadMaxTutorialHindi />} />
            <Route path="high-tech-digital-dining" element={<HighTechDigitalDining />} />
            <Route path="rendering-engine" element={<RenderingEngine />} />
          </Route>
          
          {/* Industries Routes */}
          <Route path="/industries" element={<Industries />}>
            <Route index element={null} />
            <Route path="architecture" element={<Architecture />} />
            <Route path="education" element={<Education />} />
            <Route path="hospitality" element={<Hospitality />} />
            <Route path="marketing" element={<Marketing />} />
          </Route>
          
          {/* Terms of Use Routes */}
          <Route path="/terms" element={<Terms />}>
            <Route index element={null} />
            <Route path="careers" element={<Careers />} />
            <Route path="employees" element={<Employees />} />
            <Route path="legal" element={<Legal />} />
            <Route path="our-clients" element={<OurClients />} />
            <Route path="suggestions" element={<Suggestions />} />
          </Route>
          
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
