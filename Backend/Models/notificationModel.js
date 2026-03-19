const mongoose = require('mongoose');
const notificationSchema = require('../Schemas/notificationSchema');

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;
