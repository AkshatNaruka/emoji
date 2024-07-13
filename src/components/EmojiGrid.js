import React from 'react';
import EmojiCard from './EmojiCard';

const EmojiGrid = ({ emojiInfos }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {emojiInfos.map(emojiInfo => (
        <EmojiCard key={emojiInfo.emoji} emojiInfo={emojiInfo} />
      ))}
    </div>
  );
};

export default EmojiGrid;
