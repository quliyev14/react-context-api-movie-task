
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { MovieContext } from "../../shared/MovieContext";
import { movieSchema } from "../../schemas/movieSchema";
import "./Form.css";

export default function Form() {
  const { addMovie } = useContext(MovieContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(movieSchema),
    mode: "onChange",
  });

  const onSubmit = async (values) => {
    try {
      await addMovie(values);
      reset();
    } catch (err) {
      console.log("Post Error:", err);
      reset();
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Create movie</h2>

      <label>
        Title
        <input
          type="text"
          {...register("title")}
          placeholder="The Godfather"
        />
        <span className="error">{errors.title?.message}</span>
      </label>

      <label>
        Description
        <input
          type="text"
          {...register("description")}
          placeholder="Short description of the movie"
        />
        <span className="error">{errors.description?.message}</span>
      </label>

      <label>
        Image
        <input
          type="text"
          {...register("image")}
          placeholder="/media/images/godfather.jpg"
        />
        <span className="error">{errors.image?.message}</span>
      </label>

      <label>
        Video
        <input
          type="text"
          {...register("video")}
          placeholder="/media/videos/godfather.mp4"
        />
        <span className="error">{errors.video?.message}</span>
      </label>

      <button type="submit" className="submit">
        Create movie
      </button>
    </form>
  );
}
