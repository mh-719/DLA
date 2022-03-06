import React from 'react';
import PropTypes from 'prop-types';
import Select from './Select';
import sizes from '../simulation/sizes';

const SizeSelect = ({ size }) => {
  const [value, setValue] = React.useState(sizes[0].value);

  const handleChange = (event) => {
    setValue(event.target.value);
    size.current = event.target.value;
    document.getElementById('reset-button').click();
  };

  return (
    <Select
      id="size-select"
      label="Particle Size"
      options={sizes}
      value={value}
      onChange={handleChange}
    />
  );
};

SizeSelect.propTypes = {
  size: PropTypes.exact({ current: PropTypes.object }),
};

export default SizeSelect;
