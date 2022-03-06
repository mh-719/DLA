import React from 'react';
import Stack from '@mui/material/Stack';
import Display from './Display';
import Controls from './Controls';

const Simulation = () => (
  <Stack direction={['column', 'row']} border={1} borderRadius={3}>
    <Display />
    <Controls />
  </Stack>
);

export default Simulation;
