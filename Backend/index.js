const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

const dns = require("dns");

dns.setServers([
  '1.1.1.1',
  '8.8.8.8',
])

// Security Middleware
app.use(helmet());

// Basic Rate Limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 requests per windowMs for auth routes
  message: { message: "Too many requests from this IP, please try again after 15 minutes" },
  standardHeaders: true,
  legacyHeaders: false,
});

// Middleware
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://192.168.29.41:5173'
];
app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// Routes
const authRoutes = require("./Routes/authRoutes");
const productRoutes = require("./Routes/productRoutes");
const cartRoutes = require("./Routes/cartRoutes");
const statsRoutes = require("./Routes/statsRoutes");
const orderRoutes = require("./Routes/orderRoutes");
const notificationRoutes = require("./Routes/notificationRoutes");
const bannerRoutes = require("./Routes/bannerRoutes");

const uploadRoutes = require("./Routes/uploadRoutes");
const errorHandler = require("./Middleware/errorHandler").default;


app.use("/api/auth/request-otp", authLimiter);
app.use("/api/auth/verify-otp-login", authLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/banners", bannerRoutes);

app.use("/api/upload", uploadRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/healthCheck", (req, res) => {
  console.log("Api is running Fine");
  return res.status(200).send("OK");
});

app.use(errorHandler);
// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sakshamfashion";

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.error("MongoDB connection error:", err));