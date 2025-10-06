const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const addUserBtn = document.getElementById("addUser");
const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");

let employees = [];
let idCounter = 1;

addUserBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    message.textContent =
      "Error : Please Make sure All the fields are filled before adding in an employee !";
    message.className = "error";
    return;
  }

  const newEmployee = {
    id: idCounter++,
    name,
    profession,
    age,
  };

  employees.push(newEmployee);
  message.textContent = "Success : Employee Added!";
  message.className = "success";

  renderEmployees();

  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";
});

function renderEmployees() {
  if (employees.length === 0) {
    employeeList.innerHTML = "<p>You have 0 Employees.</p>";
    return;
  }

  employeeList.innerHTML = "";

  employees.forEach((emp, index) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("employee-wrapper");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("employee-info");
    infoDiv.innerHTML = `
      <span>${index + 1}.</span>
      <span>Name : ${emp.name}</span>
      <span>Profession: ${emp.profession}</span>
      <span>Age: ${emp.age}</span>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete User";
    deleteBtn.onclick = () => deleteEmployee(emp.id);

    wrapper.appendChild(infoDiv);
    wrapper.appendChild(deleteBtn);
    employeeList.appendChild(wrapper);
  });
}

function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  renderEmployees();
}
