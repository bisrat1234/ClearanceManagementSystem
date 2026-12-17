const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://nolawiyiradu_db_user:3z763q13oJeOMKXa@cluster0.0ww9fx8.mongodb.net/clearance_system';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher', 'approver', 'admin'], required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: String,
  program: String,
  studentId: String,
  approverType: String,
  status: { type: String, enum: ['active', 'blocked'], default: 'active' }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const initUsers = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const defaultUsers = [
      // ── Admin ──────────────────────────────────────────────────────
      {
        username: 'admin1',
        password: await bcrypt.hash('password', 10),
        role: 'admin',
        name: 'Admin User',
        email: 'admin1@dmu.edu.et',
        status: 'active'
      },

      // ── Student ────────────────────────────────────────────────────
      {
        username: 'student1',
        password: await bcrypt.hash('password', 10),
        role: 'student',
        name: 'John Doe',
        email: 'student1@dmu.edu.et',
        department: 'Computer Science',
        program: 'undergraduate-regular',
        studentId: 'DMU100001',
        status: 'active'
      },

      // ── Approvers ──────────────────────────────────────────────────
      {
        username: 'academic.advisor',
        password: await bcrypt.hash('advisor@123', 10),
        role: 'approver',
        name: 'Dr. Abebe Kebede',
        email: 'academic.advisor@dmu.edu.et',
        approverType: 'Academic Advisor',
        status: 'active'
      },
      {
        username: 'dept.head',
        password: await bcrypt.hash('depthead@123', 10),
        role: 'approver',
        name: 'Dr. Tigist Alemu',
        email: 'dept.head@dmu.edu.et',
        approverType: 'Department Head',
        status: 'active'
      },
      {
        username: 'library.a',
        password: await bcrypt.hash('librarya@123', 10),
        role: 'approver',
        name: 'Ato Yohannes Tadesse',
        email: 'library.a@dmu.edu.et',
        approverType: 'Library A',
        status: 'active'
      },
      {
        username: 'library.b',
        password: await bcrypt.hash('libraryb@123', 10),
        role: 'approver',
        name: 'W/ro Meron Haile',
        email: 'library.b@dmu.edu.et',
        approverType: 'Library B',
        status: 'active'
      },
      {
        username: 'library.c',
        password: await bcrypt.hash('libraryc@123', 10),
        role: 'approver',
        name: 'Ato Girma Worku',
        email: 'library.c@dmu.edu.et',
        approverType: 'Library C',
        status: 'active'
      },
      {
        username: 'pg.dean',
        password: await bcrypt.hash('pgdean@123', 10),
        role: 'approver',
        name: 'Prof. Almaz Desta',
        email: 'pg.dean@dmu.edu.et',
        approverType: 'Post Graduate Dean',
        status: 'active'
      },
      {
        username: 'dormitory',
        password: await bcrypt.hash('dormitory@123', 10),
        role: 'approver',
        name: 'Ato Bekele Negash',
        email: 'dormitory@dmu.edu.et',
        approverType: 'Dormitory',
        status: 'active'
      },
      {
        username: 'cafeteria',
        password: await bcrypt.hash('cafeteria@123', 10),
        role: 'approver',
        name: 'W/t Selamawit Tesfaye',
        email: 'cafeteria@dmu.edu.et',
        approverType: 'Cafeteria',
        status: 'active'
      },
      {
        username: 'registrar',
        password: await bcrypt.hash('registrar@123', 10),
        role: 'approver',
        name: 'Ato Dawit Mekonnen',
        email: 'registrar@dmu.edu.et',
        approverType: 'Registrar',
        status: 'active'
      }
    ];

    console.log('\n── Creating users ──────────────────────────────────');
    for (const userData of defaultUsers) {
      const existing = await User.findOne({ username: userData.username });
      if (!existing) {
        await User.create(userData);
        console.log(`✓ Created : ${userData.username} (${userData.approverType || userData.role})`);
      } else {
        console.log(`– Exists  : ${userData.username}`);
      }
    }

    console.log('\n── Login Credentials ───────────────────────────────');
    console.log('Role               Username           Password');
    console.log('─────────────────────────────────────────────────────');
    console.log('Admin              admin1             password');
    console.log('Student            student1           password');
    console.log('Academic Advisor   academic.advisor   advisor@123');
    console.log('Department Head    dept.head          depthead@123');
    console.log('Library A          library.a          librarya@123');
    console.log('Library B          library.b          libraryb@123');
    console.log('Library C          library.c          libraryc@123');
    console.log('Post Graduate Dean pg.dean            pgdean@123');
    console.log('Dormitory          dormitory          dormitory@123');
    console.log('Cafeteria          cafeteria          cafeteria@123');
    console.log('Registrar          registrar          registrar@123');
    console.log('─────────────────────────────────────────────────────');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

initUsers();
