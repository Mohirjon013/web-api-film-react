import React from 'react'

function Search({setTitle, setScore, setMax, setMin}) {
    return (
        <div className="fl">
            <div class="row1">
                <input onChange={(e) => setTitle(e.target.value)} type="text" placeholder="search" id="search"/>
            </div>
    
            <div class="row1">
                <input onChange={(e) => setMin(e.target.value)} type="number" placeholder="min" id="min"/>
                <input onChange={(e) => setMax(e.target.value)} type="number" placeholder="max" id="max"/>
            </div>

            <div class="row1">
                <input onChange={(e) => setScore(e.target.value)} type="number" placeholder="score" id="score"/>
            </div>
            <button class="btn" type="button">button</button>

        </div>
    )
}

export default Search
