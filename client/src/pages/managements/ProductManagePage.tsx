import { Pencil, Trash } from "@phosphor-icons/react";
import type { PaginationProps, TableColumnsType } from "antd";
import { Button, Col, Flex, Modal, Pagination, Row, Table, Tag } from "antd";
import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import {
  useAddStockMutation,
  useDeleteProductMutation,
  useGetAllProductsQuery,
  useUpdateProductMutation,
} from "../../redux/features/management/productApi";
import { ICategory, IProduct } from "../../types/product.types";
import ProductManagementFilter from "../../components/query-filters/ProductManagementFilter";
import CustomInput from "../../components/CustomInput";
import toastMessage from "../../lib/toastMessage";
import { useGetAllCategoriesQuery } from "../../redux/features/management/categoryApi";
import { useGetAllSellerQuery } from "../../redux/features/management/sellerApi";
import { useGetAllBrandsQuery } from "../../redux/features/management/brandApi";
import { useCreateSaleMutation } from "../../redux/features/management/saleApi";
import { Spinner } from "@phosphor-icons/react";
import formatCurrency from "../../utils/formatCurrency";

const ProductManagePage = () => {
  const [current, setCurrent] = useState(1);
  const [query, setQuery] = useState({
    name: "",
    category: "",
    brand: "",
    limit: 10,
  });

  const { data: products, isFetching } = useGetAllProductsQuery(query);

  const onChange: PaginationProps["onChange"] = (page) => {
    setCurrent(page);
  };

  const tableData = products?.data?.map((product: IProduct) => ({
    key: product._id,
    name: product.name,
    category: product.category,
    categoryName: product.category.name,
    price: product.price,
    stock: product.stock,
    seller: product?.seller,
    sellerName: product?.seller?.name || "DELETED SELLER",
    brand: product.brand,
    size: product.size,
    description: product.description,
  }));

  const columns: TableColumnsType<any> = [
    {
      title: "Product Name",
      key: "name",
      dataIndex: "name",
    },
    {
      title: "Category",
      key: "categoryName",
      dataIndex: "categoryName",
      align: "center",
    },
    {
      title: "price",
      key: "price",
      dataIndex: "price",
      align: "center",
      render: (value: number) => formatCurrency(value),
    },
    {
      title: "stock",
      key: "stock",
      dataIndex: "stock",
      align: "center",
    },
    {
      title: "Purchase From",
      key: "sellerName",
      dataIndex: "sellerName",
      align: "center",
      render: (sellerName: string) => {
        if (sellerName === "DELETED SELLER")
          return <Tag color="red">{sellerName}</Tag>;
        return <Tag color="green">{sellerName}</Tag>;
      },
    },
    {
      title: "Action",
      key: "x",
      align: "center",
      render: (item) => {
        return (
          <div style={{ display: "flex" }}>
            <SellProductModal product={item} />
            <AddStockModal product={item} />
            <UpdateProductModal product={item} />
            <DeleteProductModal id={item.key} />
          </div>
        );
      },
      width: "1%",
    },
  ];

  return (
    <div className="fade-in">
      <ProductManagementFilter query={query} setQuery={setQuery} />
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
          current={current}
          onChange={onChange}
          defaultPageSize={query.limit}
          total={products?.meta?.total}
        />
      </Flex>
    </div>
  );
};

/**
 * Sell Product Modal
 */
