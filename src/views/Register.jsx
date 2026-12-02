import Form from "../components/form";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signUp } = useContext(UserContext);
  const navigate = useNavigate();
  const userLog = (data) => {
    signUp(data);
    navigate("/");
  }


  return (
    <main className="mx-auto w-full px-3 py-5 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
      <div className="flex justify-center">
        <div className="w-full md:w-7/12 lg:w-5/12">
          <h1 className="mb-4 text-[2.5rem] leading-[1.2]">Crea un account</h1>
          <Form onSubmit={handleSubmit(userLog)}>
            <div className="mb-3">
              <label className="label-style d-block mb-2" htmlFor="name">Nome</label>
              <input className="input-style block w-full" type="text" id="name" {...register("name", { required: "Il nome è obbligatorio", maxLength: { value: 50, message: "Il nome non può superare 50 caratteri" } })} />
              {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            </div>

            <div className="mb-3">
              <label className="label-style d-block mb-2" htmlFor="email">Email</label>
              <input className="input-style block w-full" type="email" id="email" {...register("email", { required: "L'email è obbligatoria", maxLength: { value: 50, message: "L'email non può superare 50 caratteri" } })} />
              {errors.email && <p className="text-red-500">{errors.email.message}</p>}
            </div>

            <div className="mb-3">
              <label className="label-style d-block mb-2" htmlFor="password">Password</label>
              <input className="input-style block w-full" type="password" id="password" {...register("password", { required: "La password è obbligatoria", maxLength: { value: 50, message: "La password non può superare 50 caratteri" } })} />
              {errors.password && <p className="text-red-500">{errors.password.message}</p>}
            </div>

            <Form.Button bg="bg-s">Registrati</Form.Button>
          </Form>
        </div>
      </div>
    </main>
  )
}