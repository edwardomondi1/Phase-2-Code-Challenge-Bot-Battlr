import React from 'react';

const BotCollection = ({ bots, onEnlist, onShowSpecs, filters, sortBy }) => {
  const filteredBots = bots.filter(bot => {
    if (filters.length === 0) return true;
    return filters.includes(bot.bot_class);
  });

  const sortedBots = [...filteredBots].sort((a, b) => {
    if (!sortBy) return 0;
    return b[sortBy] - a[sortBy];
  });

  return (
    <div className="bot-collection">
      <h2>Available Bots</h2>
      <div className="bot-grid">
        {sortedBots.map(bot => (
          <div key={bot.id} className="bot-card" onClick={() => onShowSpecs ? onShowSpecs(bot) : onEnlist(bot)}>
            <img src={bot.avatar_url} alt={bot.name} />
            <h3>{bot.name}</h3>
            <p>Class: {bot.bot_class}</p>
            <p>Health: {bot.health}</p>
            <p>Damage: {bot.damage}</p>
            <p>Armor: {bot.armor}</p>
            <p>{bot.catchphrase}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BotCollection;
