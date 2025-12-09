let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slides");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 2000); // Change the time interval (2 seconds in this example)
}
function getCoordinates() {
    const address = document.getElementById("addressInput").value;
    const url = "https://api.mapbox.com/geocoding/v5/mapbox.places/" + address + ".json?access_token=YOUR_ACCESS_TOKEN&limit=1";

    // Fetch data from the API and handle the response
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const coordinates = data.features[0].geometry.coordinates;
            const latitude = coordinates[1];
            const longitude = coordinates[0];
            console.log("Latitude: " + latitude + ", Longitude: " + longitude);
        })
        .catch(error => console.error("Error fetching data:", error));
}
window.onload = function() {
    setTimeout(showPopup, 5000);
}

function showPopup() {
    let isLoggedIn = false; // Replace this with actual check for login status
    if (!isLoggedIn) {
        document.getElementById('loginPopup').style.display = 'block';
    }
}

function closePopup() {
    document.getElementById('loginPopup').style.display = 'none';
}
// Open the form after 10 seconds
// setTimeout(() => {
//     openForm();
// }, 10000); // 10000 milliseconds (10 seconds)

// // Rest of your existing functions
// function openForm() {
//     document.getElementById("myForm").style.display = "block";
//     document.getElementById("overlay").style.display = "block";
// }

// function closeForm() {
//     document.getElementById("myForm").style.display = "none";
//     document.getElementById("overlay").style.display = "none";
// }

