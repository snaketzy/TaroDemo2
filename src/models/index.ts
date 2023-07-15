// import { AppState } from "./app";
// import { ContractCompanyState } from "./contractCompany";
// import { GroupState } from "./group";
// import { OnBoardState } from "./onBoard";
// import { OrginazationState } from "./orginazation";
// import { EmployeePassState } from "./employeePass";
// import { EmployeeTransferState } from "./employeeTransfer"
// import { EmployeeState } from "./employee";
// import { LeaveOfficeState } from "./leaveOffice";
// import { SuperAdminState } from "./admin";
// import { SIEmployeesState } from "./siEmployees";
// import { SocialInsuranceState } from "./socialInsurance";
// import { SIProgressState } from "./sipProgress";
import defaultState, {DefaultState} from "./defaultState";

interface LoadingType {
    global: boolean;
    models: Record<string, boolean>;
    effects: Record<string, boolean>;
}

export interface ApplicationState {
    /**加载状态 */
    loading: LoadingType;
    defaultState: DefaultState;
}

export default [defaultState]