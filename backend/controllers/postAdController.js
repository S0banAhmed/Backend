import PostAd from '../models/PostAd.js'
import Image from '../models/Image.js';
import mongoose from 'mongoose';

export const get_by_user_id = async (req, res) =>{
    const { id } = req.params;

    try {
        const post_ads = await PostAd.find({ user_id: id }).where({deleted_at:null}).lean(); // Use .lean() for plain JS objects

        if (!post_ads || post_ads.length === 0) {
          return res.status(404).json({ message: "Ads not found for this user" });
        }

        const post_ads_with_images = await Promise.all(post_ads.map(async (ad) => {
            const images = await Image.find({ entity_id: ad._id.toString(), entity_type: 'post_ad' });
            return { ...ad, images };
        }));
        
        res.status(200).json(post_ads_with_images);

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const create = async (req, res) => {
  const {
    name,
    price,
    description,
    features,
    start_date,
    end_date,
    category,
    city_area,
    created_by,
    user_id,
    type
  } = req.body;

  try {
    if (!user_id || !type) {
      return res.status(400).json({ message: 'user_id and type are required.' });
    }

    const newAd = await PostAd.create({
      name,
      price,
      description,
      features,
      start_date,
      end_date,
      category,
      city_area,
      ad_type: "normal_ad",
      created_by: created_by || null,
      user_id,
      type
    });

    // Handle image upload
    if (req.file) {
      const imageFile = req.file;
      await Image.create({
        entity_id: newAd._id,
        entity_type: 'post_ad',
        image_blob: imageFile.buffer,
        image_blob_type: imageFile.mimetype,
        created_by: created_by || null
      });
    }

    res.status(201).json({ message: "Postad added successfully", post: newAd });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
  

export const get_all = async(req, res) => {

    try {
        const all_posts = await PostAd.find().where({deleted_at:null}).lean();;
        if (!all_posts) {
            res.status(404).json({message: 'Postad not found'});
        }
        res.json(all_posts);
        
    } catch (err) {
        res.status(500).json({message: err.message})
    }


}

export const get_by_id = async(req, res) => {
    const { id } = req.params;

    try {
        const post_by_id = await PostAd.findById(id).where({deleted_at:null}).lean();;

        if (!post_by_id) {
          return res.status(404).json({ message: "Postad not found" });
            
        }
        res.status(200).json(post_by_id);

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const deletepost = async(req, res) => {
    const {id} = req.params;
    const deleted_by = req.query.deleted_by;
    try {
        const delete_post = await PostAd.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!delete_post) {
            return res.status(404).json({ message: "Postad not found" });
        }
        res.status(200).json({message: 'Postad soft-deleted successfully', post: delete_post});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const update_post = async (req, res) => {
    console.log('req.body:', req.body);
    const { id } = req.body;
    const { updated_by } = req.params || {};
  
    console.log('id:', id);
    if(!id){
        return res.status(400).json({message: 'id is required'});
    }

    try {
      const post = await PostAd.findById(id);
      if(!post){
        return res.status(404).json({message: 'Postad not found'});
      }
      const updatePost = await PostAd.findByIdAndUpdate(
        id,
        {
            ...req.body,
            updated_at: new Date(),
            updated_by: updated_by || null
        },
        { new: true, runValidators: true }         
      );
  
      if (!updatePost) {
        return res.status(404).json({ message: 'Postad not found' });             
      }

      // Handle image replacement
      if (req.file) {
        // Delete old images for this post
        console.log("Deleting existing images for postAd id:" + id)
        await Image.deleteMany({ entity_id: id, entity_type: 'post_ad' });
        // Save new image
        console.log("Saving Image")
        const imageFile = req.file;
        const createdImage = await Image.create({
          entity_id: id,
          entity_type: 'post_ad',
          image_blob: imageFile.buffer,
          image_blob_type: imageFile.mimetype,
          created_by: updatePost.updated_by || null
        });
        console.log("Image Created")
        console.log(createdImage)
      }

      res.json({message: "Postad updated successfully", post: updatePost});
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

export const get_by_category = async (req, res) => {
    const { category } = req.params;
    try {
        const posts = await PostAd.where({ category:category ,deleted_at:null}).lean();
        // console.log(posts);
        // console.log(category);
        if (!posts || posts.length === 0) {
            return res.status(404).json({ message: 'No posts found for this category' });
        }
        // For each post, fetch its images
        const postsWithImages = await Promise.all(posts.map(async (post) => {
            const images = await Image.find({ entity_id: post._id.toString(), entity_type: 'post_ad' });
            return { ...post, images };
        }));
        res.status(200).json(postsWithImages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_latest_four = async (req, res) => {
    try {
        const posts = await PostAd.find().sort({ created_at: -1 }).limit(4).where({deleted_at:null}).lean();
        if (!posts || posts.length === 0) {
            return res.status(200).json({});
        }
        // For each post, fetch its images
        const postsWithImages = await Promise.all(posts.map(async (post) => {
            const images = await Image.find({ entity_id: post._id.toString(), entity_type: 'post_ad' });
            return { ...post, images };
        }));
        res.status(200).json(postsWithImages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};