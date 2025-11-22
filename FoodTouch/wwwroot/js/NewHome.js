document.addEventListener("DOMContentLoaded", function () {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById("cardsContainer");
            container.innerHTML = ''; // Limpiar contenedor

            data.meals.forEach(meal => {
                const card = `
                    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div class="meal-card">
                            <div class="meal-image-wrapper">
                                <img src="${meal.strMealThumb}" class="meal-image" alt="${meal.strMeal}">
                            </div>
                            <div class="meal-info">
                                <h5 class="meal-title">${meal.strMeal}</h5>
                            </div>
                        </div>
                    </div>
                `;
                container.innerHTML += card;
            });
        })
        .catch(err => {
            console.error("ERROR API:", err);
            document.getElementById("cardsContainer").innerHTML =
                '<p class="text-center text-muted">Error al cargar los platillos</p>';
        });
});

//document.addEventListener("DOMContentLoaded", function () {

//    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
//        .then(response => response.json())
//        .then(data => {

//            const container = document.getElementById("cardsContainer");

//            data.meals.forEach(meal => {

//                const card = `
//                    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
//                        <div class="card shadow-sm border-0">
//                            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
//                            <div class="card-body">
//                                <h5 class="card-title">${meal.strMeal}</h5>
//                            </div>
//                        </div>
//                    </div>
//                `;

//                container.innerHTML += card;
//            });
//        })
//        .catch(err => console.error("ERROR API:", err));

//});