const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

/**
 * Get all students with optional filtering
 * @route GET /api/v1/students
 * @access Private
 * @queryParams {string} name - Filter by student name
 * @queryParams {string} className - Filter by class name
 * @queryParams {string} section - Filter by section
 * @queryParams {number} roll - Filter by roll number
 */
const handleGetAllStudents = asyncHandler(async (req, res) => {
  const { name, className, section, roll } = req.query;

  const students = await getAllStudents({
    name,
    className,
    section,
    roll: roll ? parseInt(roll) : undefined,
  });

  res.status(200).json({
    success: true,
    count: students.length,
    students,
  });
});

/**
 * Add a new student
 * @route POST /api/v1/students
 * @access Private
 * @body {object} payload - Student information
 */
const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;

  const result = await addNewStudent(payload);

  res.status(201).json({
    success: true,
    ...result,
  });
});

/**
 * Update student information
 * @route PUT /api/v1/students/:id
 * @access Private
 * @params {string} id - Student user ID
 * @body {object} payload - Updated student information
 */
const handleUpdateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  const result = await updateStudent({
    ...payload,
    id: parseInt(id),
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});

/**
 * Get detailed information for a specific student
 * @route GET /api/v1/students/:id
 * @access Private
 * @params {string} id - Student user ID
 */
const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const student = await getStudentDetail(parseInt(id));

  res.status(200).json({
    success: true,
    student,
  });
});

/**
 * Update student status (active/inactive)
 * @route POST /api/v1/students/:id/status
 * @access Private
 * @params {string} id - Student user ID
 * @body {boolean} status - Active status (true/false)
 */
const handleStudentStatus = asyncHandler(async (req, res) => {
  const { id: userId } = req.params;
  const { status } = req.body;
  const { id: reviewerId } = req.user;

  const result = await setStudentStatus({
    userId: parseInt(userId),
    reviewerId,
    status,
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};
