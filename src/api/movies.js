import axios from 'axios'
import { setMovies } from '../slice/movieslice'

export const getMovies = () => async dispatch => {
  const url = ' https://rockstarsiraj.github.io/react-movies-api/reactmoviejson'
  try {
    const { data } = await axios.get(url)
    dispatch(setMovies(data.movies))
    return data
  } catch (err) {
    return err
  }
}
