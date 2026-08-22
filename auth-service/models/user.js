const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['EMPLOYEE', 'HR', 'ADMIN'],
      default: 'EMPLOYEE',
      required: true
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'PENDING_VERIFICATION', 'SUSPENDED'],
      default: 'ACTIVE'
    },
    emailVerified: {
      type: Boolean,
      default: false
    },
    verificationToken: {
      type: String,
      default: null
    },
    verificationTokenExpires: {
      type: Date,
      default: null
    },
    refreshToken: {
      type: String,
      default: null
    },
    username: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        delete ret.passwordHash;
        delete ret.verificationToken;
        delete ret.verificationTokenExpires;
        delete ret.refreshToken;
        delete ret.__v;
        ret.userId = ret._id.toString();
        ret.id = ret._id.toString();
        return ret;
      }
    }
  }
);

// Legacy compatibility virtual for isAdmin (1 for ADMIN, 0 for others)
userSchema.virtual('isAdmin').get(function () {
  return this.role === 'ADMIN' ? 1 : 0;
});

// Legacy compatibility virtual for password -> passwordHash
userSchema.virtual('password')
  .get(function () {
    return this.passwordHash;
  })
  .set(function (val) {
    this.passwordHash = val;
  });

// Method to return clean auth user JSON
userSchema.methods.toAuthJSON = function () {
  return {
    userId: this._id.toString(),
    id: this._id.toString(),
    employeeId: this.employeeId,
    email: this.email,
    role: this.role,
    status: this.status,
    emailVerified: this.emailVerified,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
};

module.exports = mongoose.model('User', userSchema);
