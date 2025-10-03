import express from "express";
import router from "./routes/uploadRoutes.js";

const app = express()
app.use("/api", router)

// Static file agar bisa di akses
app.use("/uploads", express.static("uploads"))

// Error message file to large
  app.use((err,req, res, next) => {
    if(err.code === "LIMIT_FILE_SIZE"){
      return res.status(400).json({pesan : 'Ukuran terlalu Besar, max 2mb!!!'})
    }
    res.status(500).json({pesan : "Terjadi ERROR", error : err.message})
  })

const port = 450
app.listen(port, () => console.log("Server Hashi desu"))