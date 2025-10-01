import React, { useState, useEffect } from 'react';
import { Layout, message, Row, Col } from 'antd';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import TaskForm from './components/TaskForm/TaskForm';
import TaskTable from './components/TaskTable/TaskTable';
import Filters from './components/Filters/Filters';
import type { Task } from './types/Task';
import dayjs from 'dayjs';
import './globalStyles.css'; // Import file CSS mới

const { Content } = Layout;

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);
  const [filterDates, setFilterDates] = useState<[string, string] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    console.log('Loading from localStorage:', savedTasks);
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Error parsing localStorage:', error);
        setTasks([]);
      }
    }
    setIsInitialLoad(false);
  }, []);

  useEffect(() => {
    if (!isInitialLoad) {
      console.log('Saving to localStorage:', JSON.stringify(tasks));
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    applyFilters();
  }, [tasks, isInitialLoad]);

  useEffect(() => {
    applyFilters();
  }, [search, filterStatus, filterDates]);

  const applyFilters = () => {
    let temp = tasks;
    if (search) {
      temp = temp.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (filterStatus) {
      temp = temp.filter((t) => t.status === filterStatus);
    }
    if (filterDates) {
      const [start, end] = filterDates;
      temp = temp.filter((t) => dayjs(t.deadline).isAfter(dayjs(start)) && dayjs(t.deadline).isBefore(dayjs(end).endOf('day')));
    }
    setFilteredTasks(temp);
    setCurrentPage(1);
  };

  const handleSubmit = (task: Task) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
      message.success('Đã cập nhật công việc!');
      setEditingTask(null);
    } else {
      setTasks([...tasks, task]);
      message.success('Đã thêm công việc!');
    }
    setOpen(false);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
    message.success('Đã xóa công việc!');
  };

  const handlePageChange = (page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  const handleReset = () => {
    setSearch('');
    setFilterStatus(undefined);
    setFilterDates(null);
    applyFilters(); // Gọi lại applyFilters để cập nhật ngay lập tức
  };

  const paginatedTasks = filteredTasks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <Router>
      <Layout>
        <Header onOpenSidebar={() => setOpen(true)} className="header" />
        <Content className="content">
          <Row>
            <Col span={24}>
              <div className="filter-section">
                <Filters
                  onSearch={setSearch}
                  onFilterStatus={(value) => setFilterStatus(value as string)}
                  onFilterDate={setFilterDates}
                  onReset={handleReset}
                  onAddTask={() => { setEditingTask(null); setOpen(true); }}
                  search={search} // Truyền giá trị search
                  filterStatus={filterStatus} // Truyền giá trị filterStatus
                  filterDates={filterDates} // Truyền giá trị filterDates
                />
              </div>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <div className="task-table-section">
                <TaskTable
                  tasks={paginatedTasks}
                  totalTasks={filteredTasks.length}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onPageChange={handlePageChange}
                  currentPage={currentPage}
                  pageSize={pageSize}
                />
              </div>
            </Col>
          </Row>
          <TaskForm
            open={open}
            onClose={() => { setOpen(false); setEditingTask(null); }}
            onSubmit={handleSubmit}
            editingTask={editingTask}
          />
        </Content>
      </Layout>
      <Routes>
        <Route path="/" element={<div />} />
      </Routes>
    </Router>
  );
};

export default App;