export const uploadSingleFile = (req, res) => {
  if(!req.file) return res.status(400).json({pesan : "tidak ada file terUpload"})
    try {
  res.json({
    pesan : "File Berhasil di Upload",
    file : req.file
    })
  } catch (error) {
    res.status(500).json({pesan : "Upload Gagal", error : error.message })
  }
}

export const uploadMultipleFiles = (req, res) => {
  if(!req.file) return res.status(400).json({pesan : "tidak ada file terUpload"})
  try {
    res.json({
      pesan : "Beberapa file Berhasil di Upload",
      files : req.files
    })
  } catch (error) {
    res.status(500).json({
      pesan : "Upload Gagal",
      error : error.message
    })
  }
}