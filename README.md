# Unit Converter 🌐

A web application built with **Node.js**, **Express**, and **EJS**, inspired by the [roadmap.sh challenge](https://roadmap.sh/projects/unit-converter).

## 📖 Description

This project is a **unit conversion web app** that allows users to easily convert between different units of **Length**, **Weight**, and **Temperature**.

Features:

- Convert **Length** units: millimeter, centimeter, meter, kilometer, inch, foot, yard, mile.
- Convert **Weight** units: milligram, gram, kilogram, ounce, pound.
- Convert **Temperature** units: Celsius, Fahrenheit, Kelvin.
- Simple UI with forms to input values and select units.
- Form submission handled by the backend and results rendered directly with EJS.
- Clean project structure (services + views + public assets).

## 🛠 Tech Stack

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Express.js](https://expressjs.com/) – Web framework
- [EJS](https://ejs.co/) – Templating engine
- [dotenv](https://www.npmjs.com/package/dotenv) – Environment variables

## 🚀 Installation & Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/levanvux/unit-converter-web-app.git
   cd unit-converter-web-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm start
   ```

4. Open your browser and visit:  
   👉 [http://localhost:3333/length](http://localhost:3333/length)

   Available routes:

   - `/length`
   - `/weight`
   - `/temperature`

## 📂 Project Structure

```
.
├── public/              # Static files (CSS, images)
│   ├── css/style.css
│   └── img/favicon.ico
├── services/            # Conversion logic
│   ├── length.service.js
│   ├── weight.service.js
│   └── temperature.service.js
├── views/               # EJS templates
│   ├── converter.ejs
│   └── result.ejs
├── index.js             # Main entry point (Express app)
├── package.json
└── README.md
```

## 🎮 How It Works

1. Go to one of the conversion routes (e.g., `/length`).
2. Enter a value and select the **from** and **to** units.
3. Submit the form — the server calculates the conversion using the corresponding service.
4. The result is rendered on a new page with the converted value and unit symbols.

## 🧑‍💻 Author

- [levanvux](https://github.com/levanvux)

## 🙏 Acknowledgments

- [roadmap.sh](https://roadmap.sh) for the project idea
- Node.js & Express community
