import React, { useContext } from 'react';
import { MovieContext } from '../../shared/MovieContext';
import Form from '../Form/Form';
import './Card.css';

export default function Card() {
    const { movies, deleteMovie } = useContext(MovieContext);

    return (
        <div className="movie-container">
            <h2>Movie Collection</h2>

            <div className="movie-layout">
                <div className="movie-list">
                    {movies.map(item => (
                        <div className="movie-card" key={item.id}>
                            <div className="movie-image">
                                <img src={item.image} alt={item.title} />
                                <button className="movie-delete" onClick={() => deleteMovie(item.id)} title="Delete movie">
                                    X
                                </button>
                            </div>

                            <div className="movie-content">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <video width="100%" controls preload="metadata">
                                    <source src={item.video} type="video/mp4" />
                                    Your browser does not support video.
                                </video>
                            </div>
                        </div>
                    ))}
                </div>
                <Form />
            </div>
        </div>
    );
}