const fs = require('fs');
const path = require('path');

function isEisdir(err) {
  return err && (err.code === 'EISDIR' || err.errno === -4068 || (err.message && err.message.includes('EISDIR')));
}

function makeEinvalError(p) {
  const error = new Error(`EINVAL: invalid argument, readlink '${p}'`);
  error.code = 'EINVAL';
  error.errno = -4071;
  error.syscall = 'readlink';
  error.path = p;
  return error;
}

// 1. Sync
const origReadlinkSync = fs.readlinkSync;
if (origReadlinkSync) {
  fs.readlinkSync = function (p, options) {
    try {
      return origReadlinkSync.call(fs, p, options);
    } catch (err) {
      if (isEisdir(err)) {
        throw makeEinvalError(p);
      }
      throw err;
    }
  };
}

// 2. Callback
const origReadlink = fs.readlink;
if (origReadlink) {
  fs.readlink = function (p, ...args) {
    const callback = typeof args[args.length - 1] === 'function' ? args.pop() : null;
    const options = typeof args[0] !== 'function' ? args[0] : undefined;
    origReadlink.call(fs, p, options, (err, linkString) => {
      if (isEisdir(err)) {
        if (callback) return callback(makeEinvalError(p));
      }
      if (callback) callback(err, linkString);
    });
  };
}

// 3. Promises
if (fs.promises && fs.promises.readlink) {
  const origPromisesReadlink = fs.promises.readlink;
  fs.promises.readlink = async function (p, options) {
    try {
      return await origPromisesReadlink.call(fs.promises, p, options);
    } catch (err) {
      if (isEisdir(err)) {
        throw makeEinvalError(p);
      }
      throw err;
    }
  };
}
