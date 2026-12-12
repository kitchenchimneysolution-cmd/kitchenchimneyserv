
/* =========================================
   KITCHEN CHIMNEY CARE
   SIX BRAND DYNAMIC WEBSITE SYSTEM
   API CONNECTION: /api/track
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

let activeBrand = null;


/* =========================================
   UPDATE BRAND CONTENT
========================================= */

function displayBrand(brandKey) {

    const selected = brands[brandKey];

    if (!selected) return;

    activeBrand = selected;

    // HIDE COMPLETE HEADER ON BRAND PAGES
    const header = document.querySelector(".site-header");

    if (header) {
        header.style.display = "none";
    }

    const logo = document.getElementById("brandLogo");
    const heading = document.getElementById("heroHeading");

    const description = document.querySelector(
        'meta[name="description"]'
    );

    // Browser title
    document.title = selected.title;

    // Hero heading
    if (heading) {

        const brandText = document.createTextNode(
            selected.name + " Appliance "
        );

        const highlightedText = document.createElement("span");
        highlightedText.textContent = "Service & Repair";

        const locationText = document.createTextNode(
            " in Ghaziabad & Noida"
        );

        heading.replaceChildren(
            brandText,
            highlightedText,
            locationText
        );
    }

    // Brand logo
    if (logo) {

        logo.onerror = function () {
            this.style.display = "none";
        };

        logo.src = selected.logo;
        logo.alt = selected.name + " logo";
        logo.style.display = "block";
    }

    // Meta description
    if (description) {

        description.content =
            "Service provider offering " +
            selected.name +
            " kitchen appliance inspection, cleaning, repair and appointment assistance in Ghaziabad and Noida. Not affiliated with or endorsed by the manufacturer.";
    }

}


/* =========================================
   IDENTIFY BRAND THROUGH API
========================================= */

async function initializeBrand() {

    const params = new URLSearchParams(
        window.location.search
    );

    const urlBrand = (
        params.get("brand") || ""
    ).toLowerCase().trim();

    const keyword = (
        params.get("keyword") || ""
    ).trim();

    /*
       PRIORITY 1:
       EXISTING FOOTER BRAND LINKS
    */

    if (brands[urlBrand]) {

        displayBrand(urlBrand);
        return;
    }

    /*
       PRIORITY 2:
       KEYWORD PARAMETER
    */

    if (!keyword) {
        return;
    }

    try {

        const apiURL =
            "/api/track?keyword=" +
            encodeURIComponent(keyword);

        const response = await fetch(apiURL, {
            method: "GET",
            cache: "no-store"
        });

        if (!response.ok) {

            throw new Error(
                "API request failed: " + response.status
            );

        }

        const data = await response.json();

        if (
            data.success === true &&
            brands[data.brand]
        ) {

            displayBrand(data.brand);

            console.log(
                "Brand identified:",
                data.brand
            );

        } else {

            console.log(
                "No matching brand found. General homepage displayed."
            );

        }

    } catch (error) {

        console.error(
            "Brand API connection error:",
            error
        );

    }

}


/* =========================================
   WHATSAPP BOOKING FORM
========================================= */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document
            .getElementById("customerName")
            .value.trim();

        const phone = document
            .getElementById("customerPhone")
            .value.trim();

        const appliance = document
            .getElementById("appliance")
            .value;

        const service = document
            .getElementById("serviceType")
            .value;

        const area = document
            .getElementById("customerArea")
            .value.trim();

        const message = document
            .getElementById("customerMessage")
            .value.trim();

        const selectedBrandName = activeBrand
            ? activeBrand.name
            : "Not specified";

        const whatsappMessage =
            "Kitchen Chimney Care - Booking Request\n\n" +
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

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}


/* =========================================
   COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================
   START DYNAMIC WEBSITE
========================================= */

initializeBrand();
