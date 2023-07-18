
import { ReduxSagaEffects, ReduxAction } from "../common/dvatypes";

/**初始state的定义 */
export interface AppState {
    /** openId */
    openId: string | undefined;
    /** clientId */
    clientId: string | undefined;
    /**选择的银行卡信息 */
    selectBankInfo: any;
    /**用户信息 */
    userInfo: any;
    /**主题配置 */
    themeConfig: any;
}

/**模块初始state */
const initialState: AppState = {
    openId: undefined,
    clientId: undefined,
    selectBankInfo: {},
    userInfo: undefined,
    themeConfig: undefined
}


export default {
    namespace: "appState",
    state: initialState,
    effects: {
        *updateState({ payload }: ReduxAction, { call, put }: ReduxSagaEffects): any {
            yield put({
              type: 'update',
              payload
            });
        }
    },
    reducers:{
        update(state, { payload }) {
          return {
              ...state,
              ...payload,
          };
        }
    }
  }
