import React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MuiSlider from '@mui/material/Slider';
import { alpha } from '@mui/material/styles';

const Label = () => (
  <Box
    component="span"
    fontWeight={500}
    color="rgb(0 0 0 / 0.6)"
    mr={2}
  >
    Probability of particle sticking:
  </Box>
);

const Slider = ({ stickiness }) => {
  const [value, setValue] = React.useState(1);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    stickiness.current = newValue;
  };

  return (
    <Stack width={240} spacing="13px">
      <Typography id="stickiness-slider" variant="body2">
        <Label />
        {value.toFixed(2)}
      </Typography>
      <MuiSlider
        aria-labelledby="stickiness-slider"
        size="small"
        min={0.01}
        step={0.01}
        max={1}
        value={value}
        onChange={handleChange}
        sx={{
          py: '5px !important',
          '& .MuiSlider-thumb': {
            '&.Mui-active': {
              boxShadow: `0 0 0 8px ${alpha('#1976d2', 0.16)}`,
            },
          },
        }}
      />
    </Stack>
  );
};

Slider.propTypes = {
  stickiness: PropTypes.exact({ current: PropTypes.number }),
};

export default Slider;
