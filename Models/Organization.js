const mongoose = require('mongoose');
const { Schema } = mongoose;

const organizationSchema = new Schema({
  moderator: {
    type: Schema.Types.ObjectId,
    ref: 'users', // references the 'users' collection
   default:null
  },
  members: [{ 
    type: Schema.Types.ObjectId,
    ref: 'users'
  }],
  requests: [{
    user: {
      type: Schema.Types.ObjectId,
      ref: 'users' // reference to the users collection
    },
    status: {
      type: String,
      default: 'pending'
    },
    date: {
      type: Date,
      default: Date.now
    }
  }]
  ,
  imgPath: {
    type: String,
    required: false
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: false
  },
  industry:{
    type:String,
    required:true
  }
}, {
  timestamps: true // optional: adds createdAt and updatedAt
});

module.exports = mongoose.model('organization', organizationSchema);
