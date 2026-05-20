const Notification = require("../Models/notificationModel");

const getNotifications = async (req, res) => {
    const notifications = await Notification.find({}).sort({ createdAt: -1 });
    res.json(notifications);
};

const createNotification = async (req, res) => {
    const notification = new Notification(req.body);
    const savedNotification = await notification.save();
    res.json(savedNotification);
};

const updateNotification = async (req, res) => {
    const updatedNotification = await Notification.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    if (!updatedNotification) {
        return res.status(404).json({ message: "Notification not found" });
    }
    res.json(updatedNotification);
};

const deleteNotification = async (req, res) => {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) {
        return res.status(404).json({ message: "Notification not found" });
    }
    res.json({ message: "Notification deleted successfully" });
};

module.exports = {
    getNotifications,
    createNotification,
    updateNotification,
    deleteNotification
};
