// models/Page.js
const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
name: { type: String, required: true },
slug: { type: String, required: true, unique: true },
title: { type: String },
}, { timestamps: true });

// Virtual for sections (so that populate works properly)
pageSchema.virtual('sections', {
ref: 'Section',
localField: '_id',
foreignField: 'pageId', // ensure Section model has pageId field
});

pageSchema.set('toJSON', { virtuals: true });
pageSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Page', pageSchema);