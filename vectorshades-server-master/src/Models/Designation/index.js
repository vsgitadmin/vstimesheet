const mongoose = require('mongoose')
const Schema = mongoose.Schema

const designationSchema = new Schema({
    name: { type: String, required: true, trim: true, unique: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})

const designationModel = mongoose.model('designation', designationSchema)

module.exports = { designationModel }
