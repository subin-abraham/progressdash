import ToastContainer from "@/components/ToastContainer";
import Login from "./Login";

export default function Home() {
  return (
    <div>
      <ToastContainer toasts={[]}/>
      <Login/>
    </div>
  );
}
