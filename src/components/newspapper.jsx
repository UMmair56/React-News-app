import React, { useEffect, useState } from 'react'
import Card from './card'

const News = () => {
    const [search , setSearch] = useState("pakistan") 
    const [newsData ,setNewsData] = useState(null)

    const API_KEY = "9fa074fbcab9464b9ccb1a35c3114ec2";
    const getData = async()=>{
        const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`);
        const jsonData = await response.json();
        setNewsData(jsonData.articles)
    }

    const handlinput = (e)=>{
        setSearch(e.target.value)   
    }

    useEffect(()=>{
        getData();
    },[])

    const userinput = (e)=>{
        setSearch(e.target.value)

    }

  return (
    <div className='main'>
        <nav className="navbar">
            <h2>Today News</h2>
            <ul className='list'>
                <li>All News</li>
                <li>Top Headline</li>
            </ul>
            <div className="serchbtn">
                <input type="text" placeholder='Search' id='input' value ={search} onChange={handlinput}/>
                <button id='btn' onClick={getData}>Search</button>
            </div>
        </nav>

        <p id='ptag'>Stay Update with Today News</p>
        
        <div className="feather">
            <button onClick={userinput} value="sports">Sports</button>
            <button onClick={userinput} value="Politics">Politics</button>
            <button onClick={userinput} value="Health">Health</button>
            <button onClick={userinput} value="Entertainment">Entertainment</button>
            <button onClick={userinput} value="Tecnology">Tecnology</button>
        </div>

        <div className='cards'>
            {newsData?<Card data = {newsData}/> : null }
            
        </div>

    </div>
  )
}
export default News