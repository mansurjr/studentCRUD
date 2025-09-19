import { memo } from "react";
import Student from "./components/Student";

const App = () => {
  return (
    <div>
      <Student />
    </div>
  );
};

export default memo(App);
