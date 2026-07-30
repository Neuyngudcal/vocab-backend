const vocabModel = require('../models/vocabModels')

// HTTP STATUS CODES
// 200 - OK
// 201 - Created
// 404 - Not Found
// 500 - Internal Server Error

// CREATE - POST
const createVocab = async (req, res) => {
  try {
    const newVocab = req.body
    await vocabModel.create(newVocab)
    res.status(201).json({ message: "Add new vocab succeed !" })
  } catch (err) {
    res.status(500).send(err)
  }
}

// READ ALL VOCABS - GET
const viewAllVocabs = async (req, res) => {
  try {
    const vocabs = await vocabModel.find({})
    res.status(200).send(vocabs)
  } catch (err) {
    res.status(500).send(err)
  }
}

// VIEW VOCAB BY ID - GET
const viewVocabById = async (req, res) => {
  try {
    const id = req.params.id
    const result = await vocabModel.findById(id)
    if (!result) {
      return res.status(404).json({ message: "Vocab not found !" })
    }
    res.status(200).send(result)
  } catch (err) {
    res.status(500).send(err)
  }
}

// UPDATE VOCAB BY ID - PUT
const updateVocabById = async (req, res) => {
  try {
    const id = req.params.id
    const updatedVocab = req.body
    const result = await vocabModel.findByIdAndUpdate(id, updatedVocab)
    if (!result) {
      return res.status(404).json({ message: "Vocab not found to update !" })
    }
    
    res.status(200).json({ message: "Update vocab succeed !" })
  } catch (err) {
    res.status(500).send(err)
  }
}

// DELETE ALL VOCABS - DELETE
const deleteAllVocabs = async (req, res) => {
  try {
    await vocabModel.deleteMany()
    res.status(200).json({ message: "Delete all vocab succeed !" })
  } catch (err) {
    res.status(500).send(err)
  }
}

// DELETE VOCAB BY ID - DELETE
const deleteVocabById = async (req, res) => {
  try {
    const id = req.params.id
    const result = await vocabModel.findByIdAndDelete(id)
    if (!result) {
      return res.status(404).json({ message: "Vocab not found to delete !" })
    }
    res.status(200).json({ message: "Delete vocab succeed !" })
  } catch (err) {
    res.status(500).send(err)
  }
}

module.exports = {
  createVocab, viewAllVocabs, viewVocabById,
  updateVocabById, deleteAllVocabs, deleteVocabById
}