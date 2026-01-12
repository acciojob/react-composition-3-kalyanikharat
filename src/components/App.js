import React from "react";
import Tooltip from "./Tooltip";

function App() {
  return (
    <div style={{ padding: "50px" }}>
      <Tooltip text="This is a tooltip for Hello">
        <p>Hello World</p>
      </Tooltip>

      <Tooltip text="Tooltip for button">
        <button>Hover me</button>
      </Tooltip>

      <Tooltip text="Tooltip for link">
        <a href="#">Hover over this link</a>
      </Tooltip>
    </div>
  );
}

export default App;

