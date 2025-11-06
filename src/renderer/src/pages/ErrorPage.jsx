import { useNavigate } from "react-router";
import error from "../assets/imgs/error.webp";
import { ModalBtn } from "../components/ui/Buttons";

const ErrorPage = ({ message }) => {
  const navigate = useNavigate();

  return (
    <section className="flex h-screen w-full flex-col items-center justify-center">
      <div className="from-a15fg-black to-a15fg-black-2 flex h-full w-full flex-col items-center justify-center bg-gradient-to-br">
        <img src={error} alt="gym illustration" className="size-130" />

        <ModalBtn
          text="Back"
          className="bg-a15fg-yellow hover:bg-a15fg-yellow-dark relative bottom-15"
          onClick={() => navigate("/")}
        />
      </div>
      <div className="border-a15fg-yellow flex h-40 w-full flex-col items-center justify-center gap-2 border-t-4 bg-gray-200">
        <h2 className="text-center text-2xl text-red-600">{message.header}</h2>
        <p className="w-100 text-center">{message.message}</p>
      </div>
    </section>
  );
};

export default ErrorPage;
