import React from "react";
import emojipedia from "./emojipedia";
import EmojiList from "./components/EmojiList.jsx";

function App() {
  return (
    <div>
      <h1>
        <span>emojipedia</span>
      </h1>
      <EmojiList emojis={emojipedia} />
    </div>
  );
}

export default App;
