import appState, {AppState} from "./appState";
import indexState, {IndexState} from "./indexState";
import mainState, {MainState} from "./mainState";
import realNameState, {RealNameState} from "./realNameState";
import accountState, {AccountState} from "./accountState";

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
    /**实名模块 */
    realNameState: RealNameState;
    /**账单模块 */
    accountState: AccountState;
}

export default [
    appState,
    indexState,
    mainState,
    realNameState,
    accountState
]