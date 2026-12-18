const mongoose = require('mongoose');
const StudySession = require('../models/StudySession');

const validateSession = (body) => {
  const { subject, topic, studyDate, duration, reminderTime } = body;
  if (!subject?.trim() || !topic?.trim() || !studyDate || !duration || !reminderTime) {
    return 'All session fields are required';
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(reminderTime)) {
    return 'Reminder time must use HH:mm format';
  }
  if (!Number.isFinite(Number(duration)) || Number(duration) <= 0) {
    return 'Duration must be greater than zero';
  }
  if (Number.isNaN(new Date(studyDate).getTime())) {
    return 'Study date is invalid';
  }
  return null;
};

exports.createSession = async (req, res) => {
  try {
    const validationError = validateSession(req.body);
    if (validationError) return res.status(400).json({ message: validationError });

    const session = await StudySession.create({
      subject: req.body.subject.trim(),
      topic: req.body.topic.trim(),
      studyDate: req.body.studyDate,
      duration: Number(req.body.duration),
      reminderTime: req.body.reminderTime,
      status: 'Pending',
      user: req.user._id,
    });
    res.status(201).json({ session });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    res.status(500).json({ message: 'Unable to create study session' });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({ user: req.user._id }).sort({
      studyDate: 1,
      reminderTime: 1,
    });
    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve study sessions' });
  }
};

exports.getSession = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }
    const session = await StudySession.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!session) return res.status(404).json({ message: 'Study session not found' });
    res.json({ session });
  } catch (error) {
    res.status(500).json({ message: 'Unable to retrieve study session' });
  }
};

exports.updateSession = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }
    const validationError = validateSession(req.body);
    if (validationError) return res.status(400).json({ message: validationError });

    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      {
        subject: req.body.subject.trim(),
        topic: req.body.topic.trim(),
        studyDate: req.body.studyDate,
        duration: Number(req.body.duration),
        reminderTime: req.body.reminderTime,
      },
      { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: 'Study session not found' });
    res.json({ session });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    res.status(500).json({ message: 'Unable to update study session' });
  }
};

exports.deleteSession = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }
    const session = await StudySession.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!session) return res.status(404).json({ message: 'Study session not found' });
    res.json({ message: 'Study session deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete study session' });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }
    if (!['Pending', 'Completed'].includes(req.body.status)) {
      return res.status(400).json({ message: 'Status must be Pending or Completed' });
    }

    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: 'Study session not found' });
    res.json({ session });
  } catch (error) {
    res.status(500).json({ message: 'Unable to update study session status' });
  }
};
