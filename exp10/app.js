/*
  FILE STRUCTURE:
  exp10/
  └── app.js

  INSTALLATION:
  cd "d:\TY\06 AWT\exp10"
  npm init -y
  npm install express sequelize mysql2

  DATABASE SETUP (MySQL):
  Run in MySQL Workbench / CLI:
  CREATE DATABASE company_db;

  HOW TO RUN:
  1. Update DB credentials in app.js (username, password, host).
  2. Start server:
     node app.js

  HOW TO TEST (in Postman):
  1. POST /api/employees
     Body (raw JSON): {"name":"Aarav Patil","department":"AI & DS","salary":65000}
     Expect: 201 Created with generated ID.
  2. GET /api/employees
     Expect: 200 OK with array of employee records.
  3. GET /api/employees/1
     Expect: 200 OK with single employee details.
  4. PUT /api/employees/1
     Body (raw JSON): {"salary":72000}
     Expect: 200 OK with updated salary.
  5. DELETE /api/employees/1
     Expect: 200 OK {"message":"Employee deleted"}.
*/

const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
app.use(express.json());

// Database connection
const sequelize = new Sequelize('college_db', 'root', 'Adarsh2211', {
  host: 'localhost',
  dialect: 'mysql'
});

// Employee Model
const Employee = sequelize.define('Employee', {
  name: { type: DataTypes.STRING, allowNull: false },
  department: { type: DataTypes.STRING },
  salary: { type: DataTypes.FLOAT }
});

// CREATE
app.post('/api/employees', async (req, res) => {
  const employee = await Employee.create(req.body);
  res.status(201).json(employee);
});

// READ ALL
app.get('/api/employees', async (req, res) => {
  const employees = await Employee.findAll();
  res.json(employees);
});

// READ ONE
app.get('/api/employees/:id', async (req, res) => {
  const employee = await Employee.findByPk(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Not found' });
  res.json(employee);
});

// UPDATE
app.put('/api/employees/:id', async (req, res) => {
  const employee = await Employee.findByPk(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Not found' });
  await employee.update(req.body);
  res.json(employee);
});

// DELETE
app.delete('/api/employees/:id', async (req, res) => {
  const employee = await Employee.findByPk(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Not found' });
  await employee.destroy();
  res.json({ message: 'Employee deleted' });
});

sequelize.sync().then(() => {
  app.listen(3000, () => console.log('Server running on port 3000'));
});
