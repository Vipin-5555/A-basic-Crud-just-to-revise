const mongoose = require('mongoose');
mongoose.connect(`mongodb://127.0.0.1:27017/myProject`);

const userSchema = mongoose.Schema({
    no:Number,
    name:String,
    gender:String
})

const userModel = mongoose.model("user",userSchema);

module.exports = userModel;