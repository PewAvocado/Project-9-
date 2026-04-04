import { placeLabel } from "./form.js";

const info = document.querySelector("#info");

export async function getWeather() {
  info.innerHTML = "";
  const card = document.createElement("div");
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${placeLabel.value}?key=GXM5C26LFLTEBXM3QEZZKU7WS`,
  );
  const weatherData = await response.json();
  console.log(weatherData);
  const listFullWeather = ["humidity", "cloudcover"];

  listFullWeather.forEach((data) => {
    const smallBox = document.createElement("div");
    const details = weatherData.currentConditions[data];
    smallBox.textContent = `${data} : ${details}`;

    if (data === "humidity" && details < 60) {
      smallBox.classList.add("humidity-low");
    } else if (data === "humidity" && details >= 61) {
      smallBox.classList.add("humidity-high");
    }

    card.append(smallBox);
  });
  info.append(card);
}
