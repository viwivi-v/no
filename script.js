// Get the modal
var modal = document.getElementById("myModal");

// Get the image element inside the modal
var modalImg = document.getElementById("modalImage");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// Get all portfolio items
var portfolioItems = document.getElementsByClassName("portfolio-item");

// Loop through all portfolio items and add the click event
for (var i = 0; i < portfolioItems.length; i++) {
    portfolioItems[i].addEventListener('click', function() {
        // Show the modal
        modal.style.display = "block";
        // Set the source of the modal image to the full image path
        var imagePath = this.getAttribute('data-img-src');
        modalImg.src = imagePath;
        // Get the link from data-link attribute
        var link = this.getAttribute('data-link');
        modalImg.setAttribute('data-link', link);
    });
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// When the user clicks on the image in the modal, open the link
modalImg.onclick = function() {
    var link = this.getAttribute('data-link');
    if (link) {
        window.open(link, '_blank');
    }
}
