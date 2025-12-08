const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');
const Page = require("../models/Page");

// 🟢 FIRST: count route (important)
router.get("/count", async (req, res) => {
  try {
    const total = await Page.countDocuments();
    res.json({ total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🟢 NORMAL ROUTES
router.get('/all', pageController.getAllPages);


router.post('/create', pageController.createPage);

router.put('/update/:id', pageController.updatePage);

router.delete('/delete/:id', pageController.deletePage);

// 🟢 ADD: get page by id (useful for admin UI) — keep before slug route
router.get('/id/:id', pageController.getPageById);

// 🟢 LAST: slug route (always last!)
router.get('/:slug', pageController.getPageBySlug);


module.exports = router;
