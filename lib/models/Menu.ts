import mongoose from 'mongoose';

const MenuSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 🚀 هون ضفنا الـ slug عشان Mongoose يتعرف عليه وما يمسحه
  slug: {
    type: String,
    unique: true
  },
  // 🚀 إضافة حقل الخصوصية (الافتراضي: مخفي)
  isPublic: {
    type: Boolean,
    default: false
  },
  restaurantName: { type: String, required: true },
  location: String,
  openingDays: String,
  openingHours: String,
  phone: String,
  logo: String,
  template: String,
  theme: {
    primary: String,
    light: String
  },
  categories: [{
    title: String,
    items: [{
      name: String,
      price: String,
      description: String,
      image: String
    }]
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Menu || mongoose.model('Menu', MenuSchema);