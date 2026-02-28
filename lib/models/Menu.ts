import mongoose from 'mongoose';

const MenuSchema = new mongoose.Schema({
  restaurantName: { type: String, required: true },
  slug: { type: String, unique: true },
  logo: String,
  location: String,
  openingDays: String,
  openingHours: String,
  phone: String,
  template: { type: String, default: 'classic' },
  // 🚀 التعديل الجذري: تعريف الألوان صراحة عشان المونجو يحفظهم
  theme: {
    primary: { type: String, default: '#2563eb' },
    light: { type: String, default: '#eff6ff' }
  },
  categories: [{
    title: String,
    items: [{
      name: String,
      price: Number,
      description: String,
      image: String,
      tags: [String]
    }]
  }]
}, { timestamps: true });

export default mongoose.models.Menu || mongoose.model('Menu', MenuSchema);