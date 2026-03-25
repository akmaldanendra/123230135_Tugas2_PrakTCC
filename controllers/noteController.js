const noteModel = require("../models/noteModels");

const getAllNotes = async (req, res) => {
  try {
    const notes = await noteModel.findAll();
    res.status(200).json({
      pesan: "Catatan berhasil ditarik bos!",
      data: notes,
    });
  } catch (error) {
    res.status(500).json({ pesan: "Waduh error narik data", error: error.message });
  }
};

const createNote = async (req, res) => {
  const { judul, isi } = req.body;
  try {
    const newNote = await noteModel.create({ judul, isi });
    res.status(201).json({
      pesan: "Catatan sukses ditambahin, BHAP!",
      data: newNote,
    });
  } catch (error) {
    res.status(400).json({ pesan: "Gagal nambahin cuy", error: error.message });
  }
};

const getNoteById = async (req, res) => {
  const { id } = req.params;
  try {
    const note = await noteModel.findById(id);
    if (!note) return res.status(404).json({ pesan: "Catatan kaga ketemu pak" });
    
    res.status(200).json({ data: note });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateNote = async (req, res) => {
  const { id } = req.params;
  const { judul, isi } = req.body;
  try {
    const note = await noteModel.findById(id);
    if (!note) return res.status(404).json({ pesan: "Catatan kaga ketemu pak" });

    const updatedNote = await noteModel.updateById(id, { judul, isi });
    res.status(200).json({ pesan: "Catatan berhasil di-edit ye!", data: updatedNote });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteNote = async (req, res) => {
  const { id } = req.params;
  try {
    const note = await noteModel.findById(id);
    if (!note) return res.status(404).json({ pesan: "Catatan kaga ketemu pak" });

    await noteModel.deleteById(id);
    res.status(200).json({ pesan: "Catatan udah lenyap, ZHANGG!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllNotes,
  createNote,
  getNoteById,
  updateNote,
  deleteNote,
};