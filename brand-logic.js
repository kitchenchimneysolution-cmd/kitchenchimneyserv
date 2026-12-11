
/* =========================================
   KITCHEN CHIMNEY SOLUTION
   SIX BRAND DYNAMIC WEBSITE SYSTEM
========================================= */

const brands = {
    hafele: {
        name: "Häfele",
        title: "Häfele Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/hafele.jpg"
    },

    siemens: {
        name: "Siemens",
        title: "Siemens Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/siemens.jpg"
    },

    kaff: {
        name: "KAFF",
        title: "KAFF Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/kaff.jpg"
    },

    cata: {
        name: "Cata",
        title: "Cata Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/cata.jpg"
    },

    faber: {
        name: "Faber",
        title: "Faber Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/faber.jpg"
    },

    elica: {
        name: "Elica",
        title: "Elica Appliance Service & Repair in Ghaziabad & Noida",
        logo: "images/elica.jpg"
    }
};


/* =========================================
   READ BRAND FROM URL
========================================= */

const params = new URLSearchParams(window.location.search);

const selectedBrand = (
    params.get("brand") || ""
).toLowerCase();

const brand = brands[selectedBrand] || null;


/* =========================================
   DYNAMIC BRAND DISPLAY
========================================= */

const logo = document.getElementById("brandLogo");
const heading = document.getElementById("heroHeading");

const description = document.querySelector(
    'meta[name="description"]'
);

if (brand) {

    document.title = brand.title;

    if (heading) {
        heading.textContent = brand.title;
    }

    if (logo) {

        logo.style.display = "block";

        logo.onerror = function () {
            this.style.display = "none";
        };

        logo.src = brand.logo;
        logo.alt = brand.name + " logo";
    }

    if (description) {
        description.content =
            "Independent " + brand.name +
            " appliance service and repair appointment assistance in Ghaziabad and Noida.";
    }

} else {

    /* DEFAULT HOME PAGE */

    if (logo) {
        logo.style.display = "none";
    }

}


/* =========================================
   WHATSAPP BOOKING FORM
========================================= */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName")
            .value.trim();

        const phone = document.getElementById("customerPhone")
            .value.trim();

        const appliance = document.getElementById("appliance")
            .value;

        const service = document.getElementById("serviceType")
            .value;

        const area = document.getElementById("customerArea")
            .value.trim();

        const message = document.getElementById("customerMessage")
            .value.trim();

        const selectedBrandName = brand
            ? brand.name
            : "Not specified";

        const whatsappMessage =
            "Kitchen Chimney Solution - Booking Request\n\n" +
            "Brand: " + selectedBrandName + "\n" +
            "Name: " + name + "\n" +
            "Mobile: " + phone + "\n" +
            "Appliance: " + appliance + "\n" +
            "Service: " + service + "\n" +
            "Location: " + area + "\n" +
            "Message: " + message;

        const whatsappURL =
            "https://wa.me/918796284796?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}


/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
