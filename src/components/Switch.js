import React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import MuiFormControlLabel from '@mui/material/FormControlLabel';
import MuiSwitch from '@mui/material/Switch';

const FormControlLabel = styled((props) => (
  <MuiFormControlLabel
    slotProps={{
      typography: {
        variant: 'body2',
        marginLeft: ['10px', '8px'],
        width: [95, 'auto'],
      },
    }}
    {...props}
  />
))({
  margin: 0,
});

const StyledSwitch = styled((props) => (
  <MuiSwitch disableRipple {...props} />
))({
  padding: 0,
  width: 28,
  height: 16,
  borderRadius: 10,
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 12,
    height: 12,
    boxShadow: 'none',
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#1976d2',
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#1976d2',
      border: '3px solid #fff',
    },
  },
  '& .MuiSwitch-track': {
    transition: 'none',
  },
  '&:hover': {
    '& .MuiSwitch-track': {
      opacity: 0.25,
    },
    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
      backgroundColor: '#42a5f5',
    },
  },
});

const Switch = ({ switchOn, seed, cluster }) => {
  const handleChange = (event) => {
    const colorByDistance = event.target.checked;
    switchOn.current = colorByDistance;

    const display = document.getElementById('display');
    display.style.backgroundColor = colorByDistance ? '#000' : '#fff';

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    seed.current.model.styleCanvas?.(canvas, colorByDistance);
    cluster.current.drawAll(ctx, colorByDistance);
  };

  return (
    <FormControlLabel
      control={<StyledSwitch onChange={handleChange} />}
      label="Color particles by distance"
    />
  );
};

Switch.propTypes = {
  switchOn: PropTypes.exact({ current: PropTypes.bool }),
  seed: PropTypes.exact({ current: PropTypes.object }),
  cluster: PropTypes.exact({ current: PropTypes.object }),
};

export default Switch;
