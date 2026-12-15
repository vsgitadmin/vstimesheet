import { useRouter } from 'next/router';
import CreateEmployee from '../../../../../src/Components/Popups/Hr/CreateEmployee'
import { CreateEmployeeController } from '../../../../../src/Controllers/Employee/index';
import { showEmployeeCreatedToasts, showEmployeeCreateError } from '../../../../../src/Helpers/General/employeeCreateToasts';

const CreateEmployeePage = () => {
  const router = useRouter()

  const addEmployee = (data) => {
    CreateEmployeeController(data)
      .then((res) => showEmployeeCreatedToasts(res))
      .then(() => router.push('/admin/dashboard/hr/employees'))
      .catch(showEmployeeCreateError)
  }


  return (
    <div style={{padding:"33.6px",paddingTop:"0"}} >
      <CreateEmployee createEmp={addEmployee} />
    </div>
  )
}

export default CreateEmployeePage