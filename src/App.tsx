import { Provider } from "react-redux";
import Body from "./components/Body";
import appStore from "./utils/appStore";
import ErrorBoundary from "./components/ErrorBoundary";

const App: React.FC = () => {
  return (
    <Provider store={appStore}>
      <ErrorBoundary>
        <Body />
      </ErrorBoundary>
    </Provider>
  );
};

export default App;
