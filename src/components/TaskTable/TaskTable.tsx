import React from 'react';
import { Table, Button, Popconfirm, Tag } from 'antd';
import { EyeOutlined, DeleteOutlined } from '@ant-design/icons';
import type { Task } from '../../types/Task';

interface TaskTableProps {
  tasks: Task[];
  totalTasks: number;
  onViewDetail: (task: Task) => void;
  onDelete: (id: number) => void;
  onPageChange: (page: number, pageSize: number) => void;
  currentPage: number;
  pageSize: number;
}

const TaskTable: React.FC<TaskTableProps> = ({ tasks, totalTasks, onViewDetail, onDelete, onPageChange, currentPage, pageSize }) => {
  const columns = [
    {
      title: 'STT',
      render: (_: any, __: Task, index: number) => (currentPage - 1) * pageSize + index + 1,
      width: 60,
    },
    { 
      title: 'Tên', 
      dataIndex: 'name', 
      key: 'name', 
      ellipsis: true, 
      width: 200,
      render: (text: string) => <span>{text}</span> 
    },
    { title: 'Chủ Đề', dataIndex: 'topic', key: 'topic', width: 150 },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'done' ? 'green' : status === 'in-progress' ? 'blue' : 'red'}>
          {status === 'to-do' ? 'Chờ Làm' : status === 'in-progress' ? 'Đang Làm' : 'Hoàn Thành'}
        </Tag>
      ),
      width: 150,
    },
    { title: 'Ngày Hết Hạn', dataIndex: 'deadline', key: 'deadline', width: 200 },
    {
      title: 'Hành Động',
      key: 'actions',
      render: (_: any, record: Task) => (
        <>
          <Button type="link" icon={<EyeOutlined />} onClick={() => onViewDetail(record)} /> {/* Loại bỏ Popconfirm */}
          <Popconfirm title="Bạn chắc chắn xóa?" onConfirm={() => onDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </>
      ),
      width: 120,
    },
  ];

  return (
    <div className="task-table-container">
      <Table
        columns={columns}
        dataSource={tasks}
        rowKey="id"
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: totalTasks,
          pageSizeOptions: ['5', '10', '20'],
          showSizeChanger: true,
          onChange: onPageChange,
          showTotal: (total) => `Tổng ${total} công việc`,
        }}
        scroll={{ x: 880 }}
      />
    </div>
  );
};

export default TaskTable;