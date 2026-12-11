const mongoose = require('mongoose');
const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const SALT_LENGTH_BYTES = 16;
const DERIVED_KEY_LENGTH_BYTES = 64;

function deriveKey(password, salt) {
    return scrypt(password, salt, DERIVED_KEY_LENGTH_BYTES);
}

async function hashPassword(password) {
    const salt = crypto.randomBytes(SALT_LENGTH_BYTES).toString('hex');
    const derivedKey = await deriveKey(password, salt);
    return `${salt}:${derivedKey.toString('hex')}`;
}

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Movie' }]
}, { timestamps: true });

userSchema.pre('save', async function (next) {
    if (!this.isModified('passwordHash')) return next();
    this.passwordHash = await hashPassword(this.passwordHash);
    next();
});

userSchema.methods.comparePassword = async function (password) {
    const [salt, storedKeyHex] = this.passwordHash.split(':');
    const storedKey = Buffer.from(storedKeyHex, 'hex');
    const candidateKey = await deriveKey(password, salt);
    if (storedKey.length !== candidateKey.length) return false;
    return crypto.timingSafeEqual(storedKey, candidateKey);
};

module.exports = mongoose.model('User', userSchema);
