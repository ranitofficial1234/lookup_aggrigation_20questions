const buildTasks = (users, projects) => {
  const [alice, bob, charlie, diana, evan, fiona, george] = users;
  const [web, app, ad, hire, seo] = projects;

  return [
    { title: "Design UI",           assignedTo: alice._id,   projectId: web._id,  status: "completed", hoursWorked: 20 },
    { title: "Build API",           assignedTo: bob._id,     projectId: web._id,  status: "completed", hoursWorked: 30 },
    { title: "Write tests",         assignedTo: george._id,  projectId: web._id,  status: "pending",   hoursWorked: 10 },
    { title: "App screens",         assignedTo: alice._id,   projectId: app._id,  status: "completed", hoursWorked: 25 },
    { title: "Backend logic",       assignedTo: bob._id,     projectId: app._id,  status: "pending",   hoursWorked: 40 },
    { title: "Run ads",             assignedTo: charlie._id, projectId: ad._id,   status: "completed", hoursWorked: 15 },
    { title: "Social media",        assignedTo: diana._id,   projectId: ad._id,   status: "completed", hoursWorked: 18 },
    { title: "Post campaign",       assignedTo: charlie._id, projectId: seo._id,  status: "completed", hoursWorked: 12 },
    { title: "Screen resumes",      assignedTo: evan._id,    projectId: hire._id, status: "pending",   hoursWorked: 22 },
    { title: "Conduct interviews",  assignedTo: fiona._id,   projectId: hire._id, status: "completed", hoursWorked: 28 },
    { title: "Onboarding docs",     assignedTo: evan._id,    projectId: hire._id, status: "completed", hoursWorked: 10 },
    { title: "SEO audit",           assignedTo: george._id,  projectId: seo._id,  status: "completed", hoursWorked: 14 },
    { title: "Keyword research",    assignedTo: alice._id,   projectId: seo._id,  status: "completed", hoursWorked: 8  },
  ];
};

module.exports = buildTasks;