
import React, { useState } from 'react';
import DeleteButton from '../Button/CardDeleteButton/DeleteButton';
import "./Card.css";

export default function Card() {
    const movies = [
        {
            id: 1,
            title: "The Godfather",
            year: 1972,
            genre: ["Crime", "Drama"],
            rating: 9.2,
            duration: "2h 55min",
            description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
            image: "/media/images/godfather.jpg",
            video: "/media/videos/godfather.mp4"
        },
        {
            id: 2,
            title: "The Dark Knight",
            year: 2008,
            genre: ["Action", "Crime", "Drama"],
            rating: 9.0,
            duration: "2h 32min",
            description: "Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos.",
            image: "/media/images/thedarkknight.jpg",
            video: "/media/videos/TheDarkKnight.mp4"
        },
        {
            id: 3,
            title: "The Shawshank Redemption",
            year: 1994,
            genre: ["Drama"],
            rating: 9.3,
            duration: "2h 22min",
            description: "A banker sentenced to life in prison forms a lasting friendship and never gives up hope.",
            image: "/media/images/theshawshankredemption.jpeg",
            video: "/media/videos/theshawshankredemption.mp4"
        }
    ];

    const [movie, setMovie] = useState(movies);

    return (
        <div className="movie-container">

            <h2>Movie Collection</h2>

            <div className="movie-list">

                {movie.map((item) => (
                    <div className="movie-card" key={item.id}>

                        {/* Movie Poster */}
                        <div className="movie-image">
                            <img
                                src={item.image}
                                alt={item.title}
                            />
                            <span className="movie-rating">
                                ⭐ {item.rating}
                            </span>
                        </div>

                        {/* Movie Information */}
                        <div className="movie-content">

                            <h3>{item.title}</h3>

                            <div className="movie-details">
                                <span>{item.year}</span>
                                <span>{item.genre.join(" / ")}</span>
                                <span>{item.duration}</span>
                            </div>

                            <p className="movie-description">
                                {item.description}
                            </p>

                            {/* Video */}
                            <video
                                width="100%"
                                controls
                                preload="metadata"
                            >
                                <source
                                    src={item.video}
                                    type="video/mp4"
                                />
                                Your browser does not support video.
                            </video>

                            <div className="movie-card-footer">
                                <DeleteButton />
                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}
