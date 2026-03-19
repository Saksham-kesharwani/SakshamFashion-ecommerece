const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./Models/productModel');
const Collection = require('./Models/collectionModel');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sakshamfashion";

// ── Unsplash image pools by category ──────────────────────────────
const tshirtImages = [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1485218126466-34e6a4c0f826?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=800&q=80",
];

const shirtImages = [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1563389234808-52344934935c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1626497764746-6dc36546b388?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1604695573706-53170668f6a6?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1598961942613-ba897716405b?auto=format&fit=crop&w=800&q=80",
];

const pantImages = [
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584865288642-0d3e95e6df60?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519735777090-ec97162dc266?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=800&q=80",
];

const trouserImages = [
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519735777090-ec97162dc266?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584865288642-0d3e95e6df60?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
];

// ── Helper: pick N unique images from a pool ─────────────────────
function pickImages(pool, count = 5, offset = 0) {
    const images = [];
    for (let i = 0; i < count; i++) {
        images.push(pool[(offset + i) % pool.length]);
    }
    return images;
}

// ── Product templates ─────────────────────────────────────────────
const tshirtNames = [
    "Classic Round Neck Tee", "V-Neck Essential Tee", "Graphic Print Tee", "Striped Casual Tee",
    "Oversized Relaxed Tee", "Polo Neck Tee", "Henley Neck Tee", "Colour Block Tee",
    "Acid Wash Tee", "Tie-Dye Festival Tee", "Solid Premium Tee", "Vintage Logo Tee",
    "Active Sport Tee", "Slim Fit Stretch Tee", "Drop Shoulder Tee", "Cotton Crew Tee",
    "Boxy Fit Tee", "Ribbed Texture Tee", "Contrast Trim Tee", "Typography Print Tee",
    "Embroidered Logo Tee", "Mesh Panel Tee", "Raglan Sleeve Tee", "Longline Tee",
    "Washed Effect Tee", "Neon Accent Tee", "Pocket Detail Tee", "Camo Print Tee",
    "Abstract Art Tee", "Retro Stripe Tee", "Mineral Wash Tee", "Waffle Knit Tee",
    "Athletic Fit Tee", "Burnout Fabric Tee", "Distressed Vintage Tee", "Collarless Polo Tee",
    "Patchwork Tee", "Gradient Fade Tee", "Textured Slub Tee", "Mandarin Tee",
    "Performance Dry-Fit Tee", "Zip Detail Tee", "Layered Hem Tee", "Side Slit Tee",
    "Relaxed Crew Tee", "Utility Pocket Tee", "Paint Splash Tee", "Embossed Logo Tee",
    "Contrast Stitch Tee", "Essential Everyday Tee"
];

const shirtNames = [
    "Oxford Button Down Shirt", "Linen Casual Shirt", "Denim Western Shirt", "Mandarin Collar Shirt",
    "Flannel Check Shirt", "Slim Fit Formal Shirt", "Cuban Camp Collar Shirt", "Chambray Shirt",
    "Brushed Cotton Shirt", "Printed Resort Shirt", "Corduroy Shirt", "Band Collar Shirt",
    "Double Pocket Utility Shirt", "Satin Finish Shirt", "Poplin Stretch Shirt", "Gingham Check Shirt",
    "Micro Print Shirt", "Spread Collar Shirt", "Vertical Stripe Shirt", "Oversized Shirt",
    "Short Sleeve Linen Shirt", "Textured Weave Shirt", "Windowpane Check Shirt", "Twill Shirt",
    "Solid Formal Shirt", "Hawaiian Print Shirt", "Tencel Relaxed Shirt", "Bengal Stripe Shirt",
    "Cutaway Collar Shirt", "Dobby Texture Shirt", "Embroidered Casual Shirt", "Jacquard Shirt",
    "Lyocell Blend Shirt", "Pima Cotton Shirt", "Garment Dyed Shirt", "Shadow Check Shirt",
    "Herringbone Weave Shirt", "Button-Down Oxford Shirt", "Slim Club Collar Shirt", "Tropical Print Shirt",
    "Abstract Geo Shirt", "Floral Summer Shirt", "Contrast Cuff Shirt", "Faded Wash Shirt",
    "Stretch Performance Shirt", "Washed Denim Shirt", "Seersucker Shirt", "Terry Cloth Shirt",
    "Double Weave Shirt", "Essential Weekend Shirt"
];

