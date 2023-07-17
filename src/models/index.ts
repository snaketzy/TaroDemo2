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
import appState, {AppState} from "./appState";
import indexState, {IndexState} from "./indexState";
import mainState, {MainState} from "./mainState";

interface LoadingType {
    global: boolean;
    models: Record<string, boolean>;
    effects: Record<string, boolean>;
}

export interface ApplicationState {
    /**加载状态 */
    loading: LoadingType;
    /**全局数据管理 */
    appState: AppState;
    /**测试模块 */
    indexState: IndexState;
    /**工薪记首页模块 */
    mainState: MainState;
}

export default [
    appState,
    indexState,
    mainState
]