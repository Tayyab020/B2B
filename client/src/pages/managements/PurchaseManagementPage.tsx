import { Trash, Pencil } from "@phosphor-icons/react";
import type { PaginationProps, TableColumnsType } from "antd";
import { Button, Flex, Modal, Pagination, Table } from "antd";
import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import {
  useDeletePurchaseMutation,
  useGetAllPurchasesQuery,
  useUpdatePurchaseMutation,
} from "../../redux/features/management/purchaseApi";
import { IPurchase } from "../../types/purchase.types";
import formatDate from "../../utils/formatDate";
import toastMessage from "../../lib/toastMessage";
import SearchInput from "../../components/SearchInput";
import formatCurrency from "../../utils/formatCurrency";
import CustomInput from "../../components/CustomInput";
import { Spinner } from "@phosphor-icons/react";

const PurchaseManagementPage = () => {
  const [query, setQuery] = useState({
    page: 1,
    limit: 10,
    search: "",
  });

  const { data, isFetching } = useGetAllPurchasesQuery(query);

  const onChange: PaginationProps["onChange"] = (page) => {
    setQuery((prev) => ({ ...prev, page: page }));
  };

  const tableData = data?.data?.map((purchase: IPurchase) => ({
    key: purchase._id,
    sellerName: purchase.sellerName,
    productName: purchase.productName,
    price: purchase.unitPrice,
    quantity: purchase.quantity,
    totalPrice: purchase.totalPrice,
    paid: purchase.paid || 0,
    due: purchase.totalPrice - (purchase.paid || 0),
    date: formatDate(purchase.createdAt),
    originalDate: purchase.createdAt, // Keep original date for editing
  }));

  const columns: TableColumnsType<any> = [
    {
      title: "Seller Name",
      key: "sellerName",
      dataIndex: "sellerName",
    },
    {
      title: "Product Name",
      key: "productName",
      dataIndex: "productName",
    },
    {
      title: "Price(per unit)",
      key: "price",
      dataIndex: "price",
      align: "center",
      render: (value: number) => formatCurrency(value),
    },
    {
      title: "Quantity",
      key: "quantity",
      dataIndex: "quantity",
      align: "center",
    },
    {
      title: "Total Price",
      key: "totalPrice",
      dataIndex: "totalPrice",
      align: "center",
      render: (value: number) => formatCurrency(value),
    },
    {
      title: "Due",
      key: "due",
      dataIndex: "due",
      align: "center",
      render: (value: number) => formatCurrency(value),
    },
    {
      title: "Date",
      key: "date",
      dataIndex: "date",
      align: "center",
    },
    {
      title: "Action",
      key: "x",
      align: "center",
      render: (item) => {
        return (
          <div style={{ display: "flex" }}>
            <UpdateModal purchase={item} />
            <DeleteModal id={item.key} />
          </div>
        );
      },
      width: "1%",
    },
  ];

  return (
    <div className="fade-in">
      <Flex justify="end" style={{ marginBottom: "1rem" }}>
        <SearchInput setQuery={setQuery} placeholder="Search Purchase..." />
      </Flex>
      <div
        className="glass-card"
        style={{ padding: "1rem", marginBottom: "1rem" }}
      >
        <Table
          size="small"
          loading={isFetching}
          columns={columns}
          dataSource={tableData}
          pagination={false}
        />
      </div>
      <Flex justify="center" style={{ marginTop: "1rem" }}>
        <Pagination
          current={query.page}
          onChange={onChange}
          defaultPageSize={query.limit}
          total={data?.meta?.total}
        />
      </Flex>
    </div>
  );
};

/**
 * Update Modal
 */
