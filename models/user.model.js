import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { Schema } = mongoose;

// =========================
// 🔥 WORK EXPERIENCE
// =========================
const workExperienceSchema = new Schema(
  {
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    employmentType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship", "Freelance"],
      default: "Full-time",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    location: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { _id: true }
);

// =========================
// 🔥 EDUCATION
// =========================
const educationSchema = new Schema(
  {
    degree: {
      type: String,
      required: true,
      trim: true,
    },
    institution: {
      type: String,
      required: true,
      trim: true,
    },
    fieldOfStudy: {
      type: String,
      trim: true,
    },
    startYear: {
      type: Number,
    },
    endYear: {
      type: Number,
      default: null,
    },
    isOngoing: {
      type: Boolean,
      default: false,
    },
    grade: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { _id: true }
);

// =========================
// 🔥 USER SCHEMA
// =========================
const userSchema = new Schema(
  {
    role: {
      type: String,
      enum: ["admin", "candidate", "employer"],
      default: "candidate",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    phone: {
      type: String,
      trim: true,
    },

    bio: {
      type: String,
      trim: true,
      default: "",
    },

    // =========================
    // 🔥 SKILLS
    // =========================
    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    // =========================
    // 🔥 WORK EXPERIENCE
    // =========================
    workExperience: {
      type: [workExperienceSchema],
      default: [],
    },

    // =========================
    // 🔥 EDUCATION
    // =========================
    education: {
      type: [educationSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },

    lastLoginAt: {
      type: Date,
    },
    // 🔥 Personal Details
dob: {
  type: Date,
},

gender: {
  type: String,
},

category: {
  type: String,
},

location: {
  type: String,
},

// 🔥 Languages
languages: [
  {
    type: String,
    trim: true,
  },
],

// 🔥 Employment
employmentStatus: {
  type: String,
  enum: ["fresher", "experienced"],
},

// 🔥 Job Preferences
jobPreferences: {
  noticePeriod: String,
  jobType: [String],
  preferredLocations: [String],
},

// 🔥 Salary
expectedSalary: {
  amount: Number,
  currency: {
    type: String,
    default: "INR",
  },
},
  },
  {
    timestamps: true,
  }
);

// =========================
// 🔥 CLEAN INVALID DATA
// =========================
userSchema.pre("save", function (next) {
  if (this.workExperience) {
    this.workExperience = this.workExperience.filter(
      (exp) => exp.company && exp.jobTitle
    );
  }

  if (this.education) {
    this.education = this.education.filter(
      (edu) => edu.degree && edu.institution
    );
  }

  next();
});

// =========================
// 🔐 PASSWORD HASH
// =========================
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// =========================
// 🔐 COMPARE PASSWORD
// =========================
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;