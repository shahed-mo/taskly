import LoginForm from "../components/LoginForm";
import Logo from "../components/Logo";

const LoginPage = () => {
    
  return (
   <div className="font-inter min-h-screen bg-background-page relative">
    <Logo/>
    <main className="flex justify-center pt-24 px-4">
        <div className="w-full max-w-[576px] flex flex-col md:bg-background-card
         md:rounded-lg md:p-12 md:shadow-[0_24px_48px_0_rgb(4_27_60/6%)]">
            <div className="flex flex-col w-full pb-10">
                  <h1 className="text-h1 text-primary-dark text-center">Welcome Back</h1>
                  <p className="text-body-md-2 text-center text-palette-012 mt-2">Please enter your details to access your workspace</p>
            </div>
            {/* Form */}
            <LoginForm/>
         </div>
    </main>
   </div>
  );
};

export default LoginPage;
