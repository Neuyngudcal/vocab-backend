const mongoose = require('mongoose')

//schema == table design/structure
// minLength: 1 (not empty), maxLength: 50 (enough for single words, phrases & short idioms, avoids UI breakage)

const vocabSchema =  mongoose.Schema({
  english : {
    type: String,
    required: "English word can not be empty",
    minLength: 1,
    maxLength: 50
  },

  german : {
    type: String,
    required:  "German word can not be empty",
    minLength: 1,
    maxLength: 50
  },
})

const vocabModel = mongoose.model("words", vocabSchema) //words : collection (table) name
module.exports = vocabModel