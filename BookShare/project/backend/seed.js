import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Temporary Model Definitions for Seeding
const Semester = mongoose.model(
  "Semester",
  new mongoose.Schema({
    name: String,
    display_order: Number
  })
);

const Subject = mongoose.model(
  "Subject",
  new mongoose.Schema({
    semesterId: String,
    name: String,
    code: String
  })
);

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected (Seed)");

    // Clear existing data
    await Semester.deleteMany({});
    await Subject.deleteMany({});

    // Create semesters
    const s1 = await Semester.create({
      name: "Semester 1",
      display_order: 1
    });

    const s2 = await Semester.create({
      name: "Semester 2",
      display_order: 2
    });

    // Create subjects
    await Subject.create([
      { semesterId: s1._id.toString(), name: "Mathematics I", code: "maths" },
      { semesterId: s1._id.toString(), name: "Physics", code: "physics" },
      { semesterId: s2._id.toString(), name: "Data Structures", code: "dsa" },
      { semesterId: s2._id.toString(), name: "DBMS", code: "dbms" }
    ]);

    console.log("✅ Mock Data Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  }
}

seedData();
