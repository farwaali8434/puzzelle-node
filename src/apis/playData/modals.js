const { playDataSchema } = require("./schema");
const { TABLE_NAME } = require("./constants.js");
const mongoose = require("mongoose");

const PlayDataModal = mongoose.model("PlayData", playDataSchema, TABLE_NAME);

module.exports = PlayDataModal;

