import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { Context } from "./context/MovieContext"
import Movies from "./components/Movies"
import Pagination from "./components/Pagination"
import Search from "./components/Search"
import MovieBtn from "./components/MovieBtn"

let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e' ;


function App() {
  const [action, setAction] = useState('top_rated')
  const [title, setTitle] = useState('')
  const [score, setScore] = useState('')
  const [max, setMax] = useState('')
  const [min, setMin] = useState('')


  const [page, setPage] = useState(1)

  const {setMovies} = useContext(Context)

  useEffect(() => {
    const apiUrl = `https://api.themoviedb.org/3/movie/${action}?api_key=${API_KEY}&page=${page}`
    
    async function  getApi() {
      const data = await axios.get(apiUrl)
      let res = data.data.results

      if(title){
        res = res.filter(item => item.title.toLocaleLowerCase().includes(title.toLocaleLowerCase()))
      }
      if(score){
        res = res.filter(item => Math.round(item.vote_average) === Number(score))
      }
      if(min){
        res = res.filter(item => Number(item.release_date.slice(0,4)) >= Number(min))
      }
      if(max){
        res = res.filter(item => Number(item.release_date.slice(0,4)) <= Number(max))
      }

      setMovies(res)
    }

    getApi()
  },[title, action, page, score,max,min])


  function checkedApi(checked){
    window.localStorage.setItem('action', checked)
    setAction(checked)
    setPage(1)
  }

  return (
    <>
      <div>
        <div class="header-inner">
          <div class="container rel">
            <MovieBtn checkedApi={checkedApi}/>
            <Search setTitle={setTitle} setScore={setScore} score={score} setMax={setMax} setMin={setMin} />
          </div>
        </div>

        <div class="container">
          <Movies/>
          <Pagination page={page} setPage={setPage}/>
        </div>
      </div>
    </>
  )
}

export default App
