import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Terms = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" gutterBottom>
          Terms of Use
        </Typography>
        <Typography variant="body1" paragraph>
          Read our terms and conditions.
        </Typography>
      </Container>
    </Box>
  );
};

export default Terms;
