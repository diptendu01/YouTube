 import React from 'react'
 
 const VideoList = (props) => {
    console.log(props.lio);
    
    let {thumbnailUrl, title} = props.lio
   return (
     <div>
        <div className="video-item" onClick={() =>{ props.fun(props.lio)}}>
              <img src={thumbnailUrl} alt={""} />
              <h1>{title}</h1>
        </div>
     </div>
   )
 }
 
 export default VideoList