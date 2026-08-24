const { playProgressSchema } = require("./schema");
const { TABLE_NAME } = require("./constants.js");
const mongoose = require("mongoose");

const PlayProgressModal = mongoose.model("PlayProgress", playProgressSchema, TABLE_NAME);

module.exports = PlayProgressModal;

