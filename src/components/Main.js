import React from 'react';
import Stack from '@mui/material/Stack';
import Description from './Description';
import Simulation from './Simulation';

const Main = () => (
  <Stack
    component="main"
    flexGrow={1}
    justifyContent="center"
    maxWidth="min-content"
    mt={[2, 0]}
    mb={[3, 0]}
  >
    <Description />
    <Simulation />
  </Stack>
);

export default Main;
