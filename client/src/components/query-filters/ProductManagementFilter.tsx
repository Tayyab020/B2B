import {Col, Flex, Row, Slider} from 'antd';
import React from 'react';
import {useGetAllCategoriesQuery} from '../../redux/features/management/categoryApi';
import {useGetAllBrandsQuery} from '../../redux/features/management/brandApi';

interface ProductManagementFilterProps {
  query: {name: string; category: string; brand: string; limit: number};
  setQuery: React.Dispatch<
    React.SetStateAction<{name: string; category: string; brand: string; limit: number}>
  >;
}

const ProductManagementFilter = ({query, setQuery}: ProductManagementFilterProps) => {
  const {data: categories} = useGetAllCategoriesQuery(undefined);
  const {data: brands} = useGetAllBrandsQuery(undefined);

  return (
    <Flex
      className='glass-card'
      style={{
        padding: '1.5rem',
        marginBottom: '1rem',
      }}
    >
      <Row gutter={[16, 16]} style={{width: '100%'}}>
        <Col xs={{span: 24}} md={{span: 8}}>
          <label style={{fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem', display: 'block'}}>
            Price Range
          </label>
          <Slider
            range
            step={100}
            max={20000}
            defaultValue={[1000, 5000]}
            onChange={(value) => {
              setQuery((prev) => ({
                ...prev,
                minPrice: value[0],
                maxPrice: value[1],
              }));
            }}
            styles={{
              track: {
                background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
              },
              handle: {
                borderColor: '#6366f1',
              },
              rail: {
                background: 'rgba(99, 102, 241, 0.2)',
              },
            }}
          />
        </Col>
        <Col xs={{span: 24}} md={{span: 8}}>
          <label style={{fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem', display: 'block'}}>
            Search by product name
          </label>
          <input
            type='text'
            value={query.name}
            className='input-field'
            placeholder='Search by Product Name'
            onChange={(e) => setQuery((prev) => ({...prev, name: e.target.value}))}
          />
        </Col>
        <Col xs={{span: 24}} md={{span: 4}}>
          <label style={{fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem', display: 'block'}}>
            Filter by Category
          </label>
          <select
            name='category'
            className='input-field'
            defaultValue={query.category}
            onChange={(e) => setQuery((prev) => ({...prev, category: e.target.value}))}
            onBlur={(e) => setQuery((prev) => ({...prev, category: e.target.value}))}
          >
            <option value=''>Filter by Category</option>
            {categories?.data?.map((category: {_id: string; name: string}) => (
              <option value={category._id} key={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </Col>
        <Col xs={{span: 24}} md={{span: 4}}>
          <label style={{fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem', display: 'block'}}>
            Filter by Brand
          </label>
          <select
            name='Brand'
            className='input-field'
            defaultValue={query.brand}
            onChange={(e) => setQuery((prev) => ({...prev, brand: e.target.value}))}
            onBlur={(e) => setQuery((prev) => ({...prev, brand: e.target.value}))}
          >
            <option value=''>Filter by Brand</option>
            {brands?.data?.map((brand: {_id: string; name: string}) => (
              <option value={brand._id} key={brand._id}>
                {brand.name}
              </option>
            ))}
          </select>
        </Col>
      </Row>
    </Flex>
  );
};

export default ProductManagementFilter;
