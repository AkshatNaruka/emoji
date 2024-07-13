import React, { useState, useEffect } from 'react';
import EmojiGrid from '../components/EmojiGrid';
import emojiUnicodeData from 'unicode-emoji-json';
import emojiKeywords from 'emojilib';
import _ from 'lodash';

const escapeUnicode = ({ emoji }) => emoji.split('').map(unit => `\\u${unit.charCodeAt(0).toString(16).padStart(4, '0')}`).join('');
const getEmojiCodePoints = ({ emoji }) => emoji.codePointAt(0) ? `0x${emoji.codePointAt(0)?.toString(16)}` : undefined;

const Emojis = () => {
  const [emojis, setEmojis] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    const emojisData = _.map(emojiUnicodeData, (emojiInfo, emoji) => ({
      ...emojiInfo,
      emoji,
      title: _.capitalize(emojiInfo.name),
      keywords: emojiKeywords[emoji],
      codePoints: getEmojiCodePoints({ emoji }),
      unicode: escapeUnicode({ emoji }),
    }));

    setEmojis(emojisData);
  }, []);

  const filteredEmojis = emojis.filter(emoji => {
    return (
      emoji.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emoji.keywords?.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="mx-auto max-w-6xl p-4">
      <input
        type="text"
        placeholder="Search emojis (e.g. 'smile')..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-lg mb-4"
      />
      
      <EmojiGrid emojiInfos={filteredEmojis} />
    </div>
  );
};

export default Emojis;
