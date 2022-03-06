import React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import MuiFormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import MuiSelect from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

const FormLabel = styled(MuiFormLabel)`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
`;

const Select = ({ id, label, options, ...props }) => (
  <FormControl size="small" fullWidth>
    <FormLabel id={id}>
      {label}
    </FormLabel>
    <MuiSelect labelId={id} {...props}>
      {options.map(({ description, value }) => (
        <MenuItem key={description} value={value}>
          {description}
        </MenuItem>
      ))}
    </MuiSelect>
  </FormControl>
);

Select.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.exact({
    description: PropTypes.string,
    value: PropTypes.object,
  })),
};

export default Select;
