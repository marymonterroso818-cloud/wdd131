const reviewCountDisplay = document.querySelector("#review-count");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

reviewCount++;

localStorage.setItem("reviewCount", reviewCount);

reviewCountDisplay.textContent = reviewCount;