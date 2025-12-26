import { Trash, Pencil } from "@phosphor-icons/react";
import type { PaginationProps, TableColumnsType } from "antd";
import { Button, Flex, Modal, Pagination, Table } from "antd";
import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import SearchInput from "../../components/SearchInput";
import toastMessage from "../../lib/toastMessage";
import {
  useDeleteSaleMutation,
  useGetAllSaleQuery,
  useUpdateSaleMutation,
} from "../../redux/features/management/saleApi";
import { ITableSale } from "../../types/sale.type";
import formatDate from "../../utils/formatDate";
import formatCurrency from "../../utils/formatCurrency";
import CustomInput from "../../components/CustomInput";
import { Spinner } from "@phosphor-icons/react";

const SaleManagementPage = () => {
  const [query, setQuery] = useState({
    page: 1,
    limit: 10,
    search: "",
  });

  const { data, isFetching } = useGetAllSaleQuery(query);

  const onChange: PaginationProps["onChange"] = (page) => {
    setQuery((prev) => ({ ...prev, page: page }));
  };

  const tableData = data?.data?.map((sale: ITableSale) => ({
    key: sale._id,
    productName: sale.productName,
    productPrice: sale.productPrice,
    buyerName: sale.buyerName,
    quantity: sale.quantity,
    totalPrice: sale.totalPrice,
    date: formatDate(sale.date),
    originalDate: sale.date, // Keep original date for editing
    productId: sale.product._id, // Keep product ID for editing
  }));

  const columns: TableColumnsType<any> = [
    {
      title: "Product Name",
      key: "productName",
      dataIndex: "productName",
    },
    {
      title: "Product Price",
      key: "productPrice",
      dataIndex: "productPrice",
      align: "center",
      render: (value: number) => formatCurrency(value),
    },
    {
      title: "Buyer Name",
      key: "buyerName",
      dataIndex: "buyerName",
      align: "center",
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
      title: "Selling Date",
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
            <UpdateModal sale={item} />
            <DeleteModal id={item.key} />
          </div>
        );
      },
      width: "1%",
    },
  ];

  // const onDateChange: DatePickerProps['onChange'] = (_date, dateString) => {
  //   setDate(dateString as string);
  // };

  return (
    <div className="fade-in">
      <Flex justify="end" style={{ marginBottom: "1rem", gap: 4 }}>
        <SearchInput
          setQuery={setQuery}
          placeholder="Search Sold Products..."
        />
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
  sale,
}: {
  sale: {
    key: string;
    buyerName: string;
    quantity: number;
    productPrice: number;
    originalDate: string;
    productId: string;
  };
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updateSale, { isLoading }] = useUpdateSaleMutation();
  // Helper function to format date for input
  const formatDateForInput = (dateString: string): string => {
    if (!dateString) return "";
    // If already in YYYY-MM-DD format, return as is
    if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return dateString;
    }
    // If ISO format, extract date part
    if (dateString.includes("T")) {
      return dateString.split("T")[0];
    }
    // Try to parse and format
    try {
      const date = new Date(dateString);
      return date.toISOString().split("T")[0];
    } catch {
      return "";
    }
  };

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      buyerName: sale.buyerName || "",
      quantity: sale.quantity || 0,
      price: sale.productPrice || 0,
      date: formatDateForInput(sale.originalDate),
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const payload: any = {};

      // Only include fields that have changed
      if (data.buyerName !== sale.buyerName) {
        payload.buyerName = data.buyerName;
      }
      if (Number(data.quantity) !== sale.quantity) {
        payload.quantity = Number(data.quantity);
      }
      // Compare prices with proper number conversion and handle floating point precision
      const currentPrice = Number(data.price);
      const originalPrice = Number(sale.productPrice);
      if (Math.abs(currentPrice - originalPrice) > 0.01) {
        payload.price = currentPrice;
      }
      const formattedOriginalDate = formatDateForInput(sale.originalDate);
      if (data.date !== formattedOriginalDate) {
        payload.date = data.date;
      }

      // Only make API call if there are changes
      if (Object.keys(payload).length > 0) {
        const res = await updateSale({ id: sale.key, payload }).unwrap();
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
        text: error.data?.message || "Failed to update sale",
      });
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
    // Reset form with current values when opening modal
    reset({
      buyerName: sale.buyerName || "",
      quantity: sale.quantity || 0,
      price: sale.productPrice || 0,
      date: formatDateForInput(sale.originalDate),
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
        title="Update Sale Information"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "1rem" }}>
          <CustomInput
            name="buyerName"
            label="Buyer Name"
            errors={errors}
            required={true}
            register={register}
            type="text"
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
            name="price"
            label="Price (per unit)"
            errors={errors}
            required={true}
            register={register}
            type="number"
          />
          <CustomInput
            name="date"
            label="Selling Date"
            errors={errors}
            required={true}
            register={register}
            type="date"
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
              Update Sale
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
  const [deleteSale] = useDeleteSaleMutation();

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteSale(id).unwrap();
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
        title="Delete Sale"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h2 style={{ color: "#1f2937", marginBottom: "0.5rem" }}>
            Are you sure you want to delete this sale?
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

export default SaleManagementPage;
