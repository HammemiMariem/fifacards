// src/PlayersList.js
import React from 'react';
import Player from './Player'; // Import the Player component
import players from './players'; // Import the player data

const PlayersList = () => {
  // Inline style for the container to display cards horizontally
  const listContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px', // Space between cards
    padding: '20px',
    backgroundColor: '#e6e6e6' // Light grey background for the list
  };

  return (
    <div style={listContainerStyle}>
      {/* Map through the players array and render a Player component for each object.
        The spread operator ({...player}) passes all properties (name, team, etc.) 
        from the player object as props to the Player component.
      */}
      {players.map((player, index) => (
        <Player 
          key={index} // A unique key is required when mapping
          {...player} // Spread operator to pass all attributes as props
        />
      ))}
    </div>
  );
};

export default PlayersList;