import http from "node:http";
import { getDataFromDB } from "./db.js";
import { sendJSONResponse } from "./utils/sendJSONResponse.js";
import {filteredResponse} from "./utils/filteredResponse.js"
import {getDataByQueryParams} from "./utils/getDataByQueryParams.js"
import { url } from "node:inspector";

const PORT = 8000;

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB();

  const urlObj = new URL(req.url, `http://${req.headers.host}`)

  const queryObj = Object.fromEntries(urlObj.searchParams)


  if (urlObj.pathname === "/api" && req.method === "GET") {

    const filteredDestinantions = getDataByQueryParams(destinations, queryObj)

    sendJSONResponse(res, 200, filteredDestinantions);

  } else if (req.url.startsWith("/api/continent") && req.method === "GET") {

    const continentFromUrl = req.url.split("/").pop().toLocaleLowerCase();
    const filteredDestinantions = filteredResponse(destinations,'continent',continentFromUrl);

  if (filteredDestinantions.length > 0) {
    sendJSONResponse(res, 200, filteredDestinantions);
  }

  } else if (req.url.startsWith("/api/country") && req.method === "GET") {
    const countryFromUrl = req.url.split("/").pop().toLocaleLowerCase();
    const filteredCountrys = filteredResponse(destinations, 'country', countryFromUrl);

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
