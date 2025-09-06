import express from "express";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

import { convertLength } from "./services/length.service.js";
import { convertWeight } from "./services/weight.service.js";
import { convertTemperature } from "./services/temperature.service.js";
const unitSymbols = {
  millimeter: "mm",
  centimeter: "cm",
  meter: "m",
  kilometer: "km",
  inch: "in",
  foot: "ft",
  yard: "yd",
  mile: "mi",
  milligram: "mg",
  gram: "g",
  kilogram: "kg",
  ounce: "oz",
  pound: "lb",
  celsius: "°C",
  fahrenheit: "°F",
  kelvin: "K",
};

const app = express();
const PORT = process.env.PORT || 3333;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "views");

app.get("/length", (req, res) => {
  res.render("converter", {
    title: "Length",
    units: [
      "millimeter",
      "centimeter",
      "meter",
      "kilometer",
      "inch",
      "foot",
      "yard",
      "mile",
    ],
  });
});

app.post("/length", (req, res) => {
  const { value, fromUnit, toUnit } = req.body;
  res.render("result", {
    title: "Length",
    route: "length",
    fromValue: value,
    fromUnit: unitSymbols[fromUnit],
    toValue: convertLength(value, fromUnit, toUnit),
    toUnit: unitSymbols[toUnit],
  });
});

app.get("/weight", (req, res) => {
  res.render("converter", {
    title: "Weight",
    units: ["milligram", "gram", "kilogram", "ounce", "pound"],
  });
});

app.post("/weight", (req, res) => {
  const { value, fromUnit, toUnit } = req.body;
  res.render("result", {
    title: "Weight",
    route: "weight",
    fromValue: value,
    fromUnit: unitSymbols[fromUnit],
    toValue: convertWeight(value, fromUnit, toUnit),
    toUnit: unitSymbols[toUnit],
  });
});

app.get("/temperature", (req, res) => {
  res.render("converter", {
    title: "Temperature",
    units: ["celsius", "fahrenheit", "kelvin"],
  });
});

app.post("/temperature", (req, res) => {
  const { value, fromUnit, toUnit } = req.body;
  res.render("result", {
    title: "Temperature",
    route: "temperature",
    fromValue: value,
    fromUnit: unitSymbols[fromUnit],
    toValue: convertTemperature(value, fromUnit, toUnit),
    toUnit: unitSymbols[toUnit],
  });
});

app.use((req, res) => {
  res.sendStatus(404);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.sendStatus(500);
});

app.listen(PORT, () => {
  console.log(`App available at http://localhost:${PORT}/length`);
});
