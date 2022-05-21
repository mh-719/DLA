import React from 'react';
import PropTypes from 'prop-types';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import Button from './Button';
import resizeCanvas from '../utils/resizeCanvas';

const ResetButton = ({ frameId, setKey, seed, size, cluster, switchOn }) => {
  const resetRef = React.useRef(null);

  React.useEffect(() => resetRef.current.click(), []);

  const handleClick = () => {
    window.cancelAnimationFrame(frameId.current);

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    canvas.removeAttribute('style');
    const { width, height, ratio } = resizeCanvas(canvas);

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    seed.current.model.styleCanvas?.(canvas, switchOn.current);
    cluster.current = new seed.current.model(width, height, size.current);
    cluster.current.init(ctx, switchOn.current);

    setKey((prev) => prev + 1);
  };

  return (
    <Button
      id="reset-button"
      icon={<ReplayRoundedIcon />}
      onClick={handleClick}
      ref={resetRef}
      sx={{
        bgcolor: '#fff',
        '&:hover': {
          bgcolor: 'rgb(0 0 0 / 0.05)',
        },
      }}
    >
      Reset
    </Button>
  );
};

ResetButton.propTypes = {
  frameId: PropTypes.exact({ current: PropTypes.number }),
  setKey: PropTypes.func,
  seed: PropTypes.exact({ current: PropTypes.object }),
  size: PropTypes.exact({ current: PropTypes.object }),
  cluster: PropTypes.exact({ current: PropTypes.object }),
  switchOn: PropTypes.exact({ current: PropTypes.bool }),
};

export default ResetButton;
