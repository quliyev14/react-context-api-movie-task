import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { Slide, toast } from 'react-toastify';


const MOVIE_API = 'http://localhost:3000/movies';

const toastOptions = {
    position: 'top-center',
    autoClose: 4000,
    closeOnClick: true,
    theme: 'dark',
    transition: Slide,
};

export const MovieContext = createContext();

export function MovieProvider({ children }) {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get(MOVIE_API)
            .then(res => setMovies(res.data))
            .catch(err => console.log('Get Error:', err));
    }, []);

    const addMovie = async (newMovie) => {
        const res = await axios.post(MOVIE_API, newMovie);
        setMovies(prev => [...prev, res.data]);
        toast.success(`"${res.data.title}" created successfully`, toastOptions);

    };

    const deleteMovie = async (id) => {
        try {
            await axios.delete(`${MOVIE_API}/${id}`);
            setMovies(prev => prev.filter(m => m.id !== id));
            toast.success('Movie deleted successfully', toastOptions);
        } catch (err) {
            console.log('Delete Error:', err);
        }
    };

    return (
        <MovieContext.Provider value={{ movies, addMovie, deleteMovie }}>
            {children}
        </MovieContext.Provider>
    );
}