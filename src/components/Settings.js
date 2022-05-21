import React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import SeedSelect from './SeedSelect';
import SizeSelect from './SizeSelect';
import Slider from './Slider';
import Switch from './Switch';

const Settings = ({ seed, size, stickiness, switchOn, cluster }) => (
  <Box boxSizing="border-box" p={[2, 3]} width={[435, 'auto']}>
    <Grid
      container
      direction={['row', 'column']}
      alignItems={['center', 'normal']}
      columnSpacing={2}
      rowSpacing={[3, '26px']}
    >
      <Grid item xs={6}>
        <SeedSelect seed={seed} />
      </Grid>
      <Grid item xs={6}>
        <SizeSelect size={size} />
      </Grid>
      <Grid item xs>
        <Slider stickiness={stickiness} />
      </Grid>
      <Grid item xs="auto">
        <Switch switchOn={switchOn} seed={seed} cluster={cluster} />
      </Grid>
    </Grid>
  </Box>
);

Settings.propTypes = {
  seed: PropTypes.exact({ current: PropTypes.object }),
  size: PropTypes.exact({ current: PropTypes.object }),
  stickiness: PropTypes.exact({ current: PropTypes.number }),
  switchOn: PropTypes.exact({ current: PropTypes.bool }),
  cluster: PropTypes.exact({ current: PropTypes.object }),
};

export default Settings;
