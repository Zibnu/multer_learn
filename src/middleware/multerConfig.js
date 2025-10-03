import multer from 'multer'
import path from 'path'

// Tempat menyimpa dan nama filenya
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")// menyimpan folder di uploads
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname))
  }
})

// Filter File 
const filterFile = (req, file, cb) => {
  const allowedTypes = /jpeg|png|jpg/;
  const extName = allowedTypes.test(path.extname(file.originalname).toLocaleLowerCase())
  const mimeType = allowedTypes.test(file.mimeType)

  if(extName && mimeType){
    cb(null, true)
  }else {
    cb(new Error("Hanya Boleh Upload File Gambar!"), false)
  }
}
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024},//maksimal 2 mb
  filterFile})

export default upload