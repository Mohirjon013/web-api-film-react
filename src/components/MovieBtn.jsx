import React from 'react'

function MovieBtn({checkedApi}) {
    return (
        <div className='row2'>
            <button onClick={(e) => checkedApi(e.target.value)} value="top_rated" class="btns">Top kinolar</button>
            <button onClick={(e) => checkedApi(e.target.value)} value="popular" class="btns">popular</button>
            <button onClick={(e) => checkedApi(e.target.value)} value="upcoming" class="btns">upcoming</button>
        </div>
    )
}

export default MovieBtn
