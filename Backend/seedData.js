const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./Models/productModel');
const Collection = require('./Models/collectionModel');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sakshamfashion";

const seedData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing data (Optional: comment out if you want to keep existing data)
        await Product.deleteMany({});
        await Collection.deleteMany({});
        console.log("Cleared existing products and collections.");

        // 1. Create Collections (Categories)
        const collectionsData = [
            { 
                name: "Summer Collection 2024", 
                description: "Breezy and vibrant styles for the sunny days.", 
                bannerImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" 
            },
            { 
                name: "Winter Essentials", 
                description: "Cozy and warm textures for the cold season.", 
                bannerImage: "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=1200&q=80" 
            },
            { 
                name: "Ethnic Wear", 
                description: "Traditional elegance with a modern touch.", 
                bannerImage: "https://images.unsplash.com/photo-1583394838336-acd977730f90?auto=format&fit=crop&w=1200&q=80" 
            },
            { 
                name: "Luxury Basics", 
                description: "Premium quality essentials for everyday luxury.", 
                bannerImage: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80" 
            }
        ];

        const createdCollections = await Collection.insertMany(collectionsData);
        console.log(`${createdCollections.length} collections created.`);

        // 2. Create Products
        const productsData = [
            {
                title: "Premium Silk Saree",
                description: "Exquisite hand-woven silk saree with intricate golden zari work. Perfect for festive occasions.",
                price: 12999,
                category: "Ethnic Wear",
                material: "Pure Silk",
                sizes: ["Free Size"],
                colours: ["Royal Blue", "Crimson Red"],
                images: [
                    "https://images.unsplash.com/photo-1583394838336-acd977730f90?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                ],
                stock: 15,
                collection: createdCollections.find(c => c.name === "Ethnic Wear")._id
            },
            {
                title: "Minimalist Linen Shirt",
                description: "Breathable linen shirt in a relaxed fit. Ideal for summer afternoons.",
                price: 2499,
                category: "Summer Collection",
                material: "100% Linen",
                sizes: ["S", "M", "L", "XL"],
                colours: ["Sand", "Sky Blue", "White"],
                images: [
                    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
                ],
                stock: 50,
                collection: createdCollections.find(c => c.name === "Summer Collection 2024")._id
            },
            {
                title: "Woolen Overcoat",
                description: "Classic double-breasted woolen overcoat. Timeless style and warmth.",
                price: 8999,
                category: "Winter Wear",
                material: "Wool Blend",
                sizes: ["M", "L", "XL"],
                colours: ["Charcoal", "Camel"],
                images: [
                    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
                ],
                stock: 20,
                collection: createdCollections.find(c => c.name === "Winter Essentials")._id
            },
            {
                title: "Cotton Chinos",
                description: "Premium cotton chinos with a slight stretch for maximum comfort.",
                price: 3299,
                category: "Basics",
                material: "Premium Cotton",
                sizes: ["30", "32", "34", "36"],
                colours: ["Olive", "Navy", "Beige"],
                images: [
                    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
                ],
                stock: 40,
                collection: createdCollections.find(c => c.name === "Luxury Basics")._id
            },
            {
                title: "Floral Summer Dress",
                description: "Lightweight floral dress with a flattering silhouette.",
                price: 3999,
                category: "Summer Collection",
                material: "Viscose",
                sizes: ["XS", "S", "M", "L"],
                colours: ["Floral Pink", "Floral Yellow"],
                images: [
                    "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
                    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
                ],
                stock: 25,
                collection: createdCollections.find(c => c.name === "Summer Collection 2024")._id
            }
        ];

        const createdProducts = await Product.insertMany(productsData);
        console.log(`${createdProducts.length} products created.`);

        // 3. Update Collections with Product IDs (Optional but good for data integrity)
        for (const collection of createdCollections) {
            const productIds = createdProducts
                .filter(p => p.collection && p.collection.toString() === collection._id.toString())
                .map(p => p._id);
            
            await Collection.findByIdAndUpdate(collection._id, { $set: { products: productIds } });
        }
        console.log("Updated collections with product references.");

        console.log("Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedData();
