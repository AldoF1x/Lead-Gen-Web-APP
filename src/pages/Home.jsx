import MovieCard from "../components/MovieCard";
import {useState} from "react"
import "../css/Home.css"

// TMDM(movie database username: BumperMonster17 password: shrek1234


function Home(){
    const[searchQuery, setSearchQuery] = useState("")

    const movies =[
        {id: 1, title: "Boss Baby", release_date: "2020",videoUrl: "https://www.youtube.com/embed/tquIfapGVqs?si=xuYUnot9oHHbsrYI"},
        {id: 2, title: "Boss Baby 2", release_date: "1999", videoUrl: "https://www.youtube.com/embed/prWBrMJOg2k?si=1xXy7qoe8c41l9Zs"},
        {
            id: 3,
            title: "Shrek",
            release_date: "2001",
            url: "",
            videoUrl: "https://www.youtube.com/embed/CwXOrWvPBPk"
          },

    ];

    const handleSearch = (e) => {
        e.preventDefault()
        // alert(searchQuery)
        // setSearchQuery("-----")
    }

    return (
        <div className ="home">
            <form onSubmit={handleSearch} className ="search-form">
                <input 
                type="text" 
                placeholder= "search for movies..." 
                className="search-input"
                value = {searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type = "submit" className = "search-button">Search</button>
            </form>
            <div className = "movies-grid">
            {movies.map((movie) => 
                movie.title.toLowerCase().includes(searchQuery.toLowerCase())&&(
                    <MovieCard movie={movie} key={movie.id}/>
        ))}
        </div>
    </div>
)
}

export default Home