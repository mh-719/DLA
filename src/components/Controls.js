import React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import MuiDivider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Settings from './Settings';
import Actions from './Actions';
import seeds from '../simulation/seeds';
import sizes from '../simulation/sizes';

const Divider = () => {
  const matches = useMediaQuery((theme) => theme.breakpoints.up('md'));

  return (
    <MuiDivider
      orientation={matches ? 'horizontal' : 'vertical'}
      flexItem
      sx={{ borderColor: 'rgb(0 0 0 / 0.26)' }}
    />
  );
};

const Div = styled((props) => (
  <Stack
    direction={['row', 'column']}
    divider={<Divider />}
    bgcolor="#f8f8f8"
    borderTop={[1, 0]}
    borderLeft={[0, 1]}
    {...props}
  />
))(({ theme }) => ({
  borderBottomRightRadius: '11px',
  [theme.breakpoints.down('md')]: {
    borderBottomLeftRadius: '11px',
  },
  [theme.breakpoints.up('md')]: {
    borderTopRightRadius: '11px',
  },
}));

const Controls = () => {
  const refs = {
    seed: React.useRef(seeds[0].value),
    size: React.useRef(sizes[0].value),
    stickiness: React.useRef(1),
    switchOn: React.useRef(false),
    cluster: React.useRef(null),
  };

  return (
    <Div>
      <Settings {...refs} />
      <Actions {...refs} />
    </Div>
  );
};

export default Controls;
