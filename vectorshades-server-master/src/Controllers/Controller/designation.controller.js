const { response: { configResponse } } = require("../../Classes/index")
const {
    listDesignationsFunction, createDesignationFunction, updateDesignationFunction, deleteDesignationFunction
} = require("../ControllerFunction/Designation")

const MANAGER_ROLES = ['HR', 'SA']

const send = async (res, promise, successMsg) => {
    const response = await promise
        .then((data) => new configResponse(successMsg, { data }, true))
        .catch((err) => new configResponse(err.message, null, false))
    res.status(response.ok ? 200 : 400).json(response)
}

const requireManager = (req, res) => {
    if (MANAGER_ROLES.includes(req.headers?.data?.role)) return true
    res.status(401).json(new configResponse('Only HR can manage designations', null, false))
    return false
}

const listDesignationsController = (req, res) =>
    send(res, listDesignationsFunction(), 'designations fetched successfully')

const createDesignationController = (req, res) => {
    if (!requireManager(req, res)) return
    return send(res, createDesignationFunction(req.body), 'designation created successfully')
}

const updateDesignationController = (req, res) => {
    if (!requireManager(req, res)) return
    return send(res, updateDesignationFunction(req.body), 'designation updated successfully')
}

const deleteDesignationController = (req, res) => {
    if (!requireManager(req, res)) return
    return send(res, deleteDesignationFunction(req.query), 'designation deleted successfully')
}

module.exports = { listDesignationsController, createDesignationController, updateDesignationController, deleteDesignationController }
