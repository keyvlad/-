const favoriteButtons = document.querySelectorAll(".recipe-card__favorite");

favoriteButtons.forEach((button) => {
    button.addEventListener("click", () =>{
        const icon = button.querySelector(".recipe-card__favorite-icon")
        if (icon.src.includes("heart-empty.svg")){
            icon.src = "photo/heart-filled.svg";
        } else {
            icon.src = "photo/heart-empty.svg";
        }

    });
});