const UpdateModal = ({
  purchase,
}: {
  purchase: {
    key: string;
    sellerName: string;
    productName: string;
    price: number;
    quantity: number;
    paid: number;
    originalDate: string;
  };
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatePurchase, { isLoading }] = useUpdatePurchaseMutation();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      unitPrice: purchase.price || 0,
      quantity: purchase.quantity || 0,
      paid: purchase.paid || 0,
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const payload: any = {};

      // Only include fields that have changed
      const currentPrice = Number(data.unitPrice);
      const originalPrice = Number(purchase.price);
      if (Math.abs(currentPrice - originalPrice) > 0.01) {
        payload.unitPrice = currentPrice;
      }

      if (Number(data.quantity) !== purchase.quantity) {
        payload.quantity = Number(data.quantity);
      }

      const currentPaid = Number(data.paid) || 0;
      if (Math.abs(currentPaid - purchase.paid) > 0.01) {
        payload.paid = currentPaid;
      }

      // Only make API call if there are changes
      if (Object.keys(payload).length > 0) {
        const res = await updatePurchase({
          id: purchase.key,
          payload,
        }).unwrap();
        if (res.statusCode === 200) {
          toastMessage({ icon: "success", text: res.message });
          reset();
          handleCancel();
        }
      } else {
        toastMessage({ icon: "info", text: "No changes detected" });
      }
    } catch (error: any) {
      handleCancel();
      toastMessage({
        icon: "error",
        text: error.data?.message || "Failed to update purchase",
      });
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
    // Reset form with current values when opening modal
    reset({
      unitPrice: purchase.price || 0,
      quantity: purchase.quantity || 0,
      paid: purchase.paid || 0,
    });
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    reset();
  };

  return (
    <>
      <Button
        onClick={showModal}
        type="primary"
        className="table-btn-small"
        style={{
          background: "linear-gradient(135deg, #10b981, #059669)",
          border: "none",
        }}
      >
        <Pencil size={16} weight="bold" />
      </Button>
      <Modal
        title="Update Purchase Information"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "1rem" }}>
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.75rem",
              background: "#f3f4f6",
              borderRadius: "8px",
            }}
          >
            <div
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                marginBottom: "0.25rem",
              }}
            >
              Seller
            </div>
            <div style={{ fontWeight: 600, color: "#1f2937" }}>
              {purchase.sellerName}
            </div>
          </div>
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.75rem",
              background: "#f3f4f6",
              borderRadius: "8px",
            }}
          >
            <div
              style={{
                fontSize: "0.875rem",
                color: "#6b7280",
                marginBottom: "0.25rem",
              }}
            >
              Product
            </div>
            <div style={{ fontWeight: 600, color: "#1f2937" }}>
              {purchase.productName}
            </div>
          </div>
          <CustomInput
            name="unitPrice"
            label="Price (per unit)"
            errors={errors}
            required={true}
            register={register}
            type="number"
          />
          <CustomInput
            name="quantity"
            label="Quantity"
            errors={errors}
            required={true}
            register={register}
            type="number"
          />
          <CustomInput
            name="paid"
            label="Paid Amount"
            errors={errors}
            required={false}
            register={register}
            type="number"
          />
          <Flex justify="center" style={{ marginTop: "1.5rem" }}>
            <Button
              htmlType="submit"
              type="primary"
              disabled={isLoading}
              className="gradient-bg"
              style={{
                borderRadius: "12px",
                height: "40px",
                padding: "0 2rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
                border: "none",
              }}
            >
              {isLoading && (
                <Spinner className="spin" size={18} weight="bold" />
              )}
              Update Purchase
            </Button>
          </Flex>
        </form>
      </Modal>
    </>
  );
};

/**
 * Delete Modal
 */
const DeleteModal = ({ id }: { id: string }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletePurchase] = useDeletePurchaseMutation();

  const handleDelete = async (id: string) => {
    try {
      const res = await deletePurchase(id).unwrap();
      if (res.statusCode === 200) {
        toastMessage({ icon: "success", text: res.message });
        handleCancel();
      }
    } catch (error: any) {
      handleCancel();
      toastMessage({ icon: "error", text: error.data.message });
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button
        onClick={showModal}
        type="primary"
        className="table-btn-small"
        style={{
          background: "linear-gradient(135deg, #ef4444, #dc2626)",
          border: "none",
        }}
      >
        <Trash size={16} weight="bold" />
      </Button>
      <Modal
        title="Delete Purchase"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h2 style={{ color: "#1f2937", marginBottom: "0.5rem" }}>
            Are you sure you want to delete this purchase?
          </h2>
          <h4 style={{ color: "#6b7280", fontWeight: 400 }}>
            You won't be able to revert it.
          </h4>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              marginTop: "1.5rem",
            }}
          >
            <Button
              onClick={handleCancel}
              type="primary"
              style={{
                background: "#ffffff",
                border: "1px solid #d1d5db",
                borderRadius: "12px",
                height: "40px",
                padding: "0 1.5rem",
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleDelete(id)}
              type="primary"
              style={{
                background: "linear-gradient(135deg, #ef4444, #dc2626)",
                border: "none",
                borderRadius: "12px",
                height: "40px",
                padding: "0 1.5rem",
                boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
              }}
            >
              Yes! Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PurchaseManagementPage;
