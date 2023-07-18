
import { ReduxSagaEffects, ReduxAction } from "../common/dvatypes";

/**初始state的定义 */
export interface AccountState {
    isShowBalance: boolean;
}

/**模块初始state */
const initialState: AccountState = {
    isShowBalance: false
}


export default {
    namespace: "accountState",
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
