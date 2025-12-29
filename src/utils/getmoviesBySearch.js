export const getMoviesBySearch = (movies, value) => {
  const FilteredMovies =
    value?.length > 0
      ? movies?.length > 0 &&
        movies.filter(
          movie =>
            movie.Title.toLowerCase().includes(value.toLowerCase()) ||
            movie.Director.toLowerCase().includes(value.toLowerCase()) ||
            movie.Writer.toLowerCase().includes(value.toLowerCase())
        )
      : movies

  return FilteredMovies
}
