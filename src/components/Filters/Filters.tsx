import React from 'react';
import { Input, Select, DatePicker, Button, Row, Col } from 'antd';
import dayjs from 'dayjs';
const { RangePicker } = DatePicker;

interface FiltersProps {
  onSearch: (search: string) => void;
  onFilterStatus: (status: string) => void;
  onFilterDate: (dates: [string, string] | null) => void;
  onReset: () => void;
  onAddTask: () => void;
  search: string; // Thêm prop để đồng bộ giá trị tìm kiếm
  filterStatus: string | undefined; // Thêm prop để đồng bộ trạng thái
  filterDates: [string, string] | null; // Thêm prop để đồng bộ ngày
}

const Filters: React.FC<FiltersProps> = ({ 
  onSearch, 
  onFilterStatus, 
  onFilterDate, 
  onReset, 
  onAddTask,
  search,
  filterStatus,
  filterDates
}) => {
  return (
    <Row gutter={[16, 16]} className="filters-container">
      <Col span={6}>
        <Input 
          placeholder="Tìm theo tên công việc" 
          value={search} // Đồng bộ giá trị với state
          onChange={(e) => onSearch(e.target.value)} 
        />
      </Col>
      <Col span={6}>
        <Select 
          placeholder="Lọc theo trạng thái" 
          value={filterStatus} // Đồng bộ giá trị với state
          onChange={onFilterStatus} 
          allowClear
        >
          <Select.Option value="to-do">Chờ Làm</Select.Option>
          <Select.Option value="in-progress">Đang Làm</Select.Option>
          <Select.Option value="done">Hoàn Thành</Select.Option>
        </Select>
      </Col>
      <Col span={6}>
        <RangePicker 
          format="YYYY-MM-DD" 
          value={filterDates ? [dayjs(filterDates[0], 'YYYY-MM-DD'), dayjs(filterDates[1], 'YYYY-MM-DD')] : null} // Đồng bộ ngày
          placeholder={['Từ ngày', 'Đến ngày']} 
          onChange={(_dates, dateStrings) => onFilterDate(dateStrings as [string, string] | null)} 
        />
      </Col>
      <Col span={3}>
        <Button onClick={onReset}>Đặt Lại</Button>
      </Col>
      <Col span={3}>
        <Button type="primary" onClick={onAddTask}>
          Thêm công việc mới
        </Button>
      </Col>
    </Row>
  );
};

export default Filters;