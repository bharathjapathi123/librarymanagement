let searchInputEl = document.getElementById("searchInput");
let spinnerEl = document.getElementById("spinner");
let searchInputValue = null;
let searchResultsEl = document.getElementById("searchResults");
searchResultsEl.classList.add("row");
searchResultsEl.style.margin = "4px";
searchResultsEl.style.marginBottom = "7px"
let noResultsFoundEl = document.getElementById("noResultsFound");

function appendResult(object) {
    let {
        author,
        imageLink
    } = object;
    let appendResultContainerEl = document.createElement("div");
    appendResultContainerEl.classList.add("col-6");

    let imgEl = document.createElement("img");
    imgEl.src = imageLink;
    imgEl.style.height = "35vh";
    imgEl.style.width = "35vw"
    appendResultContainerEl.appendChild(imgEl);

    let paraEl = document.createElement("p");
    paraEl.textContent = author;
    paraEl.classList.add("m-2");
    paraEl.classList.add("text-center");
    paraEl.style.fontSize = "15px"
    appendResultContainerEl.appendChild(paraEl);

    searchResultsEl.appendChild(appendResultContainerEl);

}



function makeRequest(event) {
    if (event.key === "Enter") {

        spinnerEl.classList.remove("d-none");
        searchInputValue = searchInputEl.value;

        let url = "https://apis.ccbp.in/book-store?title=" + searchInputValue;

        let options = {
            method: "GET"
        }
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                spinnerEl.classList.add("d-none");
                if (jsonData === "") {
                    noResultsFoundEl.textContent = "No results found";
                } else {
                    let popularBooksEl = document.getElementById("popularBooks");
                    popularBooksEl.textContent = "Popular Books";
                    for (let object of jsonData.search_results) {
                        appendResult(object)
                    }
                }
            })
    }
}






searchInputEl.addEventListener("keydown", function(event) {
    makeRequest(event);
});