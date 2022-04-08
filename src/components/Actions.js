import React from 'react';
import Stack from '@mui/material/Stack';
import RunButton from './RunButton';
import ResetButton from './ResetButton';

const Actions = (props) => {
  const frameId = React.useRef(null);
  const [key, setKey] = React.useState(0);

  return (
    <Stack
      direction={['column', 'row']}
      flexGrow={1}
      justifyContent="space-evenly"
      alignItems="center"
    >
      <RunButton key={key} frameId={frameId} {...props} />
      <ResetButton frameId={frameId} setKey={setKey} {...props} />
    </Stack>
  );
};

export default Actions;
