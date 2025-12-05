const express = require('express');
const router = express.Router();
const { postABook, getAllBooks, getSingleBook, UpdateBook, deleteABook } = require('./book.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');

router.post("/create-book", verifyAdminToken, postABook);

router.get("/:id", getSingleBook);
router.get("/", getAllBooks);
router.get("", getAllBooks);

router.put("/edit/:id", verifyAdminToken, UpdateBook);
router.delete("/:id", verifyAdminToken, deleteABook);

module.exports = router;
