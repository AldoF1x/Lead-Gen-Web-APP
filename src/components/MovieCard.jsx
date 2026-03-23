// import "../css/MovieCard.css"
// function MovieCard({ movie }) {

//     function onFavoriteClick() {
//         alert("Save to Favoirtes");
//     }

//     return (
//         <div className="movie-card">
//             <div className="movie-poster">
//                 <img src={movie.url} alt={movie.title} />
                
//                 <div className="movie-overlay">
//                     <button 
//                         className="favorite-btn" 
//                         onClick={onFavoriteClick}
//                     > 
//                         ♥
//                     </button>
//                 </div>


//             </div>
            
//             <div className="movie-info">
//                 <h3>{movie.title}</h3>
//                 <p>{movie.release_date}</p>
//                 <button> Play Now

//                 </button>
//             </div>
//         </div>
//     );
// }


// export default MovieCard;

import "../css/MovieCard.css";
import { useState } from "react";

function MovieCard({ movie }) {
    const [showVideo, setShowVideo] = useState(false);

    function onFavoriteClick() {
        alert("Save to Favorites");
    }

    function handlePlay() {
        setShowVideo(true);
    }

    function closeVideo() {
        setShowVideo(false);
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title} />

                <div className="movie-overlay">
                    <button 
                        className="favorite-btn" 
                        onClick={onFavoriteClick}
                    > 
                        ♥
                    </button>
                </div>
            </div>

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>

                <button onClick={handlePlay}>
                    Play Now
                </button>
            </div>

            {showVideo && (
                <div className="video-modal" onClick={closeVideo}>
                    <div 
                    className="video-content"
                    onClick={(e) => e.stopPropagation()}
                    >
                        <button className="close-btn" onClick={closeVideo}>
                            X
                            </button>
                            <iframe
                            width="500"
                            height="300"
                            src={movie.videoUrl + "?autoplay=1"}
                            title="YouTube video"
                            allowFullScreen
                            />
                            </div>
                            </div>
                        )}
        </div>
    );
}

export default MovieCard;