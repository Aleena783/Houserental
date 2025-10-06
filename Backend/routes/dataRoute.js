// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels"); // adjust path to your model

// // CREATE a new house
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       id: req.body.id,
//       category: req.body.name,
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       rating: req.body.rating,
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET all houses
// router.get("/", async (req, res) => {
//   try {
//     const allData = await Data.find();
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET single house by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // UPDATE house by ID
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true } // return the updated document
//     );
//     if (!updatedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // DELETE house by ID
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels"); // adjust path to your model

// // CREATE a new house
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       id: req.body.id,
//       category: req.body.category, // fixed: should be category, not name
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       rating: req.body.rating,
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET all houses
// router.get("/", async (req, res) => {
//   try {
//     const allData = await Data.find();
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // SEARCH houses by category or location
// router.get("/search/:key", async (req, res) => {
//   try {
//     const key = req.params.key;
//     const results = await Data.find({
//       $or: [
//         { category: { $regex: key, $options: "i" } }, // case-insensitive search
//         { location: { $regex: key, $options: "i" } },
//       ],
//     });

//     if (results.length === 0) {
//       return res.status(404).json({ message: "No results found" });
//     }

//     res.status(200).json(results);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET single house by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // UPDATE house by ID
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true } // return the updated document
//     );
//     if (!updatedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // DELETE house by ID
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;





// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels"); // adjust path to your model

// // CREATE a new house
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       id: req.body.id,
//       category: req.body.category,
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       rating: req.body.rating,
//       ownerinfo: req.body.ownerinfo, // ✅ NEW FIELD
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ✅ GET all houses
// router.get("/", async (req, res) => {
//   try {
//     const allData = await Data.find();
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ✅ SEARCH houses by category or location
// router.get("/search/:key", async (req, res) => {
//   try {
//     const key = req.params.key;
//     const results = await Data.find({
//       $or: [
//         { category: { $regex: key, $options: "i" } },
//         { location: { $regex: key, $options: "i" } },
//       ],
//     });

