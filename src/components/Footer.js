import React from 'react';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import GitHubIcon from '@mui/icons-material/GitHub';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const GitHubLink = () => (
  <Tooltip title="GitHub Repository" placement="top">
    <IconButton
      component="a"
      href="https://github.com/mh-719/DLA"
      disableTouchRipple
      sx={{
        color: '#000',
        p: '6px',
        '&:hover': {
          bgcolor: 'rgb(0 0 0 / 0.08)',
        },
      }}
    >
      <GitHubIcon fontSize="small" />
    </IconButton>
  </Tooltip>
);

const Footer = () => (
  <Stack
    component="footer"
    direction="row"
    alignItems="center"
    spacing={0.5}
    mb={0.5}
  >
    <GitHubLink />
    <Typography variant="caption">
      © 2022 mh-719
    </Typography>
  </Stack>
);

export default Footer;
