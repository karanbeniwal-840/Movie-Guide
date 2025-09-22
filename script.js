 const searchForm = document.querySelector('form');
 const movieContainer = document.querySelector('.movie-container');
 const inputBox = document.querySelector('.inputBox');


//  Function to fetch details using OMDB API

const getMovieInfo = async (movie) => {

    try {
        
   
    const myAPIKey = "fc9da3";
    const url = `https://www.omdbapi.com/?apikey=${myAPIKey}&t=${movie}`;

    const response = await fetch(url);

    if(!response.ok){
        throw new error("Unable to fetch movie data.");
    }



    const data = await response.json();
    showMovieData(data)
    // console.log(data);

} catch (error) {
    showErrorMessage("No Movie Found!")
        
}
    
}

// Function to show movie data on screen

const showMovieData = (data) => {

    movieContainer.innerHTML = "";
    movieContainer.classList.remove('noBackground');

// /Use Destructing assignment to extract properties from data object
    const{ Title, imdbRating, Genre, Released, Runtime, Actors, Plot, Poster} = data;

    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-info');

    movieElement.innerHTML = `<h2>${Title}</h2>
                             <p><strong>Rating: &#11088</strong>${imdbRating}</p>`

    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(",").forEach(element => {
        const p = document.createElement('p');
        p.innerText = element;
        movieGenreElement.appendChild(p);
    });

    movieElement.appendChild(movieGenreElement);


    movieElement.innerHTML += `<p><strong>Released Date: </strong>${Released}</p>
                                <p><strong>Duration: </strong>${Runtime}</p>
                                <p><strong>Cast: </strong>${Actors}</p>
                                <p><strong>Plot: </strong>${Plot}</p> `


    // Creating a div for movie poster
    
    const moviePosterElement = document.createElement('div');
    moviePosterElement.classList.add('movie-poster');
    moviePosterElement.innerHTML = `<img src="${Poster}">`;

    movieContainer.appendChild(moviePosterElement)

    movieContainer.appendChild(movieElement)                            
}


// Function to display error message

const showErrorMessage = (message) => {
    movieContainer.innerHTML = `<h2>${message}</h2>`;
        movieContainer.classList.add('noBackground');

}


// Function to handle form submission
const handleFormSubmission = (e) => {
    e.preventDefault();
    // console.log(inputBox.value);
    const movieName = inputBox.value.trim();
    if(movieName !== '' ){
        getMovieInfo(movieName)
    } else {
        showErrorMessage("Enter movie name to get movie information")
    }

}
//  Adding eventListener to search form
 searchForm.addEventListener('submit',handleFormSubmission);