import { Button, Flex, Input } from "antd";
import { useState } from "react";
import { toast } from "sonner";
import { useChangePasswordMutation } from "../redux/features/authApi";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";

const ChangePasswordPage = () => {
  const [changePassword] = useChangePasswordMutation();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("New password must have 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Password and confirm password does not match");
      return;
    }

    const payload = {
      oldPassword,
      newPassword,
      confirmPassword,
    };

    try {
      const toastId = toast.loading("Changing password...");
      const res = await changePassword(payload).unwrap();

      if (res.success) {
        toast.success("Password changed successfully", { id: toastId });
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        navigate("/profile");
      }
    } catch (error: any) {
      toast.error(error.data.message, { id: error.data.statusCode });
    }
  };

  return (
    <Flex
      justify="center"
      align="center"
      style={{ height: "calc(100vh - 10rem)" }}
    >
      <div
        className="glass-card fade-in"
        style={{
          padding: "2.5rem",
          maxWidth: "500px",
          minWidth: "350px",
          width: "100%",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "2rem",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: "1.75rem",
            fontWeight: 700,
          }}
        >
          Change Password
        </h1>
        <Flex vertical gap={12}>
          <Input.Password
            size="large"
            placeholder="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            style={{
              borderRadius: "12px",
              background: "#ffffff",
              border: "1px solid #d1d5db",
            }}
          />
          <Input.Password
            size="large"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={{
              borderRadius: "12px",
              background: "#ffffff",
              border: "1px solid #d1d5db",
            }}
          />
          <Input.Password
            size="large"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              borderRadius: "12px",
              background: "#ffffff",
              border: "1px solid #d1d5db",
            }}
          />
          <Button
            type="primary"
            onClick={handleSubmit}
            disabled={true}
            className="gradient-bg"
            style={{
              borderRadius: "12px",
              height: "44px",
              fontWeight: 600,
              marginTop: "0.5rem",
              boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
              border: "none",
            }}
          >
            Change Password
          </Button>
          <Button
            type="default"
            onClick={() => navigate("/profile")}
            style={{
              background: "#ffffff",
              border: "1px solid #d1d5db",
              borderRadius: "12px",
              height: "44px",
            }}
          >
            <ArrowLeft size={18} weight="bold" /> Go Back
          </Button>
        </Flex>
      </div>
    </Flex>
  );
};

export default ChangePasswordPage;
