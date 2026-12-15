import { designation } from "../../Constants/API/Endpoints";
import instance from "../../Axios/Axios.config";

const getDesignationsController = () => instance.get(designation.all)

const createDesignationController = (name) => instance.post(designation.create, { name })

const updateDesignationController = (id, name) => instance.put(designation.update, { id, name })

const deleteDesignationController = (id) => instance.delete(designation.delete, { params: { id } })

export { getDesignationsController, createDesignationController, updateDesignationController, deleteDesignationController }
