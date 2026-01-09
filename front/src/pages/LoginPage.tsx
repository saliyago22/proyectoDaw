import AuthLayout from "../components/charts/auth/AuthLayout";
import SingIn from "../components/charts/auth/SingIn";

const LoginPage = () => {
  return (
      <AuthLayout>
        <SingIn />
        {/* <SignIn /> */}
      </AuthLayout>
  );
};

export default LoginPage;
