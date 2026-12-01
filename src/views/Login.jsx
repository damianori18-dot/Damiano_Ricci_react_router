import Form from "../components/form";
export default function Login() {
    return (
        <main className="mx-auto w-full px-3 py-5 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
            <div className="flex justify-center">
                <div className="w-full md:w-7/12 lg:w-5/12">
                    <h1 className="mb-4 text-[2.5rem] leading-[1.2]">Accedi</h1>
                    <Form>
                        <div className="mb-3">
                            <label className="label-style d-block mb-2" htmlFor="login-email">Email</label>
                            <Form.Input type="email" />
                        </div>

                        <Form.Button bg="bg-s">Accedi</Form.Button>
                    </Form>
                </div>
            </div>
        </main>
    )
}