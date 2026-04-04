import { getWeather } from "./getPlace.js";

//Variables used in my main html file
const content = document.querySelector("#content");
export const placeLabel = document.createElement("input");

export function createForm() {
  //Variables used to create the needed form for the user
  const place = document.createElement("h3");
  const submit = document.createElement("button");

  place.textContent = "Pick a country of your liking!";
  submit.textContent = "Find place!";
  placeLabel.placeholder = "Country";

  placeLabel.type = "text";
  submit.type = "button";

  submit.addEventListener("click", () => {
    if (placeLabel.value === "") {
      info.textContent = "Please enter a place";
      return;
    }

    getWeather();
  });
  content.append(place, placeLabel, submit);
}