//     res.status(200).json(results);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET single house by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // UPDATE house by ID
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     if (!updatedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // DELETE house by ID
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData) return res.status(404).json({ message: "Data not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels"); // ✅ import model

// // ---------------- CREATE ----------------
// // Add a new house
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       id: req.body.id,
//       category: req.body.category,
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       rating: req.body.rating,
//       ownerinfo: req.body.ownerinfo,
//       status: "available", // ✅ default available
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- READ ----------------
// // Get all houses
// router.get("/", async (req, res) => {
//   try {
//     const allData = await Data.find();
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Search houses by category or location
// router.get("/search/:key", async (req, res) => {
//   try {
//     const key = req.params.key;
//     const results = await Data.find({
//       $or: [
//         { category: { $regex: key, $options: "i" } },
//         { location: { $regex: key, $options: "i" } },
//       ],
//     });

//     res.status(200).json(results);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get single house by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "House not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- UPDATE ----------------
// // Update house details by ID
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     if (!updatedData) return res.status(404).json({ message: "House not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Mark a house as booked
// router.put("/:id/book", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     if (house.status === "booked") {
//       return res.status(400).json({ message: "House already booked" });
//     }

//     house.status = "booked";
//     await house.save();

//     res.status(200).json({ message: "House booked successfully", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Mark a house as available again (if needed)
// router.put("/:id/available", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     house.status = "available";
//     await house.save();

//     res.status(200).json({ message: "House is now available again", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- DELETE ----------------
// // Delete house by ID
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData) return res.status(404).json({ message: "House not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels");

// // ---------------- CREATE ----------------
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       id: req.body.id,
//       category: req.body.category,
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       rating: req.body.rating,
//       ownerinfo: req.body.ownerinfo,
//       status: "available", // ✅ default available
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- READ ----------------
// router.get("/", async (req, res) => {
//   try {
//     // ✅ sort newest first for cleaner UI and always include status
//     const allData = await Data.find().sort({ createdAt: -1 });
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Search houses by category or location
// router.get("/search/:key", async (req, res) => {
//   try {
//     const key = req.params.key;
//     const results = await Data.find({
//       $or: [
//         { category: { $regex: key, $options: "i" } },
//         { location: { $regex: key, $options: "i" } },
//       ],
//     });
//     res.status(200).json(results);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get single house by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "House not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- UPDATE ----------------
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     if (!updatedData)
//       return res.status(404).json({ message: "House not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ✅ Mark a house as booked (used after successful payment)
// router.put("/:id/book", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     if (house.status === "booked") {
//       return res.status(400).json({ message: "House already booked" });
//     }

//     house.status = "booked";
//     await house.save();

//     res.status(200).json({ message: "House booked successfully", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ✅ Mark a house as available again (if payment failed)
// router.put("/:id/available", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     house.status = "available";
//     await house.save();

//     res.status(200).json({ message: "House is now available again", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- DELETE ----------------
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData)
//       return res.status(404).json({ message: "House not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

/////////////////////////////////////////////////////////////////////////////////////


// const express = require("express");
// const router = express.Router();
// const Data = require("../models/dataModels");

// // ---------------- CREATE ----------------
// router.post("/add", async (req, res) => {
//   try {
//     const newData = new Data({
//       category: req.body.category,
//       image: req.body.image,
//       description: req.body.description,
//       rent: req.body.rent,
//       location: req.body.location,
//       mapLink: req.body.mapLink || "", // ✅ Optional map link
//       rating: req.body.rating,
//       ownerinfo: req.body.ownerinfo,
//       status: "available",
//     });

//     const savedData = await newData.save();
//     res.status(201).json(savedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- READ ALL ----------------
// router.get("/", async (req, res) => {
//   try {
//     const allData = await Data.find().sort({ createdAt: -1 });
//     res.status(200).json(allData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- SEARCH ----------------
// router.get("/search/:key", async (req, res) => {
//   try {
//     const key = req.params.key;
//     const results = await Data.find({
//       $or: [
//         { category: { $regex: key, $options: "i" } },
//         { location: { $regex: key, $options: "i" } },
//       ],
//     });
//     res.status(200).json(results);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- GET SINGLE HOUSE ----------------
// router.get("/:id", async (req, res) => {
//   try {
//     const data = await Data.findById(req.params.id);
//     if (!data) return res.status(404).json({ message: "House not found" });
//     res.status(200).json(data);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- UPDATE ----------------
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedData = await Data.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     if (!updatedData)
//       return res.status(404).json({ message: "House not found" });
//     res.status(200).json(updatedData);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- BOOK HOUSE ----------------
// router.put("/:id/book", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     if (house.status === "booked") {
//       return res.status(400).json({ message: "House already booked" });
//     }

//     house.status = "booked";
//     await house.save();

//     res.status(200).json({ message: "House booked successfully", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- MAKE AVAILABLE AGAIN ----------------
// router.put("/:id/available", async (req, res) => {
//   try {
//     const house = await Data.findById(req.params.id);
//     if (!house) return res.status(404).json({ message: "House not found" });

//     house.status = "available";
//     await house.save();

//     res.status(200).json({ message: "House is now available again", house });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ---------------- DELETE ----------------
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedData = await Data.findByIdAndDelete(req.params.id);
//     if (!deletedData)
//       return res.status(404).json({ message: "House not found" });
//     res.status(200).json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;
//////////////////////////////////////////////////////////////////////////// routes/dataRoutes.js
const express = require("express");
const router = express.Router();
const Data = require("../models/dataModels");

// ---------------- ADD NEW HOUSE ----------------
// router.post("/add", async (req, res) => {
//   try {
//     const {
//       category,
//       image,
//       description,
//       rent,
//       location,
//       mapLink,
//       rating,
//       ownerinfo,
//     } = req.body;

//     if (!category || !image || !description || !rent || !location || !ownerinfo) {
//       return res.status(400).json({ message: "All required fields must be filled" });
//     }

//     const newData = new Data({
//       category,
//       image,
//       description,
//       rent,
//       location,
//       mapLink: mapLink || "",
//       rating: rating || 0,
//       ownerinfo,
//       status: "available",
//     });

//     const savedData = await newData.save();
//     res.status(201).json({ success: true, message: "House added successfully", data: savedData });
//   } catch (err) {
//     console.error("Add House Error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });
// routes/dataRoutes.js
router.post("/add", async (req, res) => {
  try {
    const {
      category,
      image,
      description,
      rent,
      location,
      mapLink,
      rating,
      ownerinfo, // <-- frontend field
    } = req.body;

    // ✅ Validate required fields
    if (!category || !image || !description || !rent || !location || !ownerinfo) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // ✅ Create new document
    const newData = new Data({
      category,
      image,
      description,
      rent,
      location,
      mapLink: mapLink || "",
      rating: rating || 0,
      ownerinfo: ownerinfo, // ✅ store phone number string
      status: "available",
    });

    // ✅ Save to MongoDB
    const savedData = await newData.save();

    res.status(201).json({
      success: true,
      message: "House added successfully",
      data: savedData,
    });
  } catch (err) {
    console.error("Add House Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// ---------------- GET ALL HOUSES ----------------
router.get("/", async (req, res) => {
  try {
    const allData = await Data.find().sort({ createdAt: -1 });
    res.status(200).json(allData);
  } catch (err) {
    console.error("Get Houses Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- SEARCH HOUSES ----------------
router.get("/search/:key", async (req, res) => {
  try {
    const key = req.params.key;
    const results = await Data.find({
      $or: [
        { category: { $regex: key, $options: "i" } },
        { location: { $regex: key, $options: "i" } },
      ],
    });
    res.status(200).json(results);
  } catch (err) {
    console.error("Search Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- GET SINGLE HOUSE ----------------
router.get("/:id", async (req, res) => {
  try {
    const data = await Data.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "House not found" });
    res.status(200).json(data);
  } catch (err) {
    console.error("Get Single House Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- UPDATE HOUSE DETAILS ----------------
router.put("/:id", async (req, res) => {
  try {
    const updatedData = await Data.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedData)
      return res.status(404).json({ message: "House not found" });
    res.status(200).json({
      success: true,
      message: "House details updated successfully",
      data: updatedData,
    });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- MARK HOUSE AS BOOKED ----------------
router.put("/:id/book", async (req, res) => {
  try {
    const house = await Data.findById(req.params.id);
    if (!house) return res.status(404).json({ message: "House not found" });

    if (house.status === "booked") {
      return res.status(400).json({ message: "House already booked" });
    }

    house.status = "booked";
    await house.save();

    res.status(200).json({ success: true, message: "House booked successfully", house });
  } catch (err) {
    console.error("Book House Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- MARK HOUSE AS AVAILABLE ----------------
router.put("/:id/available", async (req, res) => {
  try {
    const house = await Data.findById(req.params.id);
    if (!house) return res.status(404).json({ message: "House not found" });

    house.status = "available";
    await house.save();

    res.status(200).json({ success: true, message: "House is now available again", house });
  } catch (err) {
    console.error("Available House Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- DELETE HOUSE ----------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedData = await Data.findByIdAndDelete(req.params.id);
    if (!deletedData)
      return res.status(404).json({ message: "House not found" });
    res.status(200).json({ success: true, message: "House deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
