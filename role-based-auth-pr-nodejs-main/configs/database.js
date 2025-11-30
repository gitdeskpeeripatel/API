const { default: mongoose } = require('mongoose');
const dotenv = require('./configs');

const database = mongoose
  .connect(dotenv.mongo_url)
  .then(() => console.log('database connected successfully'))
  .catch(err => console.error(err.message));

module.exports = database