

/**加载状态接口 */
interface LoadingType {
  global: boolean;
  models: Record<string, boolean>;
  effects: Record<string, boolean>;
}

/**全应用 状态接口 */
export interface ApplicationState {
  /**加载状态 */
  loading: LoadingType;
}

const context = require.context("./", false, /\.ts$/);

/**根model文件 */
export default context
    .keys()
    .filter((item: string) => ["./index.ts", "./common.ts"].indexOf(item) < 0)
    .map((key: any) => context(key))