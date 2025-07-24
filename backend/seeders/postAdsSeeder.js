import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import PostAd from '../models/PostAd.js';
import Image from '../models/Image.js';
import fs from 'fs';
import https from 'https';
import { URL } from 'url';

dotenv.config();

const GENERIC_IMAGE_URL = 'https://picsum.photos/600/400'; // Random image generator

function fetchImageBuffer(url) {
  return new Promise((resolve, reject) => {
    https.get(new URL(url), (res) => {
      if (res.statusCode === 302 && res.headers.location) {
        // Handle redirect
        return fetchImageBuffer(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to get image. Status code: ${res.statusCode}`));
      }
      const data = [];
      res.on('data', (chunk) => data.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(data);
        if (!buffer.length) {
          return reject(new Error('Image buffer is empty'));
        }
        resolve(buffer);
      });
      res.on('error', reject);
    }).on('error', reject);
  });
}

const seedPostAds = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Database connected ✅');

    // Fetch all users
    const users = await User.find();
    if (!users.length) throw new Error('No users found. Seed users first.');

    // Remove existing ads and images
    await PostAd.deleteMany();
    await Image.deleteMany({ entity_type: 'post_ad' });
    console.log('Old PostAds and Images deleted ❌');

    // Fetch generic image from URL
    const imageBuffer = await fetchImageBuffer(GENERIC_IMAGE_URL);
    const imageType = 'image/jpeg'; // Picsum returns jpeg

    const adsData = [];
    const imagesData = [];
    const now = new Date();
    const end = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const categories = ['Car', 'Bike', 'Truck', 'SUV'];
    const city_areas = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar'];
    const types = ['For Sale', 'For Rent'];

    for (const user of users) {
      for (let i = 0; i < 4; i++) {
        const ad = new PostAd({
          name: `Ad ${i + 1} by ${user.user_name}`,
          price: Math.floor(Math.random() * 1000000) + 100000,
          description: `This is a description for ad ${i + 1} by ${user.user_name}.`,
          features: `Feature A, Feature B, Feature C`,
          start_date: now,
          end_date: end,
          category: categories[i % categories.length],
          city_area: city_areas[i % city_areas.length],
          type: types[i % types.length],
          user_id: user._id,
          created_by: user._id,
        });
        await ad.save();
        adsData.push(ad);

        const image = new Image({
          car_name: ad.name,
          entity_id: ad._id.toString(),
          entity_type: 'post_ad',
          image_blob: imageBuffer,
          image_blob_type: imageType,
          created_by: user._id,
        });
        await image.save();
        imagesData.push(image);
      }
    }
    console.log(`${adsData.length} PostAds and ${imagesData.length} Images seeded 🚀`);
    process.exit();
  } catch (error) {
    console.error('Seeding failed ❌', error);
    process.exit(1);
  }
};

seedPostAds(); 