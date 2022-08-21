# DLA

Diffusion-limited aggregation (DLA) is a model for growth in systems with low particle density.
In this model, particles move randomly due to diffusion and stick together upon collision to
form highly branched clusters with fractal structure. Computer simulations of DLA are often used
to study phenomena such as electrochemical deposition and crystal growth.

This [React app](https://mh-719.github.io/DLA) simulates and visualizes DLA in 2D.

## Run Locally

```bash
# Clone the repository
git clone https://github.com/mh-719/DLA.git
cd DLA

# Install dependencies
npm install

# Start development server
npm start
```

## Example Results

<p align="center">
  <img src="./assets/point_seed_growth.png" width="300" height="300" />
  <img src="./assets/rectangular_seed_growth.png" width="400" height="300" />
  <img src="./assets/circular_seed_growth.png" width="300" height="300" />
  <img src="./assets/linear_seed_growth.png" width="400" height="300" />
</p>
