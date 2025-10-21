import React from 'react';

const YourBotArmy = ({ army, onRelease, onDischarge }) => {
  return (
    <div className="your-bot-army">
      <h2>Your Bot Army</h2>
      <div className="bot-grid">
        {army.map(bot => (
          <div key={bot.id} className="bot-card" onClick={() => onRelease(bot)}>
            <img src={bot.avatar_url} alt={bot.name} />
            <h3>{bot.name}</h3>
            <p>Class: {bot.bot_class}</p>
            <p>Health: {bot.health}</p>
            <p>Damage: {bot.damage}</p>
            <p>Armor: {bot.armor}</p>
            <p>{bot.catchphrase}</p>
            <button className="discharge-btn" onClick={(e) => { e.stopPropagation(); onDischarge(bot.id); }}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YourBotArmy;
