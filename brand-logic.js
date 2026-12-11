const brands = {
  hafele: {
    name: "Häfele",
    title: "Häfele Appliance Service & Repair",
    logo: "images/hafele.png"
  },

  siemens: {
    name: "Siemens",
    title: "Siemens Appliance Service & Repair",
    logo: "images/siemens.png"
  },

  kaff: {
    name: "KAFF",
    title: "KAFF Appliance Service & Repair",
    logo: "images/kaff.png"
  },

  cata: {
    name: "Cata",
    title: "Cata Appliance Service & Repair",
    logo: "images/cata.png"
  },

  faber: {
    name: "Faber",
    title: "Faber Appliance Service & Repair",
    logo: "images/faber.png"
  },

  elica: {
    name: "Elica",
    title: "Elica Appliance Service & Repair",
    logo: "images/elica.png"
  }
};

// URL se brand select
const params = new URLSearchParams(window.location.search);
const selectedBrand = params.get("brand")?.toLowerCase();

const brand = brands[selectedBrand];

// Default home page
const pageName = brand
  ? brand.title
  : "Kitchen Appliance Service & Repair";

document.title = pageName + " in Ghaziabad & Noida";

// Brand name change
document.getElementById("brandName").textContent =
  brand ? brand.name : "Kitchen Appliance Service";

// H1 change
document.getElementById("mainTitle").textContent =
  brand
    ? brand.title + " in Ghaziabad & Noida"
    : "Kitchen Appliance Service & Repair in Ghaziabad & Noida";

// Logo change
const logo = document.getElementById("brandLogo");

if (brand) {
  logo.src = brand.logo;
  logo.alt = brand.name + " logo";
  logo.style.display = "block";
} else {
  logo.style.display = "none";
}
