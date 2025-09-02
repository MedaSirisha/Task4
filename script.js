function showSection(sectionId) {
  document.querySelectorAll("section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
}

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => removeTask(index);
    taskList.appendChild(li);
  });
}
function addTask() {
  if (taskInput.value.trim() === "") return;
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskInput.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  loadTasks();
}
function removeTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
loadTasks();

const products = [
  { name: "Laptop", cost: 55000, category: "Electronics" },
  { name: "Phone", cost: 20000, category: "Electronics" },
  { name: "Headphones", cost: 3000, category: "Accessories" },
  { name: "Chair", cost: 4000, category: "Home" },
  { name: "Table Lamp", cost: 1500, category: "Home" }
];

let filteredProducts = [...products];

function displayProducts(items) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  items.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `<h3>${product.name}</h3>
                      <p>₹${product.cost}</p>
                      <p><small>${product.category}</small></p>`;
    container.appendChild(card);
  });
}

function sortProducts() {
  const option = document.getElementById("sortSelect").value;
  if (option === "low-high") {
    filteredProducts.sort((a, b) => a.cost - b.cost);
  } else {
    filteredProducts.sort((a, b) => b.cost - a.cost);
  }
  displayProducts(filteredProducts);
}

function filterProducts() {
  const category = document.getElementById("filterSelect").value;
  if (category === "all") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p => p.category === category);
  }
  sortProducts(); 
}

displayProducts(products);

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("successMessage").innerText = "✅ Message sent successfully!";
  this.reset();
});
