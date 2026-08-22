const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

class MockUserStore {
  constructor() {
    this.users = [];
    this.idCounter = 1;
  }

  reset() {
    this.users = [];
    this.idCounter = 1;
  }

  _wrap(doc) {
    if (!doc) return null;
    const self = this;
    
    // Maintain direct reference to object in users array
    const userDoc = { ...doc };

    // Virtuals
    Object.defineProperty(userDoc, 'isAdmin', {
      get: function () {
        return this.role === 'ADMIN' ? 1 : 0;
      },
      enumerable: true
    });

    Object.defineProperty(userDoc, 'password', {
      get: function () {
        return this.passwordHash;
      },
      set: function (val) {
        this.passwordHash = val;
      },
      enumerable: true
    });

    userDoc.toAuthJSON = function () {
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

    userDoc.save = async function () {
      const idx = self.users.findIndex((u) => u._id.toString() === this._id.toString());
      if (idx !== -1) {
        self.users[idx] = {
          _id: this._id,
          employeeId: this.employeeId,
          email: this.email,
          passwordHash: this.passwordHash,
          role: this.role,
          status: this.status,
          emailVerified: this.emailVerified,
          verificationToken: this.verificationToken,
          verificationTokenExpires: this.verificationTokenExpires,
          refreshToken: this.refreshToken,
          username: this.username,
          createdAt: this.createdAt,
          updatedAt: new Date()
        };
      }
      return this;
    };

    return userDoc;
  }

  async create(userData) {
    const id = (this.idCounter++).toString().padStart(24, '0');
    const now = new Date();
    const newUser = {
      _id: id,
      employeeId: userData.employeeId,
      email: userData.email,
      passwordHash: userData.passwordHash,
      role: userData.role || 'EMPLOYEE',
      status: userData.status || 'ACTIVE',
      emailVerified: userData.emailVerified || false,
      verificationToken: userData.verificationToken || null,
      verificationTokenExpires: userData.verificationTokenExpires || null,
      refreshToken: userData.refreshToken || null,
      username: userData.username || userData.employeeId,
      createdAt: now,
      updatedAt: now
    };

    this.users.push(newUser);
    return this._wrap(newUser);
  }

  async findOne(query) {
    const user = this.users.find((u) => {
      for (const [key, value] of Object.entries(query)) {
        if (key === '_id' && u._id.toString() !== value.toString()) return false;
        if (key !== '_id' && u[key] !== value) return false;
      }
      return true;
    });

    return this._wrap(user);
  }

  async findById(id) {
    return this.findOne({ _id: id });
  }

  async countDocuments(query = {}) {
    return this.users.filter((u) => {
      for (const [key, value] of Object.entries(query)) {
        if (u[key] !== value) return false;
      }
      return true;
    }).length;
  }

  async findByIdAndUpdate(id, update) {
    const idx = this.users.findIndex((u) => u._id.toString() === id.toString());
    if (idx === -1) return null;
    Object.assign(this.users[idx], update);
    this.users[idx].updatedAt = new Date();
    return this._wrap(this.users[idx]);
  }

  async findOneAndUpdate(query, update) {
    const idx = this.users.findIndex((u) => {
      for (const [key, value] of Object.entries(query)) {
        if (key === '_id' && u._id.toString() !== value.toString()) return false;
        if (key !== '_id' && u[key] !== value) return false;
      }
      return true;
    });
    if (idx === -1) return null;
    Object.assign(this.users[idx], update);
    this.users[idx].updatedAt = new Date();
    return this._wrap(this.users[idx]);
  }
}

module.exports = new MockUserStore();
