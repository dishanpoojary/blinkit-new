const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Usermodel = require("./models/User");


mongoose.connect("mongodb://localhost:27017/blinkit", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const migratePasswords = async () => {
  try {
    const users = await Usermodel.find();
    console.log(`Found ${users.length} users to migrate...`);

    for (let user of users) {
     
      if (!user.password.startsWith("$2")) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await Usermodel.findByIdAndUpdate(user._id, {
          password: hashedPassword,
        });
        console.log(`✓ Migrated password for: ${user.email}`);
      } else {
        console.log(`⊘ Already hashed: ${user.email}`);
      }
    }

    console.log("Migration complete!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Migration error:", err);
    mongoose.connection.close();
  }
};

migratePasswords();
