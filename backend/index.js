import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import router from './routes/users.js';
import car_detail_router from './routes/carDetails.js';
import post_ad_router from './routes/postAd.js';
import carousel from './routes/carousel.js'
import connectDB from './db/connect.js';
import cors from 'cors';
import image_router from './routes/image.js';
import social_media_router from './routes/socialMedia.js';
import category_router from './routes/category.js';
import company_query_router from './routes/companyQuery.js';
import company_contact_router from './routes/companyContact.js';
// import fileUpload from 'express-fileupload'; // Removed

connectDB().then(() => {
    console.log("MongoDB connected locally");
  }).catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use(cors({
    origin: ['http://localhost:3000', 'https://your-frontend.com'],
  }));

// Only apply express.json() to all routes except /api/post-ad
app.use((req, res, next) => {
  if (req.path.startsWith('/api/post-ad') || req.path.startsWith('/api/categories') || req.path.startsWith('/api/users')) {
    next();
  } else {
    express.json()(req, res, next);
  }
});

app.use("/api/users", router);
app.use("/api/cars", car_detail_router);
app.use("/api/post-ad", post_ad_router);
app.use("/api/carousel", carousel);
app.use("/api/images", image_router);
app.use("/api/social-media", social_media_router);
app.use("/api/categories", category_router);
app.use("/api/company-queries", company_query_router);
app.use("/api/company-contacts", company_contact_router);

const start = async () => {
    try {
        await connectDB(process.env.MONGODB_URL);
        app.listen(port, () => {
            console.log(`${port} yes i am connected`);
        });
    } catch(error) {
        console.log(error);
    }
};

start(); 