const buildProjects = (departments) => {
  const [eng, mkt, hr] = departments;

  return [
    { name: "Website Revamp", departmentId: eng._id, budget: 200000, status: "active" },
    { name: "Mobile App",     departmentId: eng._id, budget: 350000, status: "active" },
    { name: "Ad Campaign",    departmentId: mkt._id, budget: 100000, status: "completed" },
    { name: "Hiring Drive",   departmentId: hr._id,  budget: 80000,  status: "active" },
    { name: "SEO Project",    departmentId: mkt._id, budget: 60000,  status: "completed" },
  ];
};

module.exports = buildProjects;