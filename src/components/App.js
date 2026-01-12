import React from 'react';
import Tooltip from './Tooltip';

function App() {
  return (
    <div>
      <Tooltip text="This is another tooltip">
        <p>Hover over me</p>
      </Tooltip>
      <Tooltip text="another tooltip">
        <p>Hover over me to see</p>
      </Tooltip>
    </div>
  );
}

export default App;
