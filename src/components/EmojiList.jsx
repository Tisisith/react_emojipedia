import Emoji from "./Emoji.jsx";

const EmojiList = ({ emojis }) => {
  return (
    <div>
      <dl className="dictionary">
        {emojis.map((emoji) => (
          <Emoji key={emoji.id} emoji={emoji} />
        ))}
      </dl>
    </div>
  );
};

export default EmojiList;
