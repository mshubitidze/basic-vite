import App from "./App";
import AppVariant from "./App.variant";

const EXPERIMENT_ENABLED = true;

export default function AppExperiment() {
  return EXPERIMENT_ENABLED ? <AppVariant /> : <App />;
}
