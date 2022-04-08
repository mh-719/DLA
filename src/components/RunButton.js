import React from 'react';
import PropTypes from 'prop-types';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import Button from './Button';

const RunButton = ({ frameId }) => {
  const [running, setRunning] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const handleClick = () => {
    if (running) {
      window.cancelAnimationFrame(frameId.current);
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
};

export default RunButton;
