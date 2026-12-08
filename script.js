window.onload = function() {

    alert("Welcome to Foodies Kitchen! ❤️ Enjoy our homemade dinners.");

};

function confirmOrder() {

    let answer = confirm(
        "Would you like to continue to our Google Form to pre-order your dinner?"
    );

    if (answer) {

        window.open(
            "https://forms.gle/JFat9wra2RMvKWgg6",
            "_blank"
        );

    }

}

window.onscroll = function() {

    let button = document.getElementById("backToTop");

    if (window.scrollY > 300) {

        button.style.display = "block";

    } else {

        button.style.display = "none";

    }

};


function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark-mode")) {

        button.innerHTML = "☀️ Light Mode";

    } else {

        button.innerHTML = "🌙 Dark Mode";

    }

}


function openContactPopup() {

    document.getElementById("contactPopup")
        .classList.add("show");

}


function closeContactPopup() {

    document.getElementById("contactPopup")
        .classList.remove("show");

}

function closePopupOutside(event) {

    if (event.target.id === "contactPopup") {

        closeContactPopup();

    }

}

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeContactPopup();

    }

});