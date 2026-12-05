const trainingTopics = [
  {
    title: "Hazard Communication",
    category: "hazard",
    duration: "30 mins",
    image: "images/hazard-communication.svg",
    alt: "red-bordered diamond hazard pictogram",
    description:
      "Employees working around hazardous chemicals need to understand Safety Data Sheets (SDS), container labeling, and pictograms under the Globally Harmonized System (GHS). Knowing how to identify chemical risks helps workers select proper protective equipment and prevent accidental exposure."
  },
  {
    title: "Forklift Safety",
    category: "equipment",
    duration: "45 mins",
    image: "images/forklift-safety.svg",
    alt: "yellow diamond warning sign with black forklift icon",
    description:
      "Powered industrial truck operators and pedestrian coworkers must understand load capacity limits, pre-operation inspections, blind spots, and safe travel speeds. Proper training—required for employees assigned to operate powered industrial trucks—helps prevent tip-overs, collisions, and struck-by incidents."
  },
  {
    title: "Emergency Preparedness",
    category: "emergency",
    duration: "30 mins",
    image: "images/emergency-preparedness.svg",
    alt: "green-bordered diamond with a green suitcase inside with a white cross on the suitcase",
    description:
      "Every team member should know evacuation routes, alarm signals, shelter-in-place procedures, and assembly points tailored to their facility's specific risks. Clear emergency action plans ensure rapid, coordinated responses during fires, severe weather, or medical emergencies."
  },
  {
    title: "Lockout/Tagout (LOTO)",
    category: "equipment",
    duration: "4 hours",
    image: "images/forklift-safety.svg",
    alt: "yellow diamond warning sign with black forklift icon",
    description:
      "Covers hazardous energy control procedures required before servicing or maintaining machinery to prevent unexpected startup or release of stored energy."
  },
  {
    title: "Personal Protective Equipment (PPE)",
    category: "hazard",
    duration: "20 mins",
    image: "images/hazard-communication.svg",
    alt: "red-bordered diamond hazard pictogram",
    description:
      "Guides workers on selecting, inspecting, and properly wearing eye, face, hand, foot, and respiratory protection based on workplace hazard assessments."
  },
  {
    title: "Fire Extinguisher & Evacuation",
    category: "emergency",
    duration: "2 hours",
    image: "images/emergency-preparedness.svg",
    alt: "green-bordered diamond with a green suitcase inside with a white cross on the suitcase",
    description:
      "Reviews fire prevention basics, the PASS extinguisher method, and safe evacuation protocols when responding to incipient-stage workplace fires."
  }
];
const container = document.querySelector("#training-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayTopics(topicsList) {
  container.innerHTML = "";

  topicsList.forEach((topic) => {
    const card = document.createElement("article");
    card.classList.add("topic-card");
    card.innerHTML = `
      <img src="${topic.image}" alt="${topic.alt}" width="80" height="80" loading="lazy">
      <h3>${topic.title}</h3>
      <p><strong>Estimated Time:</strong> ${topic.duration}</p>
      <p>${topic.description}</p>
    `;
    container.appendChild(card);
  });
}
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const selectedCategory = button.dataset.category;
    if (selectedCategory === "all") {
      displayTopics(trainingTopics);
    } else {
      const filtered = trainingTopics.filter(
        (topic) => topic.category === selectedCategory
      );
      displayTopics(filtered);
    }
  });
});

displayTopics(trainingTopics);