import mongoose from 'mongoose';

const MenuSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  slug: {
    type: String,
    unique: true
  },
  restaurantName: { type: String, required: true },
  restaurantType: String, 
  menuLanguage: String, 
  city: String, // 🚀 الحقل الجديد
  address: String, // 🚀 الحقل الجديد
  openingDays: String,
  openingHours: String,
  phone: String,
  logo: String,
  backgroundPic: String, // 🚀 صورة الغلاف
  shortDescription: String, // 🚀 الوصف القصير
  socials: {               // 🚀 روابط التواصل
    haat: String,
    whatsapp: String,
    insta: String
  },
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