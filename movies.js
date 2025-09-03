document.getElementById('searchButton').addEventListener('click', fetchMovie);

function fetchMovie() {
    const movieName = document.getElementById('movieName').value.trim();
    const movieDetails = document.getElementById('movieDetails');
    const errorMessage = document.getElementById('errorMessage');

    movieDetails.innerHTML = '';
    errorMessage.textContent = '';

    if (!movieName) {
        errorMessage.textContent = 'Please enter a movie name.';
        return;
    }

    const apiUrl = `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=fd7cca71`;

    console.log(`Fetching URL: ${apiUrl}`);

    fetch(apiUrl)
        .then(response => {
            console.log(`HTTP Status: ${response.status}`);
            return response.json();
        })
        .then(data => {
            console.log('API Response:', data);
            if (data.Response === 'True') {
                movieDetails.innerHTML = `
                    <h2>${data.Title} (${data.Year})</h2>
                    <img src="${data.Poster}" alt="${data.Title}" style="width: 300px;">
                    <p><strong>Plot:</strong> ${data.Plot}</p>
                    <p><strong>Director:</strong> ${data.Director}</p>
                    <p><strong>Cast:</strong> ${data.Actors}</p>
                `;
            } else {
                errorMessage.textContent = `Movie not found: ${data.Error}`;
            }
        })
        .catch(error => {
            errorMessage.textContent = 'An error occurred while fetching movie details.';
            console.error('Fetch Error:', error);
        });
}
