
import { ReduxSagaEffects, ReduxAction } from "../common/dvatypes";

/**初始state的定义 */
export interface RealNameState {
    isShowBalance: boolean;
}

/**模块初始state */
const initialState: RealNameState = {
    isShowBalance: false
}


export default {
    namespace: "realNameState",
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
