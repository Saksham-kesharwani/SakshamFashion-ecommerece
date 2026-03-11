require("dotenv").config();
const mongoose = require("mongoose");

const Product = require("./Models/productModel");
const Customer = require("./Models/customerModel");
const Collection = require("./Models/collectionModel");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sakshamfashion";

const collectionsList = [
    'Cocktail Night',
    'Date Night Collection',
    'Engagement Special',
    'Bridal Edit',
    "Groom's Collection",
    'Anniversary Looks',
    'Vacation Wear',
    'Airport Looks',
    'Weekend Vibes',
    'College Essentials',
    'Work From Home',
    'Corporate Classics',
    'Business Casual',
    'Evening Glam',
    'Family Function Fits'
];

const slugify = (s) => s.toString().toLowerCase().replace(/[''']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const collections = collectionsList.map((name, i) => ({
    name,
    slug: slugify(name),
    description: `${name} curated picks by SakshamFashion`,
    bannerImage: `https://images.unsplash.com/photo-15${800 + (i % 50)}?auto=format&fit=crop&w=1400&q=60`
}));

const products = [
    // T-Shirts (8 products)
    { title: "Essential White Tee", description: "Soft cotton crew-neck tee.", price: 999, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["White", "Black"], images: ["https://images.unsplash.com/photo-1520975698515-f5b7f1b24f8?auto=format&fit=crop&w=800&q=60"], stock: 200, collectionName: 'College Essentials' },
    { title: "Graphic Print Tee", description: "Trendy graphic print cotton tee.", price: 1299, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Navy", "Grey"], images: ["https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=60"], stock: 150, collectionName: 'Weekend Vibes' },
    { title: "Vintage Style Tee", description: "Retro inspired cotton tee.", price: 1199, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["White", "Black"], images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=60"], stock: 180, collectionName: 'College Essentials' },
    { title: "Striped Polo Tee", description: "Classic striped polo shirt.", price: 1499, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Blue", "Red"], images: ["https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=60"], stock: 120, collectionName: 'Weekend Vibes' },
    { title: "Athletic Tee", description: "Moisture-wicking athletic tee.", price: 1099, category: "T-Shirt", material: "Polyester", sizes: ["S", "M", "L", "XL"], colours: ["Black", "White"], images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=60"], stock: 200, collectionName: 'College Essentials' },
    { title: "Henley Tee", description: "Button-up henley style tee.", price: 1399, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Grey", "Navy"], images: ["https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=60"], stock: 160, collectionName: 'Weekend Vibes' },
    { title: "Oversized Tee", description: "Comfortable oversized fit tee.", price: 1299, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["White", "Black"], images: ["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=60"], stock: 140, collectionName: 'College Essentials' },
    { title: "Weekend Sweat Tee", description: "Relaxed tee for weekend lounging.", price: 1199, category: "T-Shirt", material: "Cotton", sizes: ["S", "M", "L"], colours: ["Olive", "White"], images: ["https://images.unsplash.com/photo-1520975698515-3c3c3d3f4f4f?auto=format&fit=crop&w=800&q=60"], stock: 140, collectionName: 'Weekend Vibes' },

    // Sweaters (8 products)
    { title: "Cable Knit Sweater", description: "Classic cable knit wool sweater.", price: 3499, category: "Sweater", material: "Wool", sizes: ["S", "M", "L", "XL"], colours: ["Cream", "Navy"], images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=60"], stock: 80, collectionName: 'Weekend Vibes' },
    { title: "Merino Wool Sweater", description: "Soft merino wool crew neck.", price: 4299, category: "Sweater", material: "Merino Wool", sizes: ["S", "M", "L", "XL"], colours: ["Grey", "Black"], images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=60"], stock: 65, collectionName: 'Work From Home' },
    { title: "Turtleneck Sweater", description: "Elegant turtleneck wool sweater.", price: 3799, category: "Sweater", material: "Wool Blend", sizes: ["S", "M", "L", "XL"], colours: ["Burgundy", "Black"], images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=60"], stock: 70, collectionName: 'Corporate Classics' },
    { title: "Cardigan Sweater", description: "Button-front cotton cardigan.", price: 2999, category: "Sweater", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Beige", "Navy"], images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=60"], stock: 90, collectionName: 'Weekend Vibes' },
    { title: "V-Neck Sweater", description: "Classic V-neck wool sweater.", price: 3299, category: "Sweater", material: "Wool", sizes: ["S", "M", "L", "XL"], colours: ["Blue", "Grey"], images: ["https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=60"], stock: 75, collectionName: 'Business Casual' },
    { title: "Chunky Knit Sweater", description: "Oversized chunky knit sweater.", price: 3999, category: "Sweater", material: "Wool", sizes: ["S", "M", "L", "XL"], colours: ["White", "Grey"], images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=60"], stock: 55, collectionName: 'Weekend Vibes' },
    { title: "Cashmere Sweater", description: "Luxurious cashmere crew neck.", price: 5999, category: "Sweater", material: "Cashmere", sizes: ["S", "M", "L", "XL"], colours: ["Camel", "Black"], images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=60"], stock: 40, collectionName: 'Corporate Classics' },
    { title: "Mock Neck Sweater", description: "Modern mock neck wool sweater.", price: 3599, category: "Sweater", material: "Wool Blend", sizes: ["S", "M", "L", "XL"], colours: ["Navy", "Charcoal"], images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=60"], stock: 85, collectionName: 'Business Casual' },

    // Jeans (8 products)
    { title: "Slim Denim Jeans", description: "Comfort stretch slim denim.", price: 2499, category: "Jeans", material: "Denim", sizes: ["30", "32", "34", "36"], colours: ["Indigo", "Black"], images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60"], stock: 120, collectionName: 'Weekend Vibes' },
    { title: "Campus Denim", description: "Durable denim for college days.", price: 1999, category: "Jeans", material: "Denim", sizes: ["30", "32", "34"], colours: ["Blue"], images: ["https://images.unsplash.com/photo-1541099649105-5f5b7f1b24f8?auto=format&fit=crop&w=800&q=60"], stock: 110, collectionName: 'College Essentials' },
    { title: "Skinny Jeans", description: "Classic skinny fit denim jeans.", price: 2299, category: "Jeans", material: "Denim", sizes: ["28", "30", "32", "34"], colours: ["Dark Blue", "Black"], images: ["https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=60"], stock: 95, collectionName: 'College Essentials' },
    { title: "Straight Leg Jeans", description: "Timeless straight leg denim.", price: 2599, category: "Jeans", material: "Denim", sizes: ["30", "32", "34", "36"], colours: ["Indigo", "Grey"], images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=60"], stock: 85, collectionName: 'Corporate Classics' },
    { title: "Distressed Jeans", description: "Fashionable distressed denim.", price: 2799, category: "Jeans", material: "Denim", sizes: ["28", "30", "32"], colours: ["Light Blue", "Medium Blue"], images: ["https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=60"], stock: 70, collectionName: 'Weekend Vibes' },
    { title: "High-Waisted Jeans", description: "Trendy high-waisted denim.", price: 2499, category: "Jeans", material: "Denim", sizes: ["26", "28", "30", "32"], colours: ["Black", "Dark Wash"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 90, collectionName: 'Business Casual' },
    { title: "Boyfriend Jeans", description: "Relaxed boyfriend fit denim.", price: 2399, category: "Jeans", material: "Denim", sizes: ["28", "30", "32", "34"], colours: ["Light Wash", "Medium Wash"], images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60"], stock: 80, collectionName: 'Weekend Vibes' },
    { title: "Wide Leg Jeans", description: "Modern wide leg denim jeans.", price: 2699, category: "Jeans", material: "Denim", sizes: ["28", "30", "32", "34"], colours: ["Dark Blue", "Black"], images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=60"], stock: 75, collectionName: 'Business Casual' },

    // Shirts (8 products)
    { title: "Silk Cocktail Shirt", description: "Lustrous silk shirt for cocktail nights.", price: 3999, category: "Shirt", material: "Silk", sizes: ["S", "M", "L"], colours: ["Burgundy", "Midnight"], images: ["https://images.unsplash.com/photo-1541099649105-2f4b6d0e5a9b?auto=format&fit=crop&w=800&q=60"], stock: 45, collectionName: 'Cocktail Night' },
    { title: "Corporate Oxford", description: "Crisp oxford shirt for corporate settings.", price: 2599, category: "Formal Shirt", material: "Cotton", sizes: ["15", "15.5", "16"], colours: ["White", "Blue"], images: ["https://images.unsplash.com/photo-1520975698515-2e2e2d2d2d2d?auto=format&fit=crop&w=800&q=60"], stock: 80, collectionName: 'Corporate Classics' },
    { title: "Cotton Dress Shirt", description: "Classic cotton dress shirt.", price: 2299, category: "Shirt", material: "Cotton", sizes: ["15", "15.5", "16", "16.5"], colours: ["White", "Light Blue"], images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=60"], stock: 100, collectionName: 'Corporate Classics' },
    { title: "Linen Casual Shirt", description: "Breathable linen casual shirt.", price: 1999, category: "Shirt", material: "Linen", sizes: ["S", "M", "L", "XL"], colours: ["White", "Beige"], images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=60"], stock: 85, collectionName: 'Weekend Vibes' },
    { title: "Denim Shirt", description: "Classic denim button-up shirt.", price: 2499, category: "Shirt", material: "Denim", sizes: ["S", "M", "L", "XL"], colours: ["Light Blue", "Dark Blue"], images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=60"], stock: 75, collectionName: 'Business Casual' },
    { title: "Flannel Shirt", description: "Cozy flannel check shirt.", price: 2199, category: "Shirt", material: "Flannel", sizes: ["S", "M", "L", "XL"], colours: ["Red", "Blue"], images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=60"], stock: 80, collectionName: 'Weekend Vibes' },
    { title: "Polo Shirt", description: "Classic cotton polo shirt.", price: 1699, category: "Shirt", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Navy", "White"], images: ["https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=60"], stock: 120, collectionName: 'College Essentials' },
    { title: "Chambray Shirt", description: "Light chambray button-up.", price: 2399, category: "Shirt", material: "Chambray", sizes: ["S", "M", "L", "XL"], colours: ["Light Blue", "Indigo"], images: ["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=60"], stock: 70, collectionName: 'Business Casual' },

    // Trousers/Pants (8 products)
    { title: "WFH Lounge Pants", description: "Soft lounge pants for work-from-home.", price: 1599, category: "Pants", material: "Cotton Blend", sizes: ["S", "M", "L"], colours: ["Grey", "Black"], images: ["https://images.unsplash.com/photo-1541099649105-9f9f9f9f9f9f?auto=format&fit=crop&w=800&q=60"], stock: 130, collectionName: 'Work From Home' },
    { title: "Smart Chinos", description: "Versatile chinos for business-casual looks.", price: 2899, category: "Pants", material: "Cotton", sizes: ["30", "32", "34"], colours: ["Khaki", "Navy"], images: ["https://images.unsplash.com/photo-1541099649105-4a4a4a4a4a4a?auto=format&fit=crop&w=800&q=60"], stock: 95, collectionName: 'Business Casual' },
    { title: "Chinos Pants", description: "Versatile cotton chinos.", price: 2699, category: "Pants", material: "Cotton", sizes: ["30", "32", "34", "36"], colours: ["Khaki", "Navy", "Grey"], images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=60"], stock: 110, collectionName: 'Business Casual' },
    { title: "Dress Pants", description: "Formal wool blend dress pants.", price: 3499, category: "Pants", material: "Wool Blend", sizes: ["30", "32", "34", "36"], colours: ["Black", "Navy"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 65, collectionName: 'Corporate Classics' },
    { title: "Cargo Pants", description: "Functional cargo pants.", price: 2299, category: "Pants", material: "Cotton", sizes: ["30", "32", "34"], colours: ["Olive", "Black"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 85, collectionName: 'Weekend Vibes' },
    { title: "Linen Trousers", description: "Breathable linen summer trousers.", price: 2899, category: "Pants", material: "Linen", sizes: ["30", "32", "34", "36"], colours: ["Beige", "White"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 75, collectionName: 'Vacation Wear' },
    { title: "Jogger Pants", description: "Comfortable jogger style pants.", price: 1999, category: "Pants", material: "Cotton Blend", sizes: ["S", "M", "L", "XL"], colours: ["Grey", "Black"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 120, collectionName: 'College Essentials' },
    { title: "Corduroy Pants", description: "Classic corduroy trousers.", price: 3199, category: "Pants", material: "Corduroy", sizes: ["30", "32", "34"], colours: ["Brown", "Navy"], images: ["https://images.unsplash.com/photo-1506629905607-0b5b1b7b4e6f?auto=format&fit=crop&w=800&q=60"], stock: 60, collectionName: 'Business Casual' },

    // Additional products for variety and featured section
    { title: "Tailored Blazer", description: "Sharp tailored blazer for events.", price: 6999, category: "Blazer", material: "Wool Blend", sizes: ["38", "40", "42"], colours: ["Navy", "Black"], images: ["https://images.unsplash.com/photo-1520975698515-8e1d7b8a1e2a?auto=format&fit=crop&w=800&q=60"], stock: 30, collectionName: 'Cocktail Night' },
    { title: "Date Night Jacket", description: "Statement jacket for romantic evenings.", price: 5499, category: "Jacket", material: "Velvet", sizes: ["M", "L", "XL"], colours: ["Forest", "Black"], images: ["https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=60"], stock: 25, collectionName: 'Date Night Collection' },
    { title: "Bomber Jacket", description: "Classic bomber jacket.", price: 4999, category: "Jacket", material: "Nylon", sizes: ["S", "M", "L", "XL"], colours: ["Black", "Olive"], images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=60"], stock: 45, collectionName: 'Weekend Vibes' },
    { title: "Leather Jacket", description: "Genuine leather jacket.", price: 8999, category: "Jacket", material: "Leather", sizes: ["M", "L", "XL"], colours: ["Black", "Brown"], images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=60"], stock: 25, collectionName: 'Evening Glam' },
    { title: "Comfy Travel Hoodie", description: "Cozy hoodie perfect for flights.", price: 2999, category: "Hoodie", material: "Fleece", sizes: ["S", "M", "L", "XL"], colours: ["Grey", "Navy"], images: ["https://images.unsplash.com/photo-1520975698515-7b7b7f3f0e9e?auto=format&fit=crop&w=800&q=60"], stock: 65, collectionName: 'Airport Looks' },
    { title: "Hooded Sweatshirt", description: "Comfortable cotton sweatshirt.", price: 2499, category: "Hoodie", material: "Cotton", sizes: ["S", "M", "L", "XL"], colours: ["Grey", "Navy", "Black"], images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=60"], stock: 100, collectionName: 'College Essentials' },
    { title: "Evening Sequined Top", description: "Glam top for evening outings.", price: 4999, category: "Top", material: "Sequins", sizes: ["S", "M", "L"], colours: ["Silver", "Black"], images: ["https://images.unsplash.com/photo-1541099649105-8a8a8a8a8a8a?auto=format&fit=crop&w=800&q=60"], stock: 22, collectionName: 'Evening Glam' },
    { title: "Maxi Dress", description: "Flowing maxi dress.", price: 3999, category: "Dress", material: "Cotton", sizes: ["S", "M", "L"], colours: ["Floral", "Solid Blue"], images: ["https://images.unsplash.com/photo-1503342452485-86b7b2a75e9b?auto=format&fit=crop&w=800&q=60"], stock: 40, collectionName: 'Vacation Wear' },
    { title: "Anniversary Dress", description: "Elegant dress for anniversaries.", price: 8999, category: "Dress", material: "Chiffon", sizes: ["S", "M", "L"], colours: ["Blush", "Champagne"], images: ["https://images.unsplash.com/photo-1503342452485-86b7b2a75e9b?auto=format&fit=crop&w=800&q=60"], stock: 18, collectionName: 'Anniversary Looks' },
    { title: "Vacation Shorts", description: "Lightweight shorts for beach vacations.", price: 1299, category: "Shorts", material: "Cotton", sizes: ["S", "M", "L"], colours: ["Khaki", "Coral"], images: ["https://images.unsplash.com/photo-1503342452485-1a8b4b8d2c9d?auto=format&fit=crop&w=800&q=60"], stock: 90, collectionName: 'Vacation Wear' },
    { title: "Engagement Kurta Set", description: "Elegant kurta with embroidery.", price: 7999, category: "Ethnic", material: "Silk Blend", sizes: ["M", "L", "XL"], colours: ["Ivory", "Gold"], images: ["https://images.unsplash.com/photo-1520975698515-6a6b6f1ea3b4?auto=format&fit=crop&w=800&q=60"], stock: 20, collectionName: 'Engagement Special' },
    { title: "Family Function Kurta", description: "Traditional kurta for family gatherings.", price: 3499, category: "Ethnic", material: "Cotton Silk", sizes: ["M", "L", "XL"], colours: ["Beige", "Blue"], images: ["https://images.unsplash.com/photo-1541099649105-6b6b6b6b6b6b?auto=format&fit=crop&w=800&q=60"], stock: 45, collectionName: 'Family Function Fits' },
    { title: "Bridal Lehenga", description: "Exquisite bridal lehenga set.", price: 34999, category: "Lehenga", material: "Silk", sizes: ["S", "M", "L"], colours: ["Red", "Maroon"], images: ["https://images.unsplash.com/photo-1533777857889-4be1c04b8fa1?auto=format&fit=crop&w=800&q=60"], stock: 8, collectionName: 'Bridal Edit' },
    { title: "Groom Sherwani", description: "Regal sherwani for the groom.", price: 27999, category: "Sherwani", material: "Silk", sizes: ["M", "L", "XL"], colours: ["Cream", "Navy"], images: ["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=60"], stock: 6, collectionName: "Groom's Collection" },
    { title: "Casual Lower", description: "Everyday lower for casual wear.", price: 1399, category: "Lower", material: "Cotton", sizes: ["S", "M", "L"], colours: ["Black", "Grey"], images: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=60"], stock: 150, collectionName: 'College Essentials' }
];

const customers = [
    { name: "Aarav Patel", email: "aarav.patel@example.com", phone: 9876500001 },
    { name: "Rohan Sharma", email: "rohan.sharma@example.com", phone: 9876500002 },
    { name: "Vikram Singh", email: "vikram.singh@example.com", phone: 9876500003 }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB:", MONGODB_URI);

        // Clear existing collections first
        try {
            const prodDel = await Product.deleteMany({});
            const custDel = await Customer.deleteMany({});
            const collDel = await Collection.deleteMany({});
            console.log(`Cleared products: ${prodDel.deletedCount || 0}, customers: ${custDel.deletedCount || 0}, collections: ${collDel.deletedCount || 0}`);
        } catch (delErr) {
            console.error("Error clearing collections:", delErr);
        }

        // Insert collections
        let insertedCollections = [];
        try {
            insertedCollections = await Collection.insertMany(collections, { ordered: true });
            console.log(`Inserted collections: ${insertedCollections.length}`);
        } catch (err) {
            console.error("Error inserting collections:", err && err.message ? err.message : err);
        }

        // Map collection names to ids
        const collMap = {};
        insertedCollections.forEach(c => { collMap[c.name] = c._id; });

        // Attach collection ObjectId to products
        const productsToInsert = products.map(p => {
            const cp = { ...p };
            if (p.collectionName && collMap[p.collectionName]) cp.collection = collMap[p.collectionName];
            delete cp.collectionName;
            return cp;
        });

        // Insert products and customers
        const insertedProducts = await Product.insertMany(productsToInsert, { ordered: false }).catch(err => {
            console.error("Product insert partial error:", err && err.message ? err.message : err);
            return [];
        });

        const insertedCustomers = await Customer.insertMany(customers, { ordered: false }).catch(err => {
            console.error("Customer insert partial error:", err && err.message ? err.message : err);
            return [];
        });

        console.log(`Attempted to insert ${products.length} products and ${customers.length} customers.`);
        if (Array.isArray(insertedProducts)) console.log(`Inserted products: ${insertedProducts.length}`);
        if (Array.isArray(insertedCustomers)) console.log(`Inserted customers: ${insertedCustomers.length}`);

    } catch (err) {
        console.error("Seeding error:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
        process.exit(0);
    }
}

seed();