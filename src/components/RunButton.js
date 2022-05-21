import React from 'react';
import PropTypes from 'prop-types';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import Button from './Button';

const RunButton = ({ frameId, cluster, stickiness, switchOn }) => {
  const [running, setRunning] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const simulate = (ctx) => {
    const p = cluster.current.randomWalk(stickiness);
    cluster.current.draw(ctx, p, switchOn.current);

    if (p.isLast) {
      window.cancelAnimationFrame(frameId.current);
      setDisabled(true);
    } else {
      frameId.current = window.requestAnimationFrame(() => simulate(ctx));
    }
  };

  const handleClick = () => {
    if (running) {
      window.cancelAnimationFrame(frameId.current);
    } else {
      const canvas = document.getElementById('canvas');
      const ctx = canvas.getContext('2d');
      simulate(ctx);
    }

    setRunning((prev) => !prev);
  };

  return (
    <Button
      icon={running ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
      onClick={handleClick}
      disabled={disabled}
      sx={{
        bgcolor: running ? '#f99696' : '#08f27d',
        '&:hover': {
          bgcolor: running ? '#f78080' : '#07df73',
        },
        '&.Mui-disabled': {
          bgcolor: 'rgb(0 0 0 / 0.12)',
        },
      }}
    >
      {running ? 'Pause' : 'Run'}
    </Button>
  );
};

RunButton.propTypes = {
  frameId: PropTypes.exact({ current: PropTypes.number }),
  cluster: PropTypes.exact({ current: PropTypes.object }),
  stickiness: PropTypes.exact({ current: PropTypes.number }),
  switchOn: PropTypes.exact({ current: PropTypes.bool }),
};

export default RunButton;
