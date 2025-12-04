// Ambil elemen menggunakan getElementById
const twTitleEl = document.getElementById("twTitle");
const twMessageEl = document.getElementById("twMessage");
const twNameInputEl = document.getElementById("twNameInput");
const twSayHiBtn = document.getElementById("twSayHiBtn");
const twToggleThemeBtn = document.getElementById("twToggleThemeBtn");
const twTodoListEl = document.getElementById("twTodoList");
const twAddItemBtn = document.getElementById("twAddItemBtn");

// Ambil elemen pertama dengan querySelector
const firstTwTodo = document.querySelector(".tw-todo-item");
firstTwTodo.textContent = firstTwTodo.textContent.trim() + " (pertama)";

// Event: Say Hi (Tailwind)
twSayHiBtn.addEventListener("click", () => {
  const name = twNameInputEl.value.trim();

  if (name === "") {
    twMessageEl.textContent = "Nama tidak boleh kosong.";
    twMessageEl.classList.remove("text-slate-500");
    twMessageEl.classList.add("text-red-600");
    return;
  }

  twMessageEl.textContent = `Halo, ${name}! Selamat belajar.`;
  twMessageEl.classList.remove("text-red-600");
  twMessageEl.classList.add("text-emerald-600", "font-medium");
});

// Event: Toggle Title Color (Tailwind classes)
twToggleThemeBtn.addEventListener("click", () => {
  twTitleEl.classList.toggle("text-slate-800");
  twTitleEl.classList.toggle("text-[#667eea]");
  twTitleEl.classList.toggle("underline");
});

// Event: Add Item (Tailwind-styled <li>)
twAddItemBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = "Item baru " + (twTodoListEl.children.length + 1);
  newItem.className =
    "tw-todo-item px-2 py-1 bg-slate-100 rounded border border-slate-200";

  twTodoListEl.appendChild(newItem);

  // Contoh querySelectorAll untuk hitung item
  const allTwTodos = document.querySelectorAll(".tw-todo-item");
  console.log("Total Tailwind todo:", allTwTodos.length);
});
