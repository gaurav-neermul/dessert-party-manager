let dessertNameInput = document.getElementById("dessertName");
let dessertCaloriesInput = document.getElementById("dessertCalories");
let dessertCategoryInput = document.getElementById("dessertCategory")

let addDessertBtn = document.getElementById("addDessertBtn")
let showAllBtn = document.getElementById("showAllBtn");
let showNamesBtn = document.getElementById("showNamesBtn")
let showLowBtn = document.getElementById("showLowBtn")
let showTotalBtn = document.getElementById("showTotalBtn")
let showPropertiesBtn = document.getElementById("showPropertiesBtn")
let showReferenceBtn = document.getElementById("showReferenceBtn")
let output = document.getElementById("output")

let party = [
    { dessert: "Chocolate Mousse", calories: 30, category: "Chocolate" },
    { dessert: "Apple Pie", calories: 15, category: "Fruit" },
    { dessert: "Croissant", calories: 50, category: "Pastry" },
    { dessert: "Strawberry Ice Cream", calories: 5, category: "Frozen" }
];

function setOutput(html) {
    output.innerHTML = html;
};

function displayDesserts() {
    let html = "";
    party.forEach((item) => {
        const { dessert, calories, category } = item

        html += `
        <div class="output-item">
        <h3>${dessert}</h3>
        <p>Calories: ${calories}</p>
        <p>Category: ${category}</p>
        </div>
        `;

    })
    setOutput(html)
}


function addDessert() {
    let dessert = dessertNameInput.value.trim();
    let calories = Number(dessertCaloriesInput.value);
    let category = dessertCategoryInput.value.trim();

    //validation

    if (!dessert || calories <= 0 || !category) {
        setOutput(`
                <div class="code-note">
                    Please fill in all fields correctly
                </div>
            `);
        return;
    }

    let newDessert = {
        dessert,
        calories,
        category
    };

    party.push(newDessert)

    dessertNameInput.value = ""
    dessertCaloriesInput.value = ""
    dessertCategoryInput.value = ""

    displayDesserts()
}

//only dessert
function getDessertNames() {
    let names = party.map((item) => {
        return item.dessert
    });

    let html = "";

    names.forEach((name) => {
        html += `
      <div class="output-item">
        <p>${name}</p>
      </div>
    `;
    })
    setOutput(html)
}

function getLowCalorieDesserts() {
    let low = party.filter((item) => {
        return item.calories < 20

    });

    let html = "";

    low.forEach((item) => {
        const { dessert, calories, category } = item;

        html += `
      <div class="output-item">
        <h3>${dessert}</h3>
        <p>Calories: ${calories}</p>
        <p>Category: ${category}</p>
      </div>
    `;
    })

    setOutput(html)
}

function getTotalCalories() {
    let total = party.reduce((sum, item) => {
        return sum + item.calories
    }, 0)
    setOutput(`
    <div class="output-item">
      <h2>Total Calories: ${total}</h2>
    </div>
  `);
};

function showDessertProperties() {

    const firstDessert = party[0];

    let html = "";
    //Dot notation
    html += `
    <div class="output-item">
      <p>${firstDessert.dessert}</p>
    </div>
  `;
    //bracket notation
    html += `
    <div class="output-item">
      <p> ${firstDessert["category"]}</p>
    </div>
  `;

    html += `
    <div class="output-item">
      <h3>All Properties</h3>
  `;

    for (let key in firstDessert) {

        html += `
      <p>${key}: ${firstDessert[key]}</p>
    `;
    }


    html += `</div>`;

    //computed property
    const propertyName = "category";

    const computedDessert = {
        dessert: "Donut",
        calories: 25,
        [propertyName]: "Sweet"
    };

    html += `
    <div class="output-item">
      <h3>Computed Property Example</h3>
      <p>Dessert: ${computedDessert.dessert}</p>
      <p>Calories: ${computedDessert.calories}</p>
      <p>Category: ${computedDessert.category}</p>
    </div>
  `;

    setOutput(html);
}
function showValueAndReference() {

  let html = "";
//by value
  let num1 = 10;
  let num2 = num1;

  num2 = 50;

  html += `
    <div class="output-item">
      <h3>Pass By Value</h3>
      <p>num1 = ${num1}</p>
      <p>num2 = ${num2}</p>
    </div>
  `;

//by ref
  let dessertA = {
    dessert: "Cake",
    calories: 40
  };

  let dessertB = dessertA;

  dessertB.calories = 100;

  html += `
    <div class="output-item">
      <h3>Pass By Reference</h3>
      <p>dessertA calories = ${dessertA.calories}</p>
      <p>dessertB calories = ${dessertB.calories}</p>
    </div>
  `;

  setOutput(html);
}

addDessertBtn.addEventListener("click", addDessert);
showAllBtn.addEventListener("click", displayDesserts);
showNamesBtn.addEventListener("click", getDessertNames);
showLowBtn.addEventListener("click", getLowCalorieDesserts);
showTotalBtn.addEventListener("click", getTotalCalories);
showPropertiesBtn.addEventListener("click", showDessertProperties);
showReferenceBtn.addEventListener("click", showValueAndReference);


displayDesserts()
