import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaCheckCircle, FaShieldAlt } from "react-icons/fa";

const productList = [
  {
    id: 1,
    name: "ALEXPURE Specialist Edition Membrane",
    brand: "ALEXPURE Genuine Parts",
    category: "Alex Pure Brand",
    image: "/images/alexpure-membrane.jpg",
    capacity: "Up to 80 GPD • 0.0001 Micron",
    features: ["TFC Polyamide RO Membrane", "High TDS Rejection & Recovery", "50–125 PSI Operating Pressure"],
  },
  {
    id: 2,
    name: "RealOne Metallic Silver RO",
    brand: "Alex Pure Assembled / RealOne",
    category: "RO Purifiers",
    image: "/images/hero.jpg",
    capacity: "Detachable Transparent Tank",
    features: ["BPF Free Tank", "Insect Proof & Service Friendly", "RO + UV + UF + TDS Control"],
  },
  {
    id: 3,
    name: "SKY Anchor Grey RO",
    brand: "SKY Series",
    category: "RO Purifiers",
    image: "/images/sky-grey.jpg",
    capacity: "9 Litre Storage",
    features: ["Table Top & Wall Mount", "Front Assembly Design", "Float, Clamp & Tap Included"],
  },
  {
    id: 4,
    name: "SKY Midnight Black RO",
    brand: "SKY Series",
    category: "RO Purifiers",
    image: "/images/sky-black.jpg",
    capacity: "9 Litre Storage",
    features: ["Matte Midnight Black Finish", "Table Top & Wall Mount", "Smart LED Indicators"],
  },
  {
    id: 5,
    name: "PuroAqua Plus Pure White",
    brand: "Purosis / PuroAqua Plus",
    category: "RO + Alkaline",
    image: "/images/purosis-white.jpg",
    capacity: "10 Litre Storage",
    features: ["RO + Alkaline Technology", "100% Food Grade ABS Plastic", "Smart Purification Display"],
  },
  {
    id: 6,
    name: "PuroAqua Plus Slate Grey",
    brand: "Purosis / PuroAqua Plus",
    category: "RO + Alkaline",
    image: "/images/purosis-grey.jpg",
    capacity: "10 Litre Storage",
    features: ["RO + Alkaline Precision", "Sleek Modern Cabinet", "Multi-Stage Filtration"],
  },
  {
    id: 7,
    name: "PuroAqua Plus Rose Gold",
    brand: "Purosis / PuroAqua Plus",
    category: "RO + Alkaline",
    image: "/images/purosis-rosegold.jpg",
    capacity: "10 Litre Storage",
    features: ["Premium Metallic Rose Gold", "RO + Alkaline Mineralizer", "Transparent Water Level Window"],
  },
  {
    id: 8,
    name: "PuroAqua Plus Sky Blue",
    brand: "Purosis / PuroAqua Plus",
    category: "RO + Alkaline",
    image: "/images/purosis-blue.jpg",
    capacity: "10 Litre Storage",
    features: ["Compact Wall-Mount Fit", "RO + Alkaline Purification", "High Recovery Membrane"],
  },
  {
    id: 9,
    name: "Heavy-Duty RO Membrane Housing",
    brand: "FLOW / Premium Food Grade",
    category: "Spare Parts",
    image: "/images/membrane-housing.jpg",
    capacity: "Standard 1812 / 2012 Fit",
    features: ["100% Food Grade Material", "Double Leak-Proof O-Rings", "Universal Domestic RO Fit"],
  },
  {
    id: 10,
    name: "Inline Sediment & Carbon Filter Kit",
    brand: "Aqua Nectar",
    category: "Spare Parts",
    image: "/images/inline-cartridge.jpg",
    capacity: "100 GPD Max Flow • 125 PSI",
    features: ["Sediment + Activated Carbon Set", "Removes Chlorine, Dirt & Odor", "Suitable for All Domestic ROs"],
  },
  {
    id: 11,
    name: "Heavy-Duty RO Diverter Valve",
    brand: "Pegra Fittings",
    category: "Spare Parts",
    image: "/images/pegra-diverter.jpg",
    capacity: "1/2 inch Standard Thread",
    features: ["Chrome Plated Brass Body", "Leak-Proof RO Inlet Fitting", "Bulk & Retail Available"],
  },
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Alex Pure Brand", "RO Purifiers", "RO + Alkaline", "Spare Parts"];

  const filteredProducts =
    selectedCategory === "All"
      ? productList
      : productList.filter((item) => item.category === selectedCategory);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold">
            Our Catalog
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-black text-slate-900">
            RO Water Purifiers & <span className="text-blue-600">Genuine Spares</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Explore ALEXPURE genuine parts and custom-assembled RO systems alongside multi-brand cabinets and filtration spares.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-blue-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const whatsappMsg = encodeURIComponent(
              `Hi Alex Pure, I want price & details for: ${product.name} (${product.brand})`
            );

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="bg-slate-50 rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image Box */}
                  <div className="relative h-64 bg-white p-4 flex items-center justify-center border-b border-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {product.brand}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {product.capacity}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                          <FaCheckCircle className="text-green-500 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="px-6 pb-6">
                  <a
                    href={`https://wa.me/919021843831?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <FaWhatsapp className="text-lg" />
                    Get Best Price
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Multi-Brand Transparency Note */}
        <div className="mt-14 bg-blue-50/80 border border-blue-200 rounded-2xl p-5 flex items-start sm:items-center gap-4 text-sm text-slate-700">
          <FaShieldAlt className="text-blue-600 text-2xl shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Brand & Sales Transparency:</strong> Alex Pure supplies genuine ALEXPURE membranes and assembled RO systems, alongside multi-brand cabinets and filtration parts (SKY, RealOne, Purosis/PuroAqua Plus, Aqua Nectar, Pegra) for retail, wholesale, and AMC servicing across Nagpur. All third-party brand names and trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Products;