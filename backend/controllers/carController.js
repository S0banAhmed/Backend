import carDetail from '../models/CarDetail.js';


export const create_car_details = async(req, res) => {
    const {
        car_name,
        car_description,
        car_features,
        created_by
    } = req.body;

    try{
        const add_car = await carDetail.create({
            car_name,
            car_description,
            car_features,
            created_by: created_by || null
        });

        if (add_car) {
            res.status(201).json({message: "Car is added successfully", car: add_car});
        }else{
            res.status(400).json({message: "Failed to add car details"})
        }

    }catch (err) {
        res.status(500).json({ message: err.message });

    };
}

export const get_all = async(req, res) => {
    try {
        const cars = await carDetail.find();
        res.status(200).json({cars});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const get_by_id =async(req, res) => {
    const { id } = req.params; 

    try {
        const car = await carDetail.findById(id);
    
        if (!car) {
          return res.status(404).json({ message: "Car not found" });
        }
    
        res.status(200).json(car);
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
}


export const delete_car_detail = async(req, res) => {
    const {id} = req.params;
    const {deleted_by} = req.body;
    try {
        const delete_car = await carDetail.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!delete_car) {
            return res.status(404).json({message: "Car not found"});
        }
        res.json({message: 'Car soft-deleted successfully', car: delete_car});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

export const update_car_details = async (req, res) => {
    const {id} = req.params;
    const {updated_by} = req.body;
    try {
        const update_car = await carDetail.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!update_car) {
            return res.status(404).json({message: "Car not found"});
        }
        res.json({message: "Car updated successfully", car: update_car});
    } catch (err) { 
        res.status(500).json({message: err.message});
    }
}