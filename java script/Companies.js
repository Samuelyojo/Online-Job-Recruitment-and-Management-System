var searchBox = document.querySelector(".search-box input");
var cards = document.querySelectorAll(".company-card");

// message to show when nothing matches
var message = document.createElement("p");
message.textContent = "No companies match your search.";
message.style.display = "none";
document.querySelector(".company-grid").after(message);

searchBox.addEventListener("input", function () {
    var word = searchBox.value.trim().toLowerCase();
    var found = 0;

    for (var i = 0; i < cards.length; i++) {
        var text = cards[i].textContent.toLowerCase();

        if (text.includes(word)) {
            cards[i].style.display = "";
            found++;
        } else {
            cards[i].style.display = "none";
        }
    }

    if (found == 0) {
        message.style.display = "";
    } else {
        message.style.display = "none";
    }
});