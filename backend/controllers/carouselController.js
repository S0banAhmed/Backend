import carousel from '../models/Carousel.js';
import Image from '../models/Image.js';
import upload from '../middlewares/upload.js';

export const create_carousel = async (req, res) => {
    const {       
        title,
        sub_title,        
        created_by
     } = req.body;

    try {
        const create_carousel = await carousel.create({
            title,
            sub_title, 
            created_by: created_by || null
        })

        // Handle image upload
        if (req.file) {
            const imageFile = req.file;
            await Image.create({
                entity_id: create_carousel._id,
                entity_type: 'carousel',
                image_blob: imageFile.buffer,
                image_blob_type: imageFile.mimetype,
                created_by: created_by || null
            });
        }

        if (create_carousel) {
            res.status(201).json({message: "carousel is added successfully", carousel: create_carousel});
        }else{
            res.status(400).json({message: "Failed to add carousel"});
        }

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const get_all = async(req, res) => {
    try {
        const all_carousel = await carousel.find();
        if (!all_carousel) {
            res.status(404).json({message: 'carousel not found'});
        }
        // For each carousel, fetch its images
        const carouselsWithImages = await Promise.all(all_carousel.map(async (item) => {
            const images = await Image.find({ entity_id: item._id.toString(), entity_type: 'carousel' });
            return { ...item.toObject(), images };
        }));
        res.json(carouselsWithImages);
        
    } catch (err) {
        res.status(500).json({message: err.message})
    }
}

export const get_by_id = async(req, res) => {
    const { id } = req.params;
    try {
        const carousel_by_id = await carousel.findById(id);
        if (!carousel_by_id) {
          return res.status(404).json({ message: "carousel not found" });
        }
        // Fetch images for this carousel
        const images = await Image.find({ entity_id: id, entity_type: 'carousel' });
        res.status(200).json({ ...carousel_by_id.toObject(), images });
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const deletecarousel = async(req, res) => {
    const {id} = req.params;
    const {deleted_by} = req.body;
    
    try {
        const delete_carousel = await carousel.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!delete_carousel) {
            return res.status(404).json({ message: "carousel not found" });
        }
        res.status(200).json({message: 'carousel soft-deleted successfully', carouselad:delete_carousel});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const update_carousel = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
  
    try {
      const updatecarousel = await carousel.findByIdAndUpdate(
        id,
        {
            ...req.body,
            updated_at: new Date(),
            updated_by: updated_by || null
        },
        { new: true, runValidators: true }         
      );
  
      if (!updatecarousel) {
        return res.status(404).json({ message: 'carousel not found' });             
      }

      // Handle image replacement
      if (req.file) {
        // Delete old images for this carousel
        await Image.deleteMany({ entity_id: id, entity_type: 'carousel' });
        // Save new image
        const imageFile = req.file;
        await Image.create({
          entity_id: id,
          entity_type: 'carousel',
          image_blob: imageFile.buffer,
          image_blob_type: imageFile.mimetype,
          created_by: updatecarousel.updated_by || null
        });
      }

      res.json(updatecarousel);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };