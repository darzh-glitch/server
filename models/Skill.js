const mongoose = require('mongoose');

const ViewSchema = new mongoose.Schema({
  learner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  viewedAt: { type: Date, default: Date.now }
});

const SkillSchema = new mongoose.Schema({
  title: { type: String, required: true },
  domain: { type: String, required: true }, // e.g. business, programming, design
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filePath: { type: String, required: true }, // server path e.g. /uploads/...
  fileName: { type: String, required: true },
  contentType: { type: String },
  views: [ViewSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Skill', SkillSchema);
