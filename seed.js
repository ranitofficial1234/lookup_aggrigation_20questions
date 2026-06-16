require('dotenv').config()
const mongoose=require('mongoose')
const connectDB=require('./app/config/db')

const Department=require('./app/models/departmentSchema')
const User=require('./app/models/userSchema')
const Project=require('./app/models/projectSchema')
const Task=require('./app/models/taskSchema')

const departmentsData = require('./app/data/departements');
const buildUsers=require('./app/data/users')
const buildProjects=require('./app/data/projects')
const buildTasks=require('./app/data/tasks')

const runSeeder = async () => {
  await connectDB();

  await User.deleteMany();
  await Department.deleteMany();
  await Project.deleteMany();
  await Task.deleteMany();
  console.log("Old data cleared");

  const departments = await Department.insertMany(departmentsData);
  console.log( 'departments inserted');

  const users = await User.insertMany(buildUsers(departments));
  console.log('users inserted');

  const projects = await Project.insertMany(buildProjects(departments));
  console.log('projects inserted');

  const tasks = await Task.insertMany(buildTasks(users, projects));
  console.log('tasks inserted');

  console.log("Seeding complete");
  process.exit();
};

runSeeder();