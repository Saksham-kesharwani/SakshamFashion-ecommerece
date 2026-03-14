import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={2200}
      newestOnTop={true}
      closeOnClick
      pauseOnHover
      draggable
      limit={3}
      theme="colored"
      style={{ top: "90px" }} 
    />
  );
}

export default ToastProvider;
