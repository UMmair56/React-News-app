
import React from "react";


const Card = ({data }) => {
  
  const readMore = (url)=>{
    window.open(url)
  }

  return(
    <>
      {data.map( (curentItem)=> {
        if(!curentItem.urlToImage){
          null
        }
        else{
           return (
        <div className="card">
          <img src={curentItem.urlToImage} id="u-img" onClick={()=>{readMore(curentItem.url)}}/>
          <div className="img-news">
            <a id="tittle" onClick={()=>{readMore(curentItem.url)}}>{curentItem.title}</a>
            <p>{curentItem.description}</p>
            <button onClick={()=>{readMore(curentItem.url)}}>Read more </button>
          </div>
        </div>
      );
    }
    })}
  </>
  )
};
export default Card;