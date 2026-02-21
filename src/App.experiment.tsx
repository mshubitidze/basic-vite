import App from "./App";
import AppVariant from "./App.variant";

const EXPERIMENT_ENABLED = false;

export default function AppExperiment() {
  return EXPERIMENT_ENABLED ? <AppVariant /> : <App />;
}
