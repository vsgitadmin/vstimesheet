const { designationModel } = require("../../../Models/Designation/index")
const { employee: { employeeModel, employeeBasicDetailsModel } } = require("../../../Models/Extractor/index")

// Initial list, used once to seed the collection when it is empty.
const DEFAULT_DESIGNATIONS = [
    'APM', 'ATL', 'Assistant Team Leader', 'Asst. Team Lead (QAQC)', 'Asst. Team Leader',
    'Delivery Manager', 'Detailer', 'Detailing Manager', 'Developer', 'Finance executive',
    'General Manager', 'HR & Admin Executive', 'HR Manager', 'IT Administrator', 'Junior Checker',
    'Junior Engineer', 'Junior Engineer- R&D', 'Junior Engineer- QAQC', 'Lead System Engineer',
    'Manager Projects', 'Project Co-ordinator', 'Project Engineer', 'Rebar Detailer',
    'Senior Project Engineer', 'Senior Rebar Detailer', 'System Administrator',
    'Senior System Administrator', 'Sr. Project Engineer', 'Sr. Project Engineer – QAQC',
    'Sr. Project Engineer-QAQC', 'Steel estimator', 'Sr.Steel estimator', 'Steel', 'TL',
    'Team Leader', 'Trainee Detailer', 'UI', 'UX', 'Vice President'
]

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const exactCaseInsensitive = (name) => new RegExp(`^${escapeRegex(name)}$`, 'i')

const cleanName = (name) => {
    if (typeof name !== 'string' || name.trim() === '') throw new Error('Designation name is required')
    const trimmed = name.trim().replace(/\s+/g, ' ')
    if (trimmed.length > 100) throw new Error('Designation name is too long')
    return trimmed
}

const seedIfEmpty = async () => {
    if (await designationModel.estimatedDocumentCount() > 0) return
    try {
        await designationModel.insertMany(DEFAULT_DESIGNATIONS.map((name) => ({ name })), { ordered: false })
    } catch (e) {
        // Duplicate key errors can happen if two requests seed at once; safe to ignore.
        if (e.code !== 11000) throw e
    }
}

const listDesignationsFunction = async () => {
    await seedIfEmpty()
    return await designationModel.find({}).collation({ locale: 'en', strength: 2 }).sort({ name: 1 })
}

const createDesignationFunction = async ({ name }) => {
    const clean = cleanName(name)
    if (await designationModel.findOne({ name: exactCaseInsensitive(clean) }))
        throw new Error(`Designation "${clean}" already exists`)
    return await new designationModel({ name: clean }).save()
}

// Renaming also updates every employee currently holding the old designation.
const updateDesignationFunction = async ({ id, name }) => {
    if (!id) throw new Error('Designation id is required')
    const clean = cleanName(name)
    const designation = await designationModel.findById(id)
    if (!designation) throw new Error('Designation not found')
    const duplicate = await designationModel.findOne({ _id: { $ne: id }, name: exactCaseInsensitive(clean) })
    if (duplicate) throw new Error(`Designation "${clean}" already exists`)

    const oldName = designation.name
    designation.name = clean
    designation.updatedAt = new Date()
    await designation.save()

    let employeesUpdated = 0
    if (oldName !== clean) {
        const r = await employeeModel.updateMany({ designation: oldName }, { $set: { designation: clean } })
        await employeeBasicDetailsModel.updateMany({ designation: oldName }, { $set: { designation: clean } })
        employeesUpdated = r.modifiedCount ?? r.nModified ?? 0
    }
    return { designation, employeesUpdated }
}

// Refuses to delete a designation that employees still hold.
const deleteDesignationFunction = async ({ id }) => {
    if (!id) throw new Error('Designation id is required')
    const designation = await designationModel.findById(id)
    if (!designation) throw new Error('Designation not found')
    const inUse = await employeeModel.countDocuments({ designation: designation.name })
    if (inUse > 0)
        throw new Error(`"${designation.name}" is assigned to ${inUse} employee(s). Reassign them or rename the designation instead.`)
    await designationModel.deleteOne({ _id: id })
    return designation
}

module.exports = { listDesignationsFunction, createDesignationFunction, updateDesignationFunction, deleteDesignationFunction }
