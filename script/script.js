const container = document.querySelector(".container");
const draw = document.querySelector(".draw");
const erase = document.querySelector(".erase");
const clear = document.querySelector(".clear");
const input = document.querySelector("#size");

let currentMode = "";

function createGrid(size) {
    container.innerHTML = "";
    let totalGrid = size * size;

    let gridSize = 100/size;

    for (let i = 1; i <= totalGrid; i++) {
        let grid = document.createElement("div");
        grid.classList.add("pixel");

        grid.style.width = gridSize + "%";
        grid.style.height = gridSize + "%";

        grid.addEventListener("mouseover", () => {
            if (currentMode === "draw"){
                grid.classList.add("active");
            } else if (currentMode === "erase") {
                grid.classList.remove("active");
            }
        })

        container.appendChild(grid);
    }

}

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (input.value <= 100) {
            createGrid(input.value);
        } else {
            createGrid(100);
        }
    }
})
draw.addEventListener("click", () => {
    currentMode = "draw";
})

erase.addEventListener("click", () => {
    currentMode = "erase";
})

clear.addEventListener("click", () => {
    let pixel = input.value || 16;
    createGrid(pixel);
})

createGrid(16);