import mongoose from 'mongoose';

const jobRequirementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  requiredSkills: {
    type: [String],
    required: true,
  },
  preferredSkills: {
    type: [String],
    default: [],
  },
  minExperience: {
    type: Number,
    required: true,
  },
}, { timestamps: true });

const JobRequirement = mongoose.model('JobRequirement', jobRequirementSchema);

export default JobRequirement;
