const buildUsers = (departments) => {
  const [eng, mkt, hr] = departments;

  return [
    { name: "Alice",   email: "alice@mail.com",   role: "admin",    departmentId: eng._id, salary: 90000, createdAt: new Date("2024-01-15") },
    { name: "Bob",     email: "bob@mail.com",     role: "manager",  departmentId: eng._id, salary: 70000, createdAt: new Date("2024-03-10") },
    { name: "Charlie", email: "charlie@mail.com", role: "employee", departmentId: mkt._id, salary: 45000, createdAt: new Date("2024-03-22") },
    { name: "Diana",   email: "diana@mail.com",   role: "employee", departmentId: mkt._id, salary: 48000, createdAt: new Date("2024-05-01") },
    { name: "Evan",    email: "evan@mail.com",    role: "employee", departmentId: hr._id,  salary: 40000, createdAt: new Date("2024-06-15") },
    { name: "Fiona",   email: "fiona@mail.com",   role: "manager",  departmentId: hr._id,  salary: 60000, createdAt: new Date("2024-07-20") },
    { name: "George",  email: "george@mail.com",  role: "employee", departmentId: eng._id, salary: 55000, createdAt: new Date("2024-08-05") },
    { name: "Hannah",  email: "hannah@mail.com",  role: "employee", departmentId: mkt._id, salary: 43000, createdAt: new Date("2024-09-11") },
  ];
};

module.exports = buildUsers;