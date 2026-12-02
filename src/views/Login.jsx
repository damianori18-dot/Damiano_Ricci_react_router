import Form from "../components/form";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { UserContext } from "../context/UserContext";

export default function Login() {
    const { login } = useContext(UserContext);
    const { register, handleSubmit, setError, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = (userData) => {
        if (!login(userData)) {
            setError("form", {
                type: "manual",
                message: "Email o password non corretti",
            });
            return;
        }

        navigate("/");
    };

    return (
        <main className="mx-auto w-full px-3 py-5 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
            <div className="flex justify-center">
                <div className="w-full md:w-7/12 lg:w-5/12">
                    <h1 className="mb-4 text-[2.5rem] leading-[1.2]">Accedi</h1>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="label-style d-block mb-2" htmlFor="login-email">Email</label>
                            <input
                                className="input-style block w-full"
                                id="login-email"
                                type="email"
                                {...register("email", { required: "L'email è obbligatoria" })}
                            />
                            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                        </div>

                        <div className="mb-3">
                            <label className="label-style d-block mb-2" htmlFor="login-password">Password</label>
                            <input
                                className="input-style block w-full"
                                id="login-password"
                                type="password"
                                {...register("password", { required: "La password è obbligatoria" })}
                            />
                            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
                        </div>

                        {errors.form && <p className="text-red-500">{errors.form.message}</p>}
                        <Form.Button bg="bg-s">Accedi</Form.Button>
                    </Form>
                </div>
            </div>
        </main>
    )
}