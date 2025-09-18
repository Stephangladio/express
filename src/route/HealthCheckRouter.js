const { Router } = require("express");

const router = Router();

router.route("/").get((req, res) => {
    res.status(200).json({ message: "Server is healthy!" });
});

module.exports = router;