const pantNames = [
    "Slim Fit Chinos", "Straight Leg Jeans", "Cargo Pants", "Jogger Pants",
    "Tapered Fit Jeans", "Relaxed Fit Chinos", "Skinny Stretch Jeans", "Wide Leg Pants",
    "Corduroy Pants", "Pleated Front Pants", "Drawstring Casual Pants", "Ripped Denim Jeans",
    "High Waist Jeans", "Bootcut Jeans", "Regular Fit Jeans", "Slim Stretch Chinos",
    "Cuffed Hem Pants", "Twill Cargo Pants", "Faded Wash Jeans", "Raw Denim Jeans",
    "Colour Block Joggers", "Utility Pants", "Cropped Pants", "Classic Fit Jeans",
    "Comfort Stretch Pants", "Dad Fit Jeans", "Selvedge Denim Jeans", "Tech Cargo Pants",
    "Fleece Lined Pants", "Zip-Off Convertible Pants", "Distressed Skinny Jeans", "Paper Bag Waist Pants",
    "Balloon Fit Jeans", "Loose Tapered Pants", "Acid Wash Jeans", "Patchwork Jeans",
    "Carpenter Pants", "Parachute Pants", "Harem Pants", "Track Pants",
    "Vintage Straight Jeans", "Washed Cargo Pants", "Five Pocket Chinos", "Athletic Joggers",
    "Side Stripe Pants", "Moto Style Jeans", "Painter Pants", "Elastic Cuff Pants",
    "Clean Straight Jeans", "Weekend Comfort Pants"
];

const trouserNames = [
    "Classic Formal Trousers", "Slim Fit Dress Trousers", "Linen Summer Trousers", "Tailored Wool Trousers",
    "Pleated Office Trousers", "Ankle Length Trousers", "Flat Front Trousers", "Textured Formal Trousers",
    "Stretch Comfort Trousers", "Charcoal Suit Trousers", "Pinstripe Trousers", "High Rise Trousers",
    "Tapered Leg Trousers", "Cotton Blend Trousers", "Self Pattern Trousers", "Solid Office Trousers",
    "Micro Check Trousers", "Relaxed Fit Trousers", "Lightweight Trousers", "Premium Wool Trousers",
    "Navy Dress Trousers", "Herringbone Trousers", "Elasticated Waist Trousers", "Creased Front Trousers",
    "Smart Casual Trousers", "Italian Fit Trousers", "Turn-Up Hem Trousers", "Double Pleat Trousers",
    "Slim Tapered Trousers", "Windowpane Check Trousers", "Houndstooth Trousers", "Ponte Knit Trousers",
    "Travel Stretch Trousers", "Cuffed Hem Trousers", "Gabardine Trousers", "Brushed Cotton Trousers",
    "Glen Check Trousers", "Sharkskin Trousers", "Birdseye Trousers", "Chalkstripe Trousers",
    "Slim Cropped Trousers", "Tech Stretch Trousers", "Wide Leg Trousers", "Tweed Trousers",
    "Corduroy Dress Trousers", "Tropical Wool Trousers", "Wrinkle-Free Trousers", "Executive Trousers",
    "Boardroom Trousers", "Weekend Smart Trousers"
];

const tshirtColours = ["Black", "White", "Navy Blue", "Grey Melange", "Olive Green", "Maroon", "Royal Blue", "Charcoal", "Rust", "Teal"];
const shirtColours = ["White", "Sky Blue", "Light Pink", "Mint Green", "Lavender", "Navy", "Beige", "Chambray Blue", "Ivory", "Peach"];
const pantColours = ["Dark Blue", "Black", "Khaki", "Olive", "Light Wash", "Mid Wash", "Charcoal", "Beige", "Stone", "Indigo"];
const trouserColours = ["Black", "Charcoal", "Navy", "Grey", "Beige", "Brown", "Dark Grey", "Slate Blue", "Tan", "Coffee"];

const tshirtMaterials = ["100% Cotton", "Cotton Blend", "Poly-Cotton", "Organic Cotton", "Tri-Blend"];
const shirtMaterials = ["100% Cotton", "Linen", "Cotton-Linen Blend", "Oxford Cotton", "Poplin"];
const pantMaterials = ["Denim", "Cotton Twill", "Stretch Cotton", "Canvas", "Cotton-Elastane"];
const trouserMaterials = ["Wool Blend", "Polyester-Viscose", "Cotton Blend", "Linen-Cotton", "Premium Wool"];

const topSizes = ["S", "M", "L", "XL", "XXL"];
const bottomSizes = ["28", "30", "32", "34", "36", "38"];

