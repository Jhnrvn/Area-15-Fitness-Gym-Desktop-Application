import { RouterProvider } from "react-router";
import router from "./routes/routes";

const App = () => {
  return (
    <main className="font-poppins select-none">
      <RouterProvider router={router} />
    </main>
  );
};

export default App;
