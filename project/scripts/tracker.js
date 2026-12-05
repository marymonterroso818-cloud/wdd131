const form = document.querySelector("#training-form");
const recordsContainer = document.querySelector("#records-container");

let trainingRecords = JSON.parse(localStorage.getItem("trainingRecords")) || [];

function saveAndRender() {
  localStorage.setItem("trainingRecords", JSON.stringify(trainingRecords));
  displayRecords();
}

function displayRecords() {
  recordsContainer.innerHTML = "";

  if (trainingRecords.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No training records logged yet.";
    recordsContainer.appendChild(emptyMsg);
    return;
  }

  trainingRecords.forEach((record) => {
    const card = document.createElement("article");
    card.classList.add("topic-card");

    const title = document.createElement("h3");
    title.textContent = record.topic;

    const employeeP = document.createElement("p");
    const employeeLabel = document.createElement("strong");
    employeeLabel.textContent = "Employee ";
    employeeP.append(employeeLabel, record.employeeName);

    const dateP = document.createElement("p");
    const dateLabel = document.createElement("strong");
    dateLabel.textContent = "Completed: ";
    dateP.append(dateLabel, record.completionDate);

    card.append(title, employeeP, dateP);

    if (record.notes) {
      const notesP = document.createElement("p");
      const notesLabel = document.createElement("strong");
      notesLabel.textContent = "Notes: ";
      notesP.append(notesLabel, record.notes);
      card.appendChild(notesP);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.dataset.id = record.id;
    deleteBtn.textContent = "Delete Record";

    card.appendChild(deleteBtn);
    recordsContainer.appendChild(card);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const employeeName = document.querySelector("#employee-name").value.trim();
  const topic = document.querySelector("#training-topic").value;
  const completionDate = document.querySelector("#completion-date").value;
  const notes = document.querySelector("#additional-notes").value.trim(); 
  
  if (!employeeName) {
    document.querySelector("#employee-name").focus();
    return;
  }

  const isDuplicate = trainingRecords.some((record) => record.employeeName.toLowerCase() === employeeName.toLowerCase() &&
    record.topic === topic);
  
  if (isDuplicate) {
    alert(`${employeeName} already has a record for ${topic}.`);
    document.querySelector("#employee-name").focus();
    return;
  }


  const newRecord = {
    id: Date.now(),
    employeeName,
    topic,
    completionDate,
    notes
  };

  trainingRecords.push(newRecord);
  saveAndRender();
  form.reset();

});

recordsContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    const recordId = Number(event.target.dataset.id);
    trainingRecords = trainingRecords.filter((record) => record.id !== recordId);
    saveAndRender();
  }
});

displayRecords();