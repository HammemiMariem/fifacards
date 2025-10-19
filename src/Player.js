// src/Player.js
import React from 'react';
import Card from 'react-bootstrap/Card';
import PropTypes from 'prop-types';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // Inline styling for the Card component
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    boxShadow: '0 4px 8px 0 rgba(0,0,0,0.2)',
    transition: '0.3s',
    backgroundColor: '#f5f5f5' // Light background for card
  };

  const imageStyle = {
    height: '250px',
    objectFit: 'cover' // Ensures the image covers the area nicely
  };

  return (
    <Card style={cardStyle}>
      <Card.Img 
        variant="top" 
        src={imageUrl} 
        alt={`${name} image`} 
        style={imageStyle}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          **Team**: {team}
          <br />
          **Nationality**: {nationality}
          <br />
          **Jersey Number**: #{jerseyNumber}
          <br />
          **Age**: {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Define default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "N/A",
  jerseyNumber: "00",
  age: 99,
  imageUrl: "https://via.placeholder.com/300x250?text=No+Image" // A placeholder image URL
};

// Optional: Add PropTypes for type checking
Player.propTypes = {
    name: PropTypes.string,
    team: PropTypes.string,
    nationality: PropTypes.string,
    jerseyNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]), // Can be string or number
    age: PropTypes.number,
    imageUrl: PropTypes.string,
};


export default Player;