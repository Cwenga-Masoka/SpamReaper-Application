/**
 * @typedef {Object} HistoryItem
 * @property {string} id  The Gmail email id.
 * @property {string} senderName
 * @property {string} senderAddress
 * @property {string} subject
 * @property {string} preview
 * @property {'deleted'|'kept'} action
 * @property {string} actionedOn  Date like 2026-11-23 (no time).
 * @property {number|null} daysUntilPermanent  Number for deleted emails, otherwise null.
 */