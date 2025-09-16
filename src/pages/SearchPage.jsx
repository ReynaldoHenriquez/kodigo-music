import React from 'react';
import { useForm } from 'react-hook-form';
import MusicCard from '../components/MusicCard';
import { musicData } from '../data';

const SearchPage = () => {
  const { register, handleSubmit, watch } = useForm();
  const query = watch("searchQuery", "");
  const filteredSongs = musicData.filter(song =>
    song.title.toLowerCase().includes(query.toLowerCase()) ||
    song.artist.toLowerCase().includes(query.toLowerCase()) ||
    song.genre.toLowerCase().includes(query.toLowerCase())
  );
  const onSubmit = (data) => console.log(data);

  return (
    <div>
      <h2 className="page-title">Busca tu música favorita</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="search-form">
        <input
          type="text"
          placeholder="Busca por título, artista o género..."
          {...register("searchQuery")}
        />
      </form>
      <div className="music-grid">
        {filteredSongs.length > 0 ? (
          filteredSongs.map(song => <MusicCard key={song.id} song={song} />)
        ) : (
          <p className="no-results">No se encontraron resultados.</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;