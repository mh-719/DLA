import React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import MuiButton from '@mui/material/Button';
import MuiIconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const OutlinedButton = React.forwardRef((props, ref) => (
  <MuiButton
    variant="outlined"
    size="small"
    disableTouchRipple
    ref={ref}
    {...props}
  />
));

OutlinedButton.displayName = 'OutlinedButton';

const StyledOutlinedButton = styled(OutlinedButton)`
  text-transform: none;
  color: #000;
  border-color: rgb(0 0 0 / 0.4);
  width: 105px;
  &:hover {
    border-color: #000;
  }
`;

const IconButton = React.forwardRef((props, ref) => (
  <MuiIconButton disableTouchRipple ref={ref} {...props} />
));

IconButton.displayName = 'IconButton';

const StyledIconButton = styled(IconButton)`
  width: 34px;
  height: 34px;
  color: #000;
  border: 1px solid rgb(0 0 0 / 0.4);
  border-radius: 12px;
  &:hover {
    border-color: #000;
  }
  &.Mui-disabled {
    border-color: rgb(0 0 0 / 0.12);
  }
`;

const Button = React.forwardRef(({ icon, children, ...props }, ref) => {
  const matches = useMediaQuery((theme) => theme.breakpoints.up('md'));

  if (matches) {
    return (
      <StyledOutlinedButton startIcon={icon} ref={ref} {...props}>
        {children}
      </StyledOutlinedButton>
    );
  }

  return (
    <Stack alignItems="center">
      <StyledIconButton ref={ref} {...props}>
        {icon}
      </StyledIconButton>
      <Typography
        variant="caption"
        fontWeight={500}
        color={props.disabled ? 'rgb(0 0 0 / 0.26)' : 'rgb(0 0 0 / 0.6)'}
      >
        {children}
      </Typography>
    </Stack>
  );
});

Button.displayName = 'Button';

Button.propTypes = {
  icon: PropTypes.node,
  children: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Button;
