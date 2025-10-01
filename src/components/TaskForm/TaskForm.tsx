import React, { useEffect } from 'react';
import { Form, Input, Select, DatePicker, Button, Modal, message } from 'antd';
import dayjs from 'dayjs';
import type { Task } from '../../types/Task';
import './TaskForm.css';

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: Task) => void;
  editingTask?: Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ open, onClose, onSubmit, editingTask }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingTask) {
      form.setFieldsValue({
        name: editingTask.name,
        description: editingTask.description,
        topic: editingTask.topic,
        status: editingTask.status,
        deadline: dayjs(editingTask.deadline),
      });
    } else {
      form.resetFields();
    }
  }, [editingTask, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const deadline = values.deadline.format('YYYY-MM-DD HH:mm');
      if (dayjs(deadline).isBefore(dayjs())) {
        message.error('Thời gian không hợp lệ, vui lòng chọn lại.');
        return;
      }
      const newTask: Task = {
        id: editingTask ? editingTask.id : Date.now(),
        ...values,
        deadline,
        status: editingTask ? values.status : 'to-do',
      };
      onSubmit(newTask);
      onClose();
    }).catch(() => {
      message.error('Vui lòng điền đủ thông tin yêu cầu.');
    });
  };

  return (
    <Modal
      title={editingTask ? 'Sửa Công Việc' : 'Thêm Công Việc Mới'}
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose} className="modal-cancel-btn">Thoát</Button>,
        <Button key="submit" type="primary" onClick={handleSubmit} className="modal-submit-btn">Đồng ý</Button>,
      ]}
      className="task-modal"
    >
      <Form form={form} layout="vertical" className="task-form">
        <Form.Item name="name" label="Tên Công Việc" rules={[{ required: true, message: 'Tên công việc là bắt buộc!' }]}>
          <Input placeholder="Nhập tên công việc (ví dụ: Hoàn thành báo cáo)" />
        </Form.Item>
        <Form.Item name="description" label="Mô Tả">
          <Input.TextArea placeholder="Nhập mô tả chi tiết (tùy chọn)" />
        </Form.Item>
        <Form.Item name="topic" label="Chủ Đề" rules={[{ required: true, message: 'Chủ đề là bắt buộc!' }]}>
          <Select placeholder="Chọn chủ đề">
            <Select.Option value="Work">Công Việc</Select.Option>
            <Select.Option value="Personal">Cá Nhân</Select.Option>
            <Select.Option value="Study">Học Tập</Select.Option>
          </Select>
        </Form.Item>
        {editingTask && (
          <Form.Item name="status" label="Trạng Thái" rules={[{ required: true, message: 'Trạng thái là bắt buộc!' }]}>
            <Select placeholder="Chọn trạng thái">
              <Select.Option value="to-do">Chờ Làm</Select.Option>
              <Select.Option value="in-progress">Đang Làm</Select.Option>
              <Select.Option value="done">Hoàn Thành</Select.Option>
            </Select>
          </Form.Item>
        )}
        <Form.Item name="deadline" label="Ngày Hết Hạn" rules={[{ required: true, message: 'Ngày hết hạn là bắt buộc!' }]}>
          <DatePicker showTime format="YYYY-MM-DD HH:mm" placeholder="Chọn ngày và giờ (ví dụ: 2023-10-01 14:00)" style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskForm;