const recipes = {
    pizza: {
        title: "Margherita Pizza",
        ingredients: ["Pizza base", "Cheese", "Basil", "Tomato sauce"],
        instructions: "Spread sauce, add cheese and basil, bake for 15 mins."
    },
    pasta: {
        title: "Creamy Pasta",
        ingredients: ["Pasta", "Cream", "Garlic", "Cheese"],
        instructions: "Boil pasta, cook cream with garlic, mix and serve."
    },
    burger: {
        title: "Veggie Burger",
        ingredients: ["Buns", "Veg Patty", "Lettuce", "Sauce"],
        instructions: "Cook patty, assemble with buns and veggies."
    },
    soup: {
        title: "Tomato Soup",
        ingredients: ["Tomatoes", "Onion", "Garlic", "Basil"],
        instructions: "Cook ingredients, blend until smooth, and serve."
    },
    bread: {
        title: "Garlic Bread",
        ingredients: ["Baguette", "Garlic", "Butter", "Parsley"],
        instructions: "Mix garlic and butter, spread on bread, and toast."
    },
    smoothie: {
        title: "Fruit Smoothie",
        ingredients: ["Banana", "Berries", "Yogurt", "Honey"],
        instructions: "Blend all ingredients until smooth."
    },
    sushi: {
        title: "California Roll",
        ingredients: ["Sushi rice", "Nori", "Crab", "Avocado"],
        instructions: "Roll ingredients in nori and slice."
    },
    tacos: {
        title: "Chicken Tacos",
        ingredients: ["Tortillas", "Chicken", "Lettuce", "Tomato"],
        instructions: "Cook chicken, assemble in tortillas with toppings."
    },
    salad: {
        title: "Caesar Salad",
        ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar dressing"],
        instructions: "Toss all ingredients with dressing and serve."
    },
    cake: {
        title: "Chocolate Cake",
        ingredients: ["Flour", "Cocoa powder", "Sugar", "Eggs"],
        instructions: "Mix ingredients, bake at 350°F for 30 mins."
    }
};

function showRecipe(name) {
    document.getElementById("recipe-title").innerText = recipes[name].title;
    document.getElementById("recipe-ingredients").innerHTML =
        recipes[name].ingredients.map(item => `<li>${item}</li>`).join('');
    document.getElementById("recipe-instructions").innerText = recipes[name].instructions;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
