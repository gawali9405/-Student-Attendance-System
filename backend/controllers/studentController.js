import Student from '../models/student.js';

// Add a new student
export const createStudent = async (req, res) => {
  try {
    const { name, rollNo } = req.body;

    // Validation
    if (!name || !rollNo) {
      return res.status(400).json({ message: 'Name and roll number are required' });
    }

    // Check for duplicate roll number
    const existingStudent = await Student.findOne({ rollNo });
    if (existingStudent) {
      return res.status(409).json({ message: 'Roll number already exists' });
    }

    const student = new Student({ name, rollNo });
    await student.save();

    res.status(201).json({ message: 'Student added successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update attendance status
export const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { isPresent } = req.body;

    // Validation
    if (typeof isPresent !== 'boolean') {
      return res.status(400).json({ message: 'isPresent must be a boolean' });
    }

    const student = await Student.findByIdAndUpdate(
      id,
      { isPresent },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Attendance updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a student
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};