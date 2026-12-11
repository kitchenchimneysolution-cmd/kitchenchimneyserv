
const brands = {
  hafele: {
    name: "Häfele",
    title: "Häfele Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/hafele.png"
  },
  siemens: {
    name: "Siemens",
    title: "Siemens Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/siemens.png"
  },
  kaff: {
    name: "KAFF",
    title: "KAFF Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/kaff.png"
  },
  cata: {
    name: "Cata",
    title: "Cata Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/cata.png"
  },
  faber: {
    name: "Faber",
    title: "Faber Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/faber.png"
  },
  elica: {
    name: "Elica",
    title: "Elica Appliance Service & Repair in Ghaziabad & Noida",
    logo: "images/elica.png"
  }
};

const params = new URLSearchParams(window.location.search);
const brandKey = params.get("brand")?.toLowerCase();
const brand = brands[brandKey];

if (brand) {
  document.title = brand.title;

  const heading = document.getElementById("heroHeading");
  const brandName = document.getElementById("brandName");
  const logo = document.getElementById("brandLogo");

  if (heading) heading.textContent = brand.title;
  if (brandName) brandName.textContent = brand.name;

  if (logo) {
    logo.src = brand.logo;
    logo.alt = brand.name + " logo";
    logo.hidden = false;
  }
}
