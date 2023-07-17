
import { ReduxSagaEffects, ReduxAction } from "../common/dvatypes";

/**初始state的定义 */
export interface IndexState {
    /** 显示文本 */
    text: string;
}

/**模块初始state */
const initialState: IndexState = {
    text: "Hello World!!"
}


export default {
    namespace: "indexState",
    state: initialState,
    effects: {
        /**测试dva集成 */
        *test({ payload }: ReduxAction, { call, put }: ReduxSagaEffects): any {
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
