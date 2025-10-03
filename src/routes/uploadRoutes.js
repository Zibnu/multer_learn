import express from 'express'
import upload from '../middleware/multerConfig.js'
import { uploadSingleFile, uploadMultipleFiles } from '../controlers/uploadControlers.js'

const router = express.Router()

// Upload 1 file
router.post("/upload/single", upload.single('myFile'), uploadSingleFile)

// Upload Banyak file
router.post("/upload/multiple", upload.array('myFiles', 5), uploadMultipleFiles)

export default router