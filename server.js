const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true })); // To parse POST form data

// Watches data
const watches = {
  rolex: [
    {
      model: "Submariner",
      price: "$8,000",
      image: "/images/rolex_submariner.jpg",
    },
    {
      model: "Daytona",
      price: "$12,000",
      image: "/images/rolex_daytona.jpg",
    },
    {
      model: "Datejust",
      price: "$7,000",
      image: "/images/rolex_datejust.jpg",
    },
  ],
  omega: [
    {
      model: "Speedmaster",
      price: "$5,000",
      image: "/images/omega_speedmaster.jpg",
    },
    {
      model: "Seamaster",
      price: "$4,000",
      image: "/images/omega_seamaster.jpg",
    },
    {
      model: "Constellation",
      price: "$3,800",
      image: "/images/omega_constellation.jpg",
    },
  ],
  tagheuer: [
    {
      model: "Carrera",
      price: "$3,200",
      image: "/images/tagheuer_carrera.jpg",
    },
    {
      model: "Monaco",
      price: "$4,500",
      image: "/images/tagheuer_monaco.jpg",
    },
    {
      model: "Aquaracer",
      price: "$2,700",
      image: "/images/tagheuer_aquaracer.jpg",
    },
  ],
  casio: [
    {
      model: "G-Shock",
      price: "$150",
      image: "/images/casio_gshock.jpg",
    },
    {
      model: "Edifice",
      price: "$250",
      image: "/images/casio_edifice.jpg",
    },
    {
      model: "Pro Trek",
      price: "$300",
      image: "/images/casio_protrek.jpg",
    },
  ],
  seiko: [
    {
      model: "Presage",
      price: "$400",
      image: "/images/seiko_presage.jpg",
    },
    {
      model: "Prospex",
      price: "$600",
      image: "/images/seiko_prospex.jpg",
    },
    {
      model: "Astron",
      price: "$1,800",
      image: "/images/seiko_astron.jpg",
    },
  ],
  breitling: [
    {
      model: "Navitimer",
      price: "$6,000",
      image: "/images/breitling_navitimer.jpg",
    },
    {
      model: "Superocean",
      price: "$4,200",
      image: "/images/breitling_superocean.jpg",
    },
    {
      model: "Avenger",
      price: "$5,500",
      image: "/images/breitling_avenger.jpg",
    },
  ],
  panerai: [
    {
      model: "Luminor",
      price: "$7,500",
      image: "/images/panerai_luminor.jpg",
    },
    {
      model: "Radiomir",
      price: "$8,200",
      image: "/images/panerai_radiomir.jpg",
    },
  ],
  hublot: [
    {
      model: "Big Bang",
      price: "$13,000",
      image: "/images/hublot_bigbang.jpg",
    },
    {
      model: "Classic Fusion",
      price: "$9,000",
      image: "/images/hublot_classicfusion.jpg",
    },
  ],
  audemars: [
    {
      model: "Royal Oak",
      price: "$20,000",
      image: "/images/audemars_royaloak.jpg",
    },
    {
      model: "Royal Oak Offshore",
      price: "$25,000",
      image: "/images/audemars_royaloak_offshore.jpg",
    },
  ],
  cartier: [
    {
      model: "Tank",
      price: "$5,500",
      image: "/images/cartier_tank.jpg",
    },
    {
      model: "Santos",
      price: "$6,000",
      image: "/images/cartier_santos.jpg",
    },
  ],
  tudor: [
    {
      model: "Black Bay",
      price: "$3,800",
      image: "/images/tudor_blackbay.jpg",
    },
    {
      model: "Pelagos",
      price: "$4,200",
      image: "/images/tudor_pelagos.jpg",
    },
  ],
  longines: [
    {
      model: "HydroConquest",
      price: "$1,200",
      image: "/images/longines_hydroconquest.jpg",
    },
    {
      model: "Master Collection",
      price: "$2,100",
      image: "/images/longines_mastercollection.jpg",
    },
  ],
};

// Serve login page at root
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/login.html');
});

// Handle login submission
app.post('/login', (req, res) => {
  const email = req.body.email;
  if (validateEmail(email)) {
    res.redirect('/home');
  } else {
    res.send(`
      <h2>Invalid email. Please <a href="/">try again</a>.</h2>
    `);
  }
});

// Homepage route
app.get('/home', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Company watches page
app.get('/company/:name', (req, res) => {
  const companyName = req.params.name.toLowerCase();

  if (!watches[companyName]) {
    return res.status(404).send('<h1>Company not found</h1><a href="/home">Go back home</a>');
  }

  const companyWatches = watches[companyName];

  let watchCards = '';
  companyWatches.forEach((watch, idx) => {
    watchCards += `
      <div class="watch-card">
        <img src="${watch.image}" alt="${watch.model}" />
        <h3>${watch.model}</h3>
        <p>Price: ${watch.price}</p>
        <button onclick="alert('Order placed for ${watch.model}!')">Order</button>
      </div>
    `;
  });

  const pageHtml = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${companyName.charAt(0).toUpperCase() + companyName.slice(1)} Watches - Watch Store</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <nav class="navbar">
      <ul>
        <li><a href="/home">Home</a></li>
        <li><a href="/contact">Contact Us</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
    <div class="container">
      <h1>${companyName.charAt(0).toUpperCase() + companyName.slice(1)} Watches</h1>
      <div id="watches-list">${watchCards}</div>
      <button onclick="goBack()" class="back-button">Back</button>
    </div>
    <script>
      function goBack() {
        window.history.back();
      }
    </script>
  </body>
  </html>
  `;

  res.send(pageHtml);
});

// Contact page
app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/public/contact.html');
});

// About page
app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/public/about.html');
});

// Email validation function
function validateEmail(email) {
  const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return re.test(email);
}

app.listen(port, () => {
  console.log(`Watch Store app running at http://localhost:${port}`);
});
