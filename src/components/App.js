import React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Main from './Main';
import Footer from './Footer';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      md: 800,
    },
  },
});

const App = () => (
  <ThemeProvider theme={theme}>
    <Main />
    <Footer />
  </ThemeProvider>
);

export default App;
