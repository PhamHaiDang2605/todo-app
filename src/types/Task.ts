export interface Task {
  id: number;  // Số ID duy nhất cho mỗi task
  name: string;  // Tên công việc (bắt buộc)
  description?: string;  // Mô tả (tùy chọn, dùng ?)
  topic: 'Work' | 'Personal' | 'Study';  // Fix cứng: Chỉ chấp nhận 3 giá trị này (union type)
  status: 'to-do' | 'in-progress' | 'done';  // Trạng thái (union type)
  deadline: string;  // Ngày hết hạn (string format 'YYYY-MM-DD HH:mm')
}