import React from 'react';
import { useCopy } from '../composables/copy';

const EmojiCard = ({ emojiInfo }) => {
  const { emoji, title, codePoints, unicode } = emojiInfo;
  const { copy } = useCopy();

  const copyEmoji = () => {
    copy(emoji, { notificationMessage: `Emoji ${emoji} copied to the clipboard` });
  };

  const copyCodePoints = () => {
    copy(codePoints, { notificationMessage: `Code points '${codePoints}' copied to the clipboard` });
  };

  const copyUnicode = () => {
    copy(unicode, { notificationMessage: `Unicode '${unicode}' copied to the clipboard` });
  };

  return (
    <div className="c-card flex items-center gap-3 py-8px pl-10px pr-5px">
      <div className="cursor-pointer text-30px" onClick={copyEmoji}>
        {emoji}
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate font-bold">
          {title}
        </div>

        <div className="flex gap-2 text-xs font-mono opacity-70">
          <span className="cursor-pointer transition hover:text-primary" onClick={copyCodePoints}>
            {codePoints}
          </span>
          <span className="cursor-pointer truncate transition hover:text-primary" onClick={copyUnicode}>
            {unicode}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmojiCard;
