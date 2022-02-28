import React from 'react';
import Typography from '@mui/material/Typography';

const Description = () => (
  <>
    <Typography variant="h5" fontWeight="bold" gutterBottom>
      Diffusion-Limited Aggregation
    </Typography>
    <Typography variant="body2" paragraph>
      Diffusion-limited aggregation (DLA) is a model for growth in systems with low particle density.
      In this model, particles move randomly due to diffusion and stick together upon collision to
      form highly branched clusters with fractal structure. Computer simulations of DLA are often used
      to study phenomena such as electrochemical deposition and crystal growth.
    </Typography>
  </>
);

export default Description;
