import { series } from "./data.js";
import { Serie } from "./Serie.js";

const seriesTableBody = document.getElementById("series-body");
const averageSeasons = document.getElementById("average-seasons");
const seriesDetail = document.getElementById("series-detail");

function renderSeries(): void {
  if (seriesTableBody) {
    series.forEach((serie) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${serie.id}</td>
        <td><a href="#">${serie.name}</a></td>
        <td>${serie.channel}</td>
        <td>${serie.seasons}</td>
      `;

      row.addEventListener("click", () => showSerieDetail(serie));
      seriesTableBody.appendChild(row);
    });
  }
}

function showSerieDetail(serie: Serie): void {
  if (seriesDetail) {
    seriesDetail.innerHTML = `
      <div class="card">
        <img class="card-img-top" src="${serie.image}" alt="${serie.name}">
        <div class="card-body">
          <h5 class="card-title">${serie.name}</h5>
          <p class="card-text">${serie.description}</p>
          <a href="${serie.webpage}" target="_blank">${serie.webpage}</a>
        </div>
      </div>
    `;
  }
}

function getAverageSeasons(): number {
  let total = 0;

  series.forEach((serie) => {
    total += serie.seasons;
  });

  return total / series.length;
}

renderSeries();

if (averageSeasons) {
  averageSeasons.innerHTML = `Seasons average: ${getAverageSeasons()}`;
}

showSerieDetail(series[0]);