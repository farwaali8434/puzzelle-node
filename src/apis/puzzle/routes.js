const express = require("express");
const isAuth = require("../../middleware/isAuth");
const router = express.Router();
const {
	createPuzzle,
	getPuzzleById,
	getAllPuzzles,
	editPuzzle,
	softDeletePuzzle,
	uploadPuzzleImage,
} = require("./controllers");
const { createPuzzleSchema, editPuzzleSchema } = require("./validation");
const validate = require("../../middleware/validate");
const multer = require("multer");
const upload = multer({ dest: "temp/" });

router.post("/", isAuth, validate(createPuzzleSchema), createPuzzle);
router.get("/:id", getPuzzleById);
router.get("/", getAllPuzzles);
router.put("/:id", isAuth, validate(editPuzzleSchema), editPuzzle);
router.patch("/:id", isAuth, softDeletePuzzle);
router.post("/upload-image", isAuth, upload.single("image"), uploadPuzzleImage);

module.exports = router;