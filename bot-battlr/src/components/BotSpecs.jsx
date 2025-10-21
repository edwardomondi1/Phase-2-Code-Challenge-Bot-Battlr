import React from 'react';

const BotSpecs = ({ bot, onBack, onEnlist }) => {
  if (!bot) return null;

  return (
    <div className="bot-specs">
      <button onClick={onBack}>Back to Collection</button>
      <div className="bot-detail-card">
        <img src={bot.avatar_url} alt={bot.name} />
        <h2>{bot.name}</h2>
        <p><strong>Class:</strong> {bot.bot_class}</p>
        <p><strong>Health:</strong> {bot.health}</p>
        <p><strong>Damage:</strong> {bot.damage}</p>
        <p><strong>Armor:</strong> {bot.armor}</p>
        <p><strong>Catchphrase:</strong> {bot.catchphrase}</p>
        <button onClick={() => onEnlist(bot)}>Enlist</button>
      </div>
    </div>
  );
};

export default BotSpecs;
