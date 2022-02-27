import React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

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
    {/**/}
  </ThemeProvider>
);

export default App;
