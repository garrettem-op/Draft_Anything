'use strict';
/* Shared constructors for disposition records. Not a data module (skipped by the loader). */
const d = (decision, why, src) => ({ decision, why, src });
const open = (why, disputed, needed, src = []) => ({ decision: 'unresolved', why, disputed, needed, src });
const S = (url, locator) => ({ url, locator });
module.exports = { d, open, S };
