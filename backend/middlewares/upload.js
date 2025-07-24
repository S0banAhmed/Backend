// /middlewares/upload.js
import multer from 'multer';

const storage = multer.memoryStorage(); // Needed for req.file.buffer
const upload = multer({ storage });

export default upload;
