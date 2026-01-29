import http from "node:http";
import { getDataFromDB } from "./db.js";
import { sendJSONResponse } from "./utils/sendJSONResponse.js";

const PORT = 8000;

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB();

  if (req.url === "/api" && req.method === "GET") {
    sendJSONResponse(res, 200, destinations);
  } else if (req.url.startsWith("/api/continent") && req.method === "GET") {
    const continentFromUrl = req.url.split("/").pop().toLocaleLowerCase();
    const filteredDestinantions = destinations.filter(
      (d) =>
        d.continent.toLocaleLowerCase() ===
        continentFromUrl.toLocaleLowerCase(),
    );
  
  if (filteredDestinantions.length > 0) {
    sendJSONResponse(res, 200, filteredDestinantions);
  }
  } else if (req.url.startsWith("/api/country") && req.method === "GET") {
    const countryFromUrl = req.url.split("/").pop().toLocaleLowerCase();
    const filteredCountrys = destinations.filter(
      (d) =>
        d.country.toLocaleLowerCase() === countryFromUrl.toLocaleLowerCase(),
    );

    if (filteredCountrys.length > 0) {
      sendJSONResponse(res, 200, filteredCountrys);
    } else {
      sendJSONResponse(res, 404, {
        error: "not found",
        message: "Continent not found in Wild Horizons",
      });
    }
  } else {
    sendJSONResponse(res, 404, {
      error: "not found",
      message: "The request route does not exist",
    });
  }
});

server.listen(PORT, () => console.log("Fique de olho na porta e mostre isso"));
