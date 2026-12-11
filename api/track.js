
const BRAND_KEYWORDS = {
  hafele: [
    "hafele chimney service",
    "hafele chimney repair",
    "hafele chimney cleaning",
    "hafele chimney installation",
    "hafele gas stove repair",
    "hafele hob repair",
    "hafele hob service",
    "hafele customer care",
    "hafele customer care number",
    "hafele service centre",
    "hafele service center near me",
    "hafele chimney service near me",
    "hafele chimney repair near me",
    "hafele chimney not working",
    "hafele chimney not working properly",
    "hafele chimney problem",
    "hafele chimney technician",
    "hafele appliance repair",
    "hafele gas hob service",
    "hafele kitchen appliance service"
  ],

  siemens: [
    "siemens chimney service",
    "siemens chimney repair",
    "siemens chimney cleaning",
    "siemens chimney installation",
    "siemens gas stove repair",
    "siemens hob repair",
    "siemens hob service",
    "siemens customer care",
    "siemens customer care number",
    "siemens service centre",
    "siemens service center near me",
    "siemens chimney service near me",
    "siemens chimney repair near me",
    "siemens chimney not working",
    "siemens chimney not working properly",
    "siemens chimney problem",
    "siemens chimney technician",
    "siemens appliance repair",
    "siemens gas hob service",
    "siemens kitchen appliance service"
  ],

  kaff: [
    "kaff chimney service",
    "kaff chimney repair",
    "kaff chimney cleaning",
    "kaff chimney installation",
    "kaff gas stove repair",
    "kaff hob repair",
    "kaff hob service",
    "kaff customer care",
    "kaff customer care number",
    "kaff service centre",
    "kaff service center near me",
    "kaff chimney service near me",
    "kaff chimney repair near me",
    "kaff chimney not working",
    "kaff chimney not working properly",
    "kaff chimney problem",
    "kaff chimney technician",
    "kaff appliance repair",
    "kaff gas hob service",
    "kaff kitchen appliance service"
  ],

  cata: [
    "cata chimney service",
    "cata chimney repair",
    "cata chimney cleaning",
    "cata chimney installation",
    "cata gas stove repair",
    "cata hob repair",
    "cata hob service",
    "cata customer care",
    "cata customer care number",
    "cata service centre",
    "cata service center near me",
    "cata chimney service near me",
    "cata chimney repair near me",
    "cata chimney not working",
    "cata chimney not working properly",
    "cata chimney problem",
    "cata chimney technician",
    "cata appliance repair",
    "cata gas hob service",
    "cata kitchen appliance service"
  ],

  faber: [
    "faber chimney service",
    "faber chimney repair",
    "faber chimney cleaning",
    "faber chimney installation",
    "faber gas stove repair",
    "faber hob repair",
    "faber hob service",
    "faber customer care",
    "faber customer care number",
    "faber service centre",
    "faber service center near me",
    "faber chimney service near me",
    "faber chimney repair near me",
    "faber chimney not working",
    "faber chimney not working properly",
    "faber chimney problem",
    "faber chimney technician",
    "faber appliance repair",
    "faber gas hob service",
    "faber kitchen appliance service"
  ],

  elica: [
    "elica chimney service",
    "elica chimney repair",
    "elica chimney cleaning",
    "elica chimney installation",
    "elica gas stove repair",
    "elica hob repair",
    "elica hob service",
    "elica customer care",
    "elica customer care number",
    "elica service centre",
    "elica service center near me",
    "elica chimney service near me",
    "elica chimney repair near me",
    "elica chimney not working",
    "elica chimney not working properly",
    "elica chimney problem",
    "elica chimney technician",
    "elica appliance repair",
    "elica gas hob service",
    "elica kitchen appliance service"
  ]
};

function identifyBrand(keyword = "") {
  const search = keyword.toLowerCase().trim();

  for (const [brand, keywords] of Object.entries(BRAND_KEYWORDS)) {
    if (keywords.includes(search)) {
      return brand;
    }
  }

  for (const brand of Object.keys(BRAND_KEYWORDS)) {
    if (search.includes(brand)) {
      return brand;
    }
  }

  return "general";
}

module.exports = (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const keyword = String(req.query.keyword || "");
  const brand = identifyBrand(keyword);

  res.status(200).json({
    success: true,
    brand,
    keyword,
    totalBrands: Object.keys(BRAND_KEYWORDS).length,
    totalKeywords: Object.values(BRAND_KEYWORDS)
      .reduce((total, list) => total + list.length, 0)
  });
};
