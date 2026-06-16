const express = require("express");
const router = express.Router();
const aggregationController = require("../controllers/aggrigationController");

router.get(
  "/q1-userwithdepartment",
  aggregationController.getUsersWithDepartments
);
router.get(
  "/q2-usercountperdepartment",
  aggregationController.getUserCountPerDepartment
);
router.get(
  "/q3-departmentwithcount",
  aggregationController.getDepartmentWithUserCount
);
router.get(
  "/q4-projectswithdepartment",
  aggregationController.getProjectsWithDepartment
);
router.get("/q5-taskcountperuser", aggregationController.getTaskCountPerUser);
router.get(
  "/q6-salaryperdepartment",
  aggregationController.getSalaryPerDepartment
);
router.get(
  "/q7-activeprojects",
  aggregationController.getActiveProjectsPerDepartment
);
router.get(
  "/q8-completedtasksperuser",
  aggregationController.getCompletedTasksPerUser
);
router.get("/q9-top3users", aggregationController.getTop3Users);
router.get(
  "/q10-totalhoursperproject",
  aggregationController.getTotalHoursPerProject
);
router.get(
  "/q11-departmentfullreport",
  aggregationController.getDepartmentFullReport
);
router.get("/q12-userswithouttasks", aggregationController.getUsersWithNoTasks);
router.get(
  "/q13-highestsalarydepartment",
  aggregationController.getHighestSalaryDepartment
);
router.get(
  "/q14-projecttaskreport",
  aggregationController.getProjectTaskReport
);
router.get(
  "/q15-monthlyregistrations",
  aggregationController.getMonthlyRegistrations
);
router.get("/q16-usertotalhours", aggregationController.getUserTotalHours);
router.get(
  "/q17-highavgsalarydepts",
  aggregationController.getHighAvgSalaryDepartments
);
router.get(
  "/q18-projectefficiency",
  aggregationController.getProjectEfficiencyReport
);
router.get(
  "/q19-usersmultipleprojects",
  aggregationController.getUsersOnMultipleProjects
);
router.get("/q20-admindashboard", aggregationController.getAdminDashboard);

module.exports = router;
