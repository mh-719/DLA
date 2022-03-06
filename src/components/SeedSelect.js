import React from 'react';
import PropTypes from 'prop-types';
import Select from './Select';
import seeds from '../simulation/seeds';

const SeedSelect = ({ seed }) => {
  const [value, setValue] = React.useState(seeds[0].value);

  const handleChange = (event) => {
    setValue(event.target.value);
    seed.current = event.target.value;
    document.getElementById('reset-button').click();
  };

  return (
    <Select
      id="seed-select"
      label="Seed Type"
      options={seeds}
      value={value}
      onChange={handleChange}
    />
  );
};

SeedSelect.propTypes = {
  seed: PropTypes.exact({ current: PropTypes.object }),
};

export default SeedSelect;
