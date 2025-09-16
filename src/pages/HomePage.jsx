import React from 'react';
import MusicCard from '../components/MusicCard';
import { musicData } from '../data';

const HomePage = () => {
  return (
    <div>
      <h2 className="page-title">Musica Popular</h2>
      <div className="music-grid">
        {musicData.map(song => (
          <MusicCard key={song.id} song={song} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;