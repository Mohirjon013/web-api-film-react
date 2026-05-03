import React, { useContext } from 'react'
import { Context } from '../context/MovieContext'

function Movies() {
    const {movies} = useContext(Context)
    
    
    return (
        <div className='append'>
            {movies.map((item, index) => (
                <div key={index} class="movie">
                    <img src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`} alt="Fast &amp; Furious Presents: Hobbs &amp; Shaw"/>
                
                    <div class="movie-info">
                        <h3>{item.title}</h3>
                        <span class="orange">{Math.round(item.vote_average)}</span>
                    </div>
                    <span class="date">{item.release_date}</span> 
                </div> 
                
            ))}
        </div>
    )
}

export default Movies
