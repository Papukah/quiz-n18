const mongoose = require('mongoose');
const string_decoder = require("node:string_decoder");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    slug:{
        type: String,
        unique: true,
    },
    description: String,
}, {
    timestamps: true
});
categorySchema.pre('save', async function(next) {
    try {
        this.slug = this.name.trim().toLowerCase().replace(" ", "-");
        next();
    } catch (err) {
        next(err);
    }
});

const Category = mongoose.model('Category', userSchema);
module.exports = mongoose.model('User', categorySchema);
