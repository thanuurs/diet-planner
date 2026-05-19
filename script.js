// 🥗 Calorie database (approximate values per item or 100g)
const calorieDB = {
  oats: 389,
  banana: 105,
  apple: 95,
  rice: 130,
  chicken: 239,
  cucumber: 16,
  tomato: 22,
  watermelon: 30,
  egg: 78,
  chapati: 70,      // per piece
  idli: 58,         // per piece
  dosa: 120,        // per piece
  dal: 150,         // per bowl
  curd: 98,         // per 100g
  paneer: 265,      // per 100g
  poha: 250,        // per plate
  upma: 220,        // per plate
  biryani: 300,     // per serving
  salad: 80,        // per bowl
  milk: 150,        // per glass
  bread: 75,        // per slice
  sandwich: 250,    // average
  tea: 40,          // per cup
  coffee: 60,       // per cup
  Tea :  25,
};

const form = document.getElementById("meal-form");
const mealList = document.getElementById("meal-list");
const totalCalories = document.getElementById("total-calories");

let caloriesSum = 0;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const meal = document.getElementById("meal").value;
  const items = document.getElementById("items").value
    .split(",")
    .map(i => i.trim().toLowerCase());

  let mealCalories = 0;
  let unknownItems = [];

  // 🔍 Calculate calories
  items.forEach(item => {
    if (calorieDB[item]) {
      mealCalories += calorieDB[item];
    } else {
      unknownItems.push(item);
    }
  });

  // 🧾 Create list item
  const li = document.createElement("li");
  li.innerHTML = `<strong>${meal}:</strong> ${items.join(", ")} - ${mealCalories} cal 
                  <button class="delete">❌</button>`;

  // Show unknown items gracefully
  if (unknownItems.length > 0) {
    li.innerHTML += `<br><em>Not found: ${unknownItems.join(", ")}</em>`;
  }

  mealList.appendChild(li);

  caloriesSum += mealCalories;
  totalCalories.textContent = `Total Calories: ${caloriesSum}`;

  // 🗑️ Delete meal
  li.querySelector(".delete").addEventListener("click", () => {
    mealList.removeChild(li);
    caloriesSum -= mealCalories;
    totalCalories.textContent = `Total Calories: ${caloriesSum}`;
  });

  form.reset();
});
