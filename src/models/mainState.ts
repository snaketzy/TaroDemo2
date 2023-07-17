
import { ReduxSagaEffects, ReduxAction } from "../common/dvatypes";

/**初始state的定义 */
export interface MainState {
    /** 显示文本 */
    text: string;
    isShowBalance: boolean;
}

/**模块初始state */
const initialState: MainState = {
    text: "Hello World!!",
    isShowBalance: false
}


export default {
    namespace: "mainState",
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
