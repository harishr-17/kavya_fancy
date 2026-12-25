const fs = require('fs');
const path = require('path');

/**
 * Lightweight JSON-file persistence store with in-memory caching.
 * Each repository talks to this store so swapping to MongoDB/Mongoose
 * later only requires updating the repository implementations.
 */
class JsonStore {
  constructor(filePath, defaultData = []) {
    this.filePath = filePath;
    this.defaultData = defaultData;
    this.cache = null;
    this._ensureFile();
  }

  _ensureFile() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(this.defaultData, null, 2), 'utf-8');
    }
  }

  readAll() {
    if (this.cache === null) {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        this.cache = JSON.parse(raw);
      } catch (err) {
        console.error(`Failed to read JSON store ${this.filePath}:`, err.message);
        this.cache = Array.isArray(this.defaultData) ? [...this.defaultData] : { ...this.defaultData };
      }
    }
    return this.cache;
  }

  writeAll(data) {
    this.cache = data;
    const tempPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempPath, this.filePath);
    return this.cache;
  }

  reload() {
    this.cache = null;
    return this.readAll();
  }
}

module.exports = JsonStore;
