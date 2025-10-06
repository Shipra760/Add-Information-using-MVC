const mongoose = require("mongoose")

const EmployeeSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Employee Name is Mandatory"]
    },
    email: {
        type: String,
        required: [true, "Employee Email is Mandatory"]
    },
    phone: {
        type: String,
        required: [true, "Employee Phone Number is Mandatory"]
    },
    designation: {
        type: String,
        required: [true, "Employee Designation is Mandatory"]
    },
    salary: {
        type: String,
        required: [true, "Employee Salary is Mandatory"]
    },
    city: {
        type: String

    },
    state: {
        type: String
    },

})
const Employee = mongoose.model("Employee",EmployeeSchema)

module.exports = Employee