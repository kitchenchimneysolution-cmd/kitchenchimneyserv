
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
const selectedBrand = (params.get("brand") || "").toLowerCase();

const brand = brands[selectedBrand];

const logo = document.getElementById("brandLogo");
const heading = document.getElementById("heroHeading");
const description = document.querySelector('meta[name="description"]');

if (brand) {
    document.title = brand.title;

    if (heading) {
        heading.textContent = brand.title;
    }

    if (logo) {
        logo.onerror = function () {
            this.onerror = null;
            this.src = "images/logo.png";
        };

        logo.src = brand.logo;
        logo.alt = brand.name + " logo";
    }

    if (description) {
        description.content =
            "Independent " + brand.name +
            " appliance service and repair appointment assistance in Ghaziabad and Noida.";
    }
}