const SellProductModal = ({
  product,
}: {
  product: IProduct & { key: string };
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();
  const [saleProduct, { isLoading }] = useCreateSaleMutation();

  const onSubmit = async (data: FieldValues) => {
    const payload = {
      product: product.key,
      productName: product.name,
      productPrice: product.price,
      quantity: Number(data.quantity),
      buyerName: data.buyerName,
      date: data.date,
    };
    try {
      const res = await saleProduct(payload).unwrap();
      if (res.statusCode === 201) {
        toastMessage({ icon: "success", text: res.message });
        reset();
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
        className="table-btn gradient-bg"
        style={{ border: "none" }}
      >
        Sell
      </Button>
      <Modal
        title="Sell Product"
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
            name="date"
            label="Selling date"
            errors={errors}
            required={true}
            register={register}
            type="date"
          />
          <CustomInput
            name="quantity"
            label="Quantity"
            errors={errors}
            required={true}
            register={register}
            type="number"
          />
          <Flex justify="center" style={{ marginTop: "1rem" }}>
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
              Sell Product
            </Button>
          </Flex>
        </form>
      </Modal>
    </>
  );
};

/**
 * Add Stock Modal
 */
const AddStockModal = ({
  product,
}: {
  product: IProduct & { key: string };
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { handleSubmit, register, reset } = useForm();
  const [addToStock, { isLoading }] = useAddStockMutation();

  const onSubmit = async (data: FieldValues) => {
    const payload = {
      stock: Number(data.stock),
      seller: product.seller,
    };

    try {
      const res = await addToStock({ id: product.key, payload }).unwrap();
      if (res.statusCode === 200) {
        toastMessage({ icon: "success", text: res.message });
        reset();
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
        className="table-btn"
        style={{
          background: "linear-gradient(135deg, #3b82f6, #2563eb)",
          border: "none",
        }}
      >
        Add Stock
      </Button>
      <Modal
        title="Add Product to Stock"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)} style={{ margin: "2rem" }}>
          <CustomInput
            name="stock"
            label="Add Stock"
            register={register}
            type="number"
          />
          <Flex justify="center" style={{ marginTop: "1rem" }}>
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
              Submit
            </Button>
          </Flex>
        </form>
      </Modal>
    </>
  );
};

/**
 * Update Product Modal
 */
const UpdateProductModal = ({
  product,
}: {
  product: IProduct & { key: string };
}) => {
  const [updateProduct] = useUpdateProductMutation();
  const { data: categories } = useGetAllCategoriesQuery(undefined);
  const { data: sellers, isLoading: isSellerLoading } =
    useGetAllSellerQuery(undefined);
  const { data: brands } = useGetAllBrandsQuery(undefined);

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: product.name,
      price: product.price,
      seller: product?.seller?._id,
      category: product.category._id,
      brand: product.brand?._id,
      description: product.description,
      size: product.size,
    },
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSubmit = async (data: FieldValues) => {
    try {
      const res = await updateProduct({
        id: product.key,
        payload: data,
      }).unwrap();
      if (res.statusCode === 200) {
        toastMessage({ icon: "success", text: res.message });
        reset();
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
          background: "linear-gradient(135deg, #10b981, #059669)",
          border: "none",
        }}
      >
        <Pencil size={16} weight="bold" />
      </Button>
      <Modal
        title="Update Product Info"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            name="name"
            errors={errors}
            label="Name"
            register={register}
            required={true}
          />
          <CustomInput
            errors={errors}
            label="Price"
            type="number"
            name="price"
            register={register}
            required={true}
          />
          <Row>
            <Col xs={{ span: 23 }} lg={{ span: 6 }}>
              <label htmlFor="Size" className="label">
                Seller
              </label>
            </Col>
            <Col xs={{ span: 23 }} lg={{ span: 18 }}>
              <select
                disabled={isSellerLoading}
                {...register("seller", { required: true })}
                className={`input-field ${
                  errors["seller"] ? "input-field-error" : ""
                }`}
              >
                <option value="">Select Seller*</option>
                {sellers?.data.map((item: ICategory) => (
                  <option value={item._id} key={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Col>
          </Row>

          <Row>
            <Col xs={{ span: 23 }} lg={{ span: 6 }}>
              <label htmlFor="Size" className="label">
                Category
              </label>
            </Col>
            <Col xs={{ span: 23 }} lg={{ span: 18 }}>
              <select
                {...register("category", { required: true })}
                className={`input-field ${
                  errors["category"] ? "input-field-error" : ""
                }`}
              >
                <option value="">Select Category*</option>
                {categories?.data.map((item: ICategory) => (
                  <option value={item._id} key={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Col>
          </Row>

          <Row>
            <Col xs={{ span: 23 }} lg={{ span: 6 }}>
              <label htmlFor="Size" className="label">
                Brand
              </label>
            </Col>
            <Col xs={{ span: 23 }} lg={{ span: 18 }}>
              <select
                {...register("brand")}
                className={`input-field ${
                  errors["brand"] ? "input-field-error" : ""
                }`}
              >
                <option value="">Select brand</option>
                {brands?.data.map((item: ICategory) => (
                  <option value={item._id} key={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Col>
          </Row>

          <CustomInput
            label="Description"
            name="description"
            register={register}
          />

          <Row>
            <Col xs={{ span: 23 }} lg={{ span: 6 }}>
              <label htmlFor="Size" className="label">
                Size
              </label>
            </Col>
            <Col xs={{ span: 23 }} lg={{ span: 18 }}>
              <select className={`input-field`} {...register("size")}>
                <option value="">Select Product Size</option>
                <option value="SMALL">Small</option>
                <option value="MEDIUM">Medium</option>
                <option value="LARGE">Large</option>
              </select>
            </Col>
          </Row>
          <Flex justify="center">
            <Button
              htmlType="submit"
              type="primary"
              className="gradient-bg"
              style={{
                textTransform: "uppercase",
                fontWeight: "bold",
                borderRadius: "12px",
                height: "40px",
                padding: "0 2rem",
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
                border: "none",
              }}
            >
              Update
            </Button>
          </Flex>
        </form>
      </Modal>
    </>
  );
};

/**
 * Delete Product Modal
 */
const DeleteProductModal = ({ id }: { id: string }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteProduct] = useDeleteProductMutation();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteProduct(id).unwrap();
      if (res.statusCode === 200) {
        toastMessage({ icon: "success", text: res.message });
        handleCancel();
      }
    } catch (error: any) {
      handleCancel();
      toastMessage({ icon: "error", text: error.data.message });
    }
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
        title="Delete Product"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h2 style={{ color: "#1f2937", marginBottom: "0.5rem" }}>
            Are you sure you want to delete this product?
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

export default ProductManagePage;
