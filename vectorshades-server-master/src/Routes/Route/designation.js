const express = require("express");
const {
    listDesignationsController, createDesignationController, updateDesignationController, deleteDesignationController
} = require("../../Controllers/Controller/designation.controller");
const designationRoute = express.Router();

designationRoute.get("/all", listDesignationsController)
designationRoute.post("/create", createDesignationController)
designationRoute.put("/update", updateDesignationController)
designationRoute.delete("/delete", deleteDesignationController)

module.exports = designationRoute
