document.getElementById("uploadForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const fileInput = document.getElementById("fileInput");
  const formData = new FormData();
  formData.append("image", fileInput.files[0]);

  document.getElementById("output").innerText = "Processing your outfit... 👗";

  const response = await fetch("/recommend", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  document.getElementById("output").innerText = "Top Recommendations:";
  const container = document.getElementById("recommendations");
  container.innerHTML = "";

  data.recommendations.forEach(img => {
    const imageElement = document.createElement("img");
    imageElement.src = img;
    container.appendChild(imageElement);
  });
});
