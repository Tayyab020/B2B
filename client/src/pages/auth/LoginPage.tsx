import { Spinner } from "@phosphor-icons/react";
import { Button, Flex } from "antd";
import { FieldValues, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toastMessage from "../../lib/toastMessage";
import { useLoginMutation } from "../../redux/features/authApi";
import { useAppDispatch } from "../../redux/hooks";
import { loginUser } from "../../redux/services/authSlice";
import decodeToken from "../../utils/decodeToken";

const LoginPage = () => {
  const [userLogin, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "tayyab@gmail.com",
      password: "Crazy302@",
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const res = await userLogin(data).unwrap();

      if (res.statusCode === 200) {
        const user = decodeToken(res.data.token);
        dispatch(loginUser({ token: res.data.token, user }));
        navigate("/");
        toastMessage({ icon: "success", text: "Successfully Login!" });
      }
    } catch (error: any) {
      toastMessage({ icon: "error", text: error.data.message });
    }
  };

  return (
    <Flex
      justify="center"
      align="center"
      style={{
        height: "100vh",
        background: "#f3f4f6",
      }}
    >
      <Flex
        vertical
        className="glass-card fade-in"
        style={{
          width: "420px",
          maxWidth: "90%",
          padding: "3rem",
        }}
      >
        <h1
          style={{
            marginBottom: "2rem",
            textAlign: "center",
            textTransform: "uppercase",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: "2rem",
            fontWeight: 700,
            letterSpacing: "2px",
          }}
        >
          Login
        </h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            {...register("email", { required: true })}
            placeholder="Your Email*"
            className={`input-field ${
              errors["email"] ? "input-field-error" : ""
            }`}
          />
          <input
            type="password"
            placeholder="Your Password*"
            className={`input-field ${
              errors["password"] ? "input-field-error" : ""
            }`}
            {...register("password", { required: true })}
          />
          <Flex justify="center" style={{ marginTop: "1.5rem" }}>
            <Button
              htmlType="submit"
              type="primary"
              disabled={isLoading}
              className="gradient-bg"
              style={{
                textTransform: "uppercase",
                fontWeight: "bold",
                width: "100%",
                height: "44px",
                borderRadius: "12px",
                border: "none",
                fontSize: "1rem",
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
              }}
            >
              {isLoading && (
                <Spinner className="spin" size={18} weight="bold" />
              )}
              Login
            </Button>
          </Flex>
        </form>
        <p
          style={{ marginTop: "1.5rem", textAlign: "center", color: "#1f2937" }}
        >
          Don't have any account?{" "}
          <Link
            to="/register"
            style={{
              color: "#6366f1",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Register Here
          </Link>
        </p>
      </Flex>
    </Flex>
  );
};

export default LoginPage;
