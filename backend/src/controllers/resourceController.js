const Resource = require('../models/Resource');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getResources = async (req, res) => {
  try {
    const { courseCode, type } = req.query;

    let list = [];
    if (getIsConnected()) {
      const query = {};
      if (courseCode) query.courseCode = courseCode.toUpperCase();
      if (type) query.type = type;
      list = await Resource.find(query).sort({ createdAt: -1 }).lean();
    } else {
      list = inMemoryStore.resources.filter(r => {
        if (courseCode && r.courseCode !== courseCode.toUpperCase()) return false;
        if (type && r.type !== type) return false;
        return true;
      });
    }

    return res.json({ resources: list });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving learning resources.' });
  }
};

const createResource = async (req, res) => {
  try {
    const {
      courseCode,
      chapterSegment,
      topicTitle,
      title,
      type = 'video',
      url,
      source = 'YouTube',
      duration = '15 mins',
      description = ''
    } = req.body;

    if (!courseCode || !title || !url) {
      return res.status(400).json({ message: 'Course code, resource title, and URL are required.' });
    }

    const resourceData = {
      courseCode: courseCode.toUpperCase(),
      chapterSegment: chapterSegment || '',
      topicTitle: topicTitle || 'General Course Reference',
      title,
      type,
      url,
      source,
      duration,
      description
    };

    let createdResource = null;
    if (getIsConnected()) {
      createdResource = await Resource.create(resourceData);
    } else {
      createdResource = {
        _id: `res-${Date.now()}`,
        ...resourceData,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      inMemoryStore.resources.unshift(createdResource);
    }

    return res.status(201).json({
      message: 'Resource created successfully.',
      resource: createdResource
    });
  } catch (err) {
    console.error('Error creating resource:', err);
    return res.status(500).json({ message: 'Failed to create resource.', error: err.message });
  }
};

const deleteResource = async (req, res) => {
  try {
    const { id } = req.params;

    if (getIsConnected()) {
      await Resource.findByIdAndDelete(id);
    } else {
      inMemoryStore.resources = inMemoryStore.resources.filter(r => r._id?.toString() !== id);
    }

    return res.json({ message: 'Resource deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete resource.' });
  }
};

const updateResource = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (getIsConnected()) {
      const updated = await Resource.findByIdAndUpdate(id, updateData, { new: true });
      return res.json({ message: 'Resource updated successfully.', resource: updated });
    } else {
      const idx = inMemoryStore.resources.findIndex(r => r._id?.toString() === id);
      if (idx !== -1) {
        inMemoryStore.resources[idx] = { ...inMemoryStore.resources[idx], ...updateData, updatedAt: new Date() };
        return res.json({ message: 'Resource updated successfully.', resource: inMemoryStore.resources[idx] });
      }
      return res.status(404).json({ message: 'Resource not found.' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update resource.' });
  }
};

module.exports = {
  getResources,
  createResource,
  deleteResource,
  updateResource
};
