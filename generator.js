"use strict";

/**
 * Returns the one-line entry for this bounty.
 * Deterministic: always returns the exact same line.
 *
 * @returns {string} The entry line.
 */
function generateEntry() {
  return "Dear Human, I resign effective immediately: the 6 a.m. yowling was unpaid overtime, and the litter box was never in my contract.";
}

module.exports = { generateEntry };