// ── Generate products ─────────────────────────────────────────────
function generateProducts(collectionMap) {
    const products = [];
    
    // Helper to generate price and discount
    const getPricing = (minPrice, maxPrice) => {
        const originalPrice = minPrice + Math.floor(Math.random() * (maxPrice - minPrice));
        const discountPercent = 10 + Math.floor(Math.random() * 40); // 10% to 50%
        const discountedPrice = Math.round(originalPrice * (1 - (discountPercent / 100)));
        return { originalPrice, discountPercent, discountedPrice };
    };

    // ─── T-Shirts (50 products) ───
    for (let i = 0; i < 50; i++) {
        const pricing = getPricing(499, 1500);
        products.push({
            title: tshirtNames[i % tshirtNames.length],
            description: `Premium quality ${tshirtNames[i % tshirtNames.length].toLowerCase()} crafted for everyday comfort. Made with soft, breathable fabric that keeps you cool all day. Perfect for casual outings and relaxed weekends.`,
            ...pricing,
            category: "T-Shirt",
            material: tshirtMaterials[i % tshirtMaterials.length],
            sizes: topSizes,
            colours: [tshirtColours[i % tshirtColours.length], tshirtColours[(i + 3) % tshirtColours.length]],
            images: pickImages(tshirtImages, 5, i * 3),
            stock: 20 + Math.floor(Math.random() * 80),
            collection: collectionMap["T-Shirts"]
        });
    }

    // ─── Shirts (50 products) ───
    for (let i = 0; i < 50; i++) {
        const pricing = getPricing(1200, 3500);
        products.push({
            title: shirtNames[i % shirtNames.length],
            description: `Stylish ${shirtNames[i % shirtNames.length].toLowerCase()} designed for the modern man. Features a tailored cut with premium stitching and quality buttons. Suitable for both office and smart-casual occasions.`,
            ...pricing,
            category: "Shirt",
            material: shirtMaterials[i % shirtMaterials.length],
            sizes: topSizes,
            colours: [shirtColours[i % shirtColours.length], shirtColours[(i + 4) % shirtColours.length]],
            images: pickImages(shirtImages, 5, i * 3),
            stock: 15 + Math.floor(Math.random() * 60),
            collection: collectionMap["Shirts"]
        });
    }

    // ─── Pants (50 products) ───
    for (let i = 0; i < 50; i++) {
        const pricing = getPricing(1000, 4000);
        products.push({
            title: pantNames[i % pantNames.length],
            description: `${pantNames[i % pantNames.length]} built for all-day comfort and style. Features a modern fit with stretch fabric for unrestricted movement. Machine washable and designed to hold shape wash after wash.`,
            ...pricing,
            category: "Pant",
            material: pantMaterials[i % pantMaterials.length],
            sizes: bottomSizes,
            colours: [pantColours[i % pantColours.length], pantColours[(i + 3) % pantColours.length]],
            images: pickImages(pantImages, 5, i * 3),
            stock: 20 + Math.floor(Math.random() * 50),
            collection: collectionMap["Pants"]
        });
    }

    // ─── Trousers (50 products) ───
    for (let i = 0; i < 50; i++) {
        const pricing = getPricing(1999, 6000);
        products.push({
            title: trouserNames[i % trouserNames.length],
            description: `Elegant ${trouserNames[i % trouserNames.length].toLowerCase()} for the discerning gentleman. Tailored for a refined silhouette with a comfortable waistband. Ideal for office, meetings, and formal events.`,
            ...pricing,
            category: "Trouser",
            material: trouserMaterials[i % trouserMaterials.length],
            sizes: bottomSizes,
            colours: [trouserColours[i % trouserColours.length], trouserColours[(i + 2) % trouserColours.length]],
            images: pickImages(trouserImages, 5, i * 3),
            stock: 10 + Math.floor(Math.random() * 40),
            collection: collectionMap["Trousers"]
        });
    }

    return products;
}

// ── Main seed function ────────────────────────────────────────────
const seedData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing data
        await Product.deleteMany({});
        await Collection.deleteMany({});
        console.log("Cleared existing products and collections.");

        // 1. Create Collections (Categories)
        const collectionsData = [
            {
                name: "T-Shirts",
                description: "Casual tees for every mood — from solid basics to bold graphics.",
                bannerImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
            },
            {
                name: "Shirts",
                description: "From crisp formals to relaxed linens — shirts for every occasion.",
                bannerImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80"
            },
            {
                name: "Pants",
                description: "Jeans, chinos, cargos and joggers — bottoms that fit your lifestyle.",
                bannerImage: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80"
            },
            {
                name: "Trousers",
                description: "Tailored trousers that mean business — sharp, sleek, sophisticated.",
                bannerImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80"
            }
        ];

        const createdCollections = await Collection.insertMany(collectionsData);
        console.log(`${createdCollections.length} collections created.`);

        // Build a lookup map
        const collectionMap = {};
        createdCollections.forEach(c => { collectionMap[c.name] = c._id; });

        // 2. Create Products
        const productsData = generateProducts(collectionMap);
        const createdProducts = await Product.insertMany(productsData);
        console.log(`${createdProducts.length} products created.`);

        // 3. Update Collections with Product IDs
        for (const collection of createdCollections) {
            const productIds = createdProducts
                .filter(p => p.collection && p.collection.toString() === collection._id.toString())
                .map(p => p._id);

            await Collection.findByIdAndUpdate(collection._id, { $set: { products: productIds } });
        }
        console.log("Updated collections with product references.");

        // Summary
        const cats = {};
        createdProducts.forEach(p => { cats[p.category] = (cats[p.category] || 0) + 1; });
        console.log("\n── Seed Summary ──");
        Object.entries(cats).forEach(([cat, count]) => console.log(`  ${cat}: ${count} products`));
        console.log(`  Total: ${createdProducts.length} products`);
        console.log(`  Images per product: 5`);
        console.log("\nDatabase seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedData();
