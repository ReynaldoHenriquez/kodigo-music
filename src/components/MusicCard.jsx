import React from 'react';
import '../styles/App.css';

const MusicCard = ({ song }) => {
  return (
    <div className="music-card">
      <h4>{song.title}</h4>
      <p>Artista: {song.artist}</p>
      <p>Género: {song.genre}</p>
    </div>
  );
};

export default MusicCard;