import { useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies } from '../../api/movies'
import MovieCard from '../../components/moviecard/index'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import { getMoviesBySearch } from '../../utils/getmoviesBySearch'

const Home = () => {
  const dispatch = useDispatch()
  const { movies, searchValue } = useSelector(state => state.movies)
  const filteredMovieTitle = getMoviesBySearch(movies, searchValue)
  console.log(movies)
  console.log(filteredMovieTitle)

  useEffect(() => {
    dispatch(getMovies())
  }, [])

  return (
    <>
      <Navbar />

      <Box sx={{ flexGrow: 1, marginTop: 2 }}>
        <Grid container spacing={3} justifyContent='center'>
          {filteredMovieTitle &&
            filteredMovieTitle?.length > 0 &&
            filteredMovieTitle.map(movie => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </Grid>
      </Box>
    </>
  )
}
export default Home
