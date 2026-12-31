import React, { useContext, useState } from 'react';
import { MovieContext } from '../../shared/MovieContext';
import { movieSchema } from '../../schemas/movieSchema';
import './Form.css';

const emptyMovie = { title: '', description: '', image: '', video: '' };

export default function Form() {
  const { addMovie } = useContext(MovieContext);
  const [form, setForm] = useState(emptyMovie);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    const result = movieSchema.safeParse(form);
    if (!result.success) {
      const newErrors = {};
      result.error.issues.forEach(issue => {
        newErrors[issue.path[0]] = issue.message;
      });
      setErrors(newErrors);
      return; 
    }
    setErrors({});

    try {
      await addMovie(result.data);
      setForm(emptyMovie);
    } catch (err) {
      console.log('Post Error:', err);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Create movie</h2>

      <label>
        Title
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="The Godfather" />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>

      <label>
        Description
        <input type="text" name="description" value={form.description} onChange={handleChange} placeholder="Short description of the movie" />
        {errors.description && <span className="error">{errors.description}</span>}
      </label>

      <label>
        Image
        <input type="text" name="image" value={form.image} onChange={handleChange} placeholder="/media/images/godfather.jpg" />
        {errors.image && <span className="error">{errors.image}</span>}
      </label>

      <label>
        Video
        <input type="text" name="video" value={form.video} onChange={handleChange} placeholder="/media/videos/godfather.mp4" />
        {errors.video && <span className="error">{errors.video}</span>}
      </label>

      <button type="submit" className="submit">Create movie</button>
    </form>
  );
}