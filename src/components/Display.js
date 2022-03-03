import React from 'react';
import { styled } from '@mui/material/styles';

const width = 470;
const height = 350;

const Canvas = styled('canvas')({
  width,
  height,
  boxSizing: 'border-box',
});

const Div = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: `${width + 32}px`,
  height: `${height + 32}px`,
  backgroundColor: '#fff',
  borderTopLeftRadius: '11px',
  [theme.breakpoints.down('md')]: {
    borderTopRightRadius: '11px',
  },
  [theme.breakpoints.up('md')]: {
    borderBottomLeftRadius: '11px',
  },
}));

const Display = () => (
  <Div id="display">
    <Canvas id="canvas" />
  </Div>
);

export default Display;
