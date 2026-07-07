import React from "react";

function Assistant() {
  return (
    <div>
      <h1>Smart Bharat AI Assistant</h1>
      <p>
        Welcome to Smart Bharat Assistant. Ask questions and get help related
        to India.
      </p>

      <div>
        <input
          type="text"
          placeholder="Ask something..."
        />
        <button>Send</button>
      </div>
    </div>
  );
}

export default Assistant;