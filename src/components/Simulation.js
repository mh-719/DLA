import React from 'react';
import Stack from '@mui/material/Stack';
import Display from './Display';

const Simulation = () => (
  <Stack direction={['column', 'row']} border={1} borderRadius={3}>
    <Display />
  </Stack>
);

export default Simulation;
