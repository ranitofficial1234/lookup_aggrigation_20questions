const User = require("../models/userSchema");
const Task = require("../models/taskSchema");
const Project = require("../models/projectSchema");
const Department = require("../models/departmentSchema");

class AggregationController {
    //q1
    async getUsersWithDepartments(req, res) {
        try {
            const result = await User.aggregate([
                {
                    $lookup: {
                        from: "departments",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "department"
                    }
                },
                { $unwind: "$department" },
                {
                    $project: {
                        name: 1,
                        email: 1,
                        role: 1,
                        salary: 1,
                        departmentName: "$department.name",
                        departmentLocation: "$department.location"
                    }
                }
            ]);
            res.json({ success: true, count: result.length, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    //q2
    async getUserCountPerDepartment(req, res) {
        try {
            const result = await User.aggregate([
                {
                    $group: {
                        _id: "$departmentId",
                        totalUsers: { $sum: 1 },
                    },
                },
                { $sort: { totalUsers: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    //q3
    async getDepartmentWithUserCount(req, res) {
        try {
            const result = await User.aggregate([
                {
                    $group: {
                        _id: "$departmentId",
                        totalUsers: { $sum: 1 },
                    },
                },
                {
                    $lookup: {
                        from: "departments",
                        localField: "_id",
                        foreignField: "_id",
                        as: "department",
                    },
                },
                { $unwind: "$department" },
                {
                    $project: {
                        departmentName: "$department.name",
                        departmentLocation: "$department.location",
                        totalUsers: 1,
                    },
                },
                { $sort: { totalUsers: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    //q4
    async getProjectsWithDepartment(req, res) {
        try {
            const result = await Project.aggregate([
                {
                    $lookup: {
                        from: "departments",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "department",
                    },
                },
                { $unwind: "$department" },
                {
                    $project: {
                        name: 1,
                        budget: 1,
                        status: 1,
                        departmentName: "$department.name",
                        departmentLocation: "$department.location",
                    },
                },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    //q5
    async getTaskCountPerUser(req, res) {
        try {
            const result = await Task.aggregate([
                {
                    $group: {
                        _id: "$assignedTo",
                        totalTasks: { $sum: 1 },
                    },
                },
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                { $unwind: "$user" },
                {
                    $project: {
                        "user.name": 1,
                        "user.email": 1,
                        totalTasks: 1,
                    },
                },
                { $sort: { totalTasks: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    //q6
    async getSalaryPerDepartment(req, res) {
        try {
            const result = await User.aggregate([
                {
                    $group: {
                        _id: "$departmentId",
                        totalSalary: { $sum: "$salary" },
                        avgSalary: { $avg: "$salary" },
                    },
                },
                {
                    $lookup: {
                        from: "departments",
                        localField: "_id",
                        foreignField: "_id",
                        as: "department",
                    },
                },
                { $unwind: "$department" },
                {
                    $project: {
                        departmentName: "$department.name",
                        totalSalary: 1,
                        avgSalary: { $round: ["$avgSalary", 2] },
                    },
                },
                { $sort: { totalSalary: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    // Q7
    async getActiveProjectsPerDepartment(req, res) {
        try {
            const result = await Project.aggregate([
                { $match: { status: "active" } },
                {
                    $group: {
                        _id: "$departmentId",
                        activeProjects: { $sum: 1 },
                    },
                },
                {
                    $lookup: {
                        from: "departments",
                        localField: "_id",
                        foreignField: "_id",
                        as: "department",
                    },
                },
                { $unwind: "$department" },
                {
                    $project: {
                        departmentName: "$department.name",
                        activeProjects: 1,
                    },
                },
                { $sort: { activeProjects: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    // Q8 
    async getCompletedTasksPerUser(req, res) {
        try {
            const result = await Task.aggregate([
                { $match: { status: "completed" } },
                {
                    $group: {
                        _id: "$assignedTo",
                        completedTasks: { $sum: 1 },
                    },
                },
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                { $unwind: "$user" },
                {
                    $project: {
                        "user.name": 1,
                        completedTasks: 1,
                    },
                },
                { $sort: { completedTasks: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    // Q9 
    async getTop3Users(req, res) {
        try {
            const result = await Task.aggregate([
                { $match: { status: "completed" } },
                {
                    $group: {
                        _id: "$assignedTo",
                        completedTasks: { $sum: 1 },
                    },
                },
                { $sort: { completedTasks: -1 } },
                { $limit: 3 },
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                { $unwind: "$user" },
                {
                    $project: {
                        "user.name": 1,
                        completedTasks: 1,
                    },
                },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    // Q10 
    async getTotalHoursPerProject(req, res) {
        try {
            const result = await Task.aggregate([
                {
                    $group: {
                        _id: "$projectId",
                        totalHours: { $sum: "$hoursWorked" },
                    },
                },
                {
                    $lookup: {
                        from: "projects",
                        localField: "_id",
                        foreignField: "_id",
                        as: "project",
                    },
                },
                { $unwind: "$project" },
                {
                    $project: {
                        "project.name": 1,
                        "project.status": 1,
                        totalHours: 1,
                    },
                },
                { $sort: { totalHours: -1 } },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    // Q11
    async getDepartmentFullReport(req, res) {
        try {
            const result = await Department.aggregate([
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "departmentId",
                        as: "users",
                    },
                },
                {
                    $lookup: {
                        from: "projects",
                        localField: "_id",
                        foreignField: "departmentId",
                        as: "projects",
                    },
                },
                {
                    $project: {
                        name: 1,
                        location: 1,
                        totalUsers: { $size: "$users" },
                        totalProjects: { $size: "$projects" },
                        totalBudget: { $sum: "$projects.budget" },
                    },
                },
            ]);

            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
      // Q12 
  async getUsersWithNoTasks(req, res) {
    try {
      const result = await User.aggregate([
        {
          $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "assignedTo",
            as: "tasks",
          },
        },
        { $match: { "tasks.0": { $exists: false } } },
        {
          $project: { name: 1, email: 1, role: 1 },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q13 
  async getHighestSalaryDepartment(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            totalSalary: { $sum: "$salary" },
          },
        },
        { $sort: { totalSalary: -1 } },
        { $limit: 1 },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
        { $unwind: "$department" },
        {
          $project: {
            "department.name": 1,
            "department.location": 1,
            totalSalary: 1,
          },
        },
      ]);

      res.json({ success: true, data: result[0] });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q14 
  async getProjectTaskReport(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$projectId",
            totalTasks: { $sum: 1 },
            completedTasks: {
              $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
            },
            totalHours: { $sum: "$hoursWorked" },
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "_id",
            as: "project",
          },
        },
        { $unwind: "$project" },
        {
          $project: {
            "project.name": 1,
            "project.budget": 1,
            totalTasks: 1,
            completedTasks: 1,
            totalHours: 1,
          },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q15 
  async getMonthlyRegistrations(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        {
          $project: {
            year: "$_id.year",
            month: "$_id.month",
            count: 1,
            _id: 0,
          },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q16
  async getUserTotalHours(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",
            totalHours: { $sum: "$hoursWorked" },
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: "$user" },
        {
          $project: {
            "user.name": 1,
            "user.email": 1,
            totalHours: 1,
          },
        },
        { $sort: { totalHours: -1 } },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q17 
  async getHighAvgSalaryDepartments(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            avgSalary: { $avg: "$salary" },
          },
        },
        { $match: { avgSalary: { $gt: 50000 } } },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
        { $unwind: "$department" },
        {
          $project: {
            "department.name": 1,
            avgSalary: { $round: ["$avgSalary", 2] },
          },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q18
  async getProjectEfficiencyReport(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$projectId",
            totalHours: { $sum: "$hoursWorked" },
            employees: { $addToSet: "$assignedTo" },
          },
        },
        {
          $project: {
            totalHours: 1,
            totalEmployees: { $size: "$employees" },
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "_id",
            as: "project",
          },
        },
        { $unwind: "$project" },
        {
          $project: {
            "project.name": 1,
            "project.budget": 1,
            "project.status": 1,
            totalHours: 1,
            totalEmployees: 1,
          },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q19 
  async getUsersOnMultipleProjects(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: { user: "$assignedTo", project: "$projectId" },
          },
        },
        {
          $group: {
            _id: "$_id.user",
            projectCount: { $sum: 1 },
          },
        },
        { $match: { projectCount: { $gt: 2 } } },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: "$user" },
        {
          $project: {
            "user.name": 1,
            "user.email": 1,
            projectCount: 1,
          },
        },
      ]);

      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Q20 
  async getAdminDashboard(req, res) {
    try {
      const [
        totalUsers,
        totalDepartments,
        totalActiveProjects,
        totalCompletedTasks,
        salaryResult,
      ] = await Promise.all([
        User.countDocuments(),
        Department.countDocuments(),
        Project.countDocuments({ status: "active" }),
        Task.countDocuments({ status: "completed" }),
        User.aggregate([
          { $group: { _id: null, totalSalary: { $sum: "$salary" } } },
        ]),
      ]);

      res.json({
        success: true,
        data: {
          totalUsers,
          totalDepartments,
          totalActiveProjects,
          totalCompletedTasks,
          totalSalaryExpense: salaryResult[0]?.totalSalary || 0,
        },
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}
module.exports = new AggregationController();
