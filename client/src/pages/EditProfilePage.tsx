import { ArrowLeft } from "@phosphor-icons/react";
import { Button, Col, Flex, Row } from "antd";
import userProPic from "../assets/User.png";
import CustomInput from "../components/CustomInput";
import { useForm } from "react-hook-form";
import { profileInputFields } from "../constant/profile";
import {
  useGetSelfProfileQuery,
  useUpdateProfileMutation,
} from "../redux/features/authApi";
import Loader from "../components/Loader";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const EditProfilePage = () => {
  const { data, isLoading } = useGetSelfProfileQuery(undefined);
  const navigate = useNavigate();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="fade-in">
      <Row gutter={[24, 24]}>
        <Col xs={{ span: 24 }} lg={{ span: 8 }}>
          <div className="glass-card" style={{ padding: "2rem" }}>
            <Flex align="center" vertical>
              <div
                style={{
                  width: "250px",
                  height: "250px",
                  padding: "0.5rem",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#ffffff",
                  border: "1px solid #e5e7eb",
                }}
              >
                <img
                  src={data?.data?.avatar || userProPic}
                  alt="user"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              </div>
            </Flex>
          </div>
        </Col>
        <Col xs={{ span: 24 }} lg={{ span: 16 }}>
          <Flex justify="end" style={{ marginBottom: "1rem" }}>
            <Button
              type="default"
              onClick={() => navigate("/profile")}
              style={{
                background: "#ffffff",
                border: "1px solid #d1d5db",
                borderRadius: "12px",
              }}
            >
              <ArrowLeft size={18} weight="bold" /> Go Back
            </Button>
          </Flex>
          <div className="glass-card" style={{ padding: "2rem" }}>
            <EditProfileForm data={data?.data} />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EditProfilePage;

const EditProfileForm = ({ data }: { data: any }) => {
  const navigate = useNavigate();
  const [updateProfile] = useUpdateProfileMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: data });

  const onSubmit = async (data: any) => {
    delete data._id;
    delete data.createdAt;
    delete data.updatedAt;
    delete data.__v;

    for (const key in data) {
      if (
        data[key] === "" ||
        data[key] === undefined ||
        data[key] === null ||
        !data[key]
      ) {
        delete data[key];
      }
    }

    const toastId = toast.loading("Updating profile...");
    try {
      const res = await updateProfile(data).unwrap();

      if (res.success) {
        toast.success("Profile updated successfully", { id: toastId });
        navigate("/profile");
      }
    } catch (error) {
      toast.error("Failed to update profile", { id: toastId });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {profileInputFields.map((input) => (
        <CustomInput
          key={input.id}
          name={input.name}
          errors={errors}
          label={input.label}
          register={register}
          required={false}
        />
      ))}

      <Flex justify="center" style={{ marginTop: "1.5rem" }}>
        <Button
          htmlType="submit"
          type="primary"
          className="gradient-bg"
          style={{
            textTransform: "uppercase",
            fontWeight: "bold",
            borderRadius: "12px",
            height: "44px",
            padding: "0 2rem",
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
            border: "none",
          }}
        >
          Update Profile
        </Button>
      </Flex>
    </form>
  );
};
