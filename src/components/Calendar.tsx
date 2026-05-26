import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiHome } from 'react-icons/fi';
import { CalendarDay } from './CalendarDay';
import { TodoModal } from './TodoModal';
import { getMonthWeeks, getDateInfo, formatDateToString } from '../utils/dateUtils';
import { useTodoStore } from '../hooks/useTodo';
import { TodoItem } from '../types';

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];
const MONTHS = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月'
];

export const Calendar: React.FC = () => {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalPosition, setModalPosition] = useState<{ x: number; y: number } | null>(null);

  const { addTodo, removeTodo, toggleTodo, getTodosByDate } = useTodoStore();

  const weeks = getMonthWeeks(currentYear, currentMonth);

  // 处理月份导航
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // 定位到今天
  const handleToday = () => {
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
    setSelectedDate(formatDateToString(today));
  };

  // 处理添加待办，支持右键传入屏幕坐标用于弹出定位
  const handleAddTodo = (dateString: string, x?: number, y?: number) => {
    setSelectedDate(dateString);
    setShowModal(true);
    setModalPosition(x != null && y != null ? { x, y } : null);
  };

  // 处理提交待办
  const handleSubmitTodo = (todoData: Partial<TodoItem>) => {
    const newTodo: TodoItem = {
      id: Date.now().toString(),
      date: todoData.date!,
      title: todoData.title!,
      description: todoData.description,
      completed: false,
      priority: todoData.priority || 'medium',
      createdAt: new Date().toISOString(),
    };
    addTodo(newTodo);
  };

  // 获取选中日期的待办事项
  const selectedTodos = selectedDate ? getTodosByDate(selectedDate) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              📅 现代化日历待办
            </h1>
            <p className="text-gray-600">
              {currentYear} 年 {MONTHS[currentMonth]}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleToday}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all font-medium text-gray-700 hover:bg-blue-50"
            >
              <FiHome className="w-5 h-5" />
              今天
            </button>
          </div>
        </div>

        {/* 月份导航 */}
        <div className="flex items-center justify-between mb-6 bg-white rounded-lg shadow-md p-4">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <h2 className="text-2xl font-bold text-gray-800">
            {currentYear} 年 {MONTHS[currentMonth]}
          </h2>

          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* 日历网格 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* 星期头 */}
          <div className="grid grid-cols-7 bg-gradient-to-r from-blue-500 to-purple-500">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-center font-bold text-white py-4 text-lg"
              >
                {day}
              </div>
            ))}
          </div>

          {/* 日期网格 */}
          <div className="grid grid-cols-7 gap-0">
            {weeks.map((week) =>
              week.map((date) => {
                const dateString = formatDateToString(date);
                const dateInfo = getDateInfo(date);
                const weekTodos = getTodosByDate(dateString);
                const dateIsCurrentMonth =
                  date.getMonth() === currentMonth &&
                  date.getFullYear() === currentYear;
                const dateIsToday =
                  dateString === formatDateToString(today);

                return (
                  <CalendarDay
                    key={dateString}
                    date={date}
                    dateInfo={dateInfo}
                    todos={weekTodos}
                    isCurrentMonth={dateIsCurrentMonth}
                    isToday={dateIsToday}
                    onAddTodo={handleAddTodo}
                    onRemoveTodo={removeTodo}
                    onToggleTodo={toggleTodo}
                      onSelectDate={(ds: string) => {
                        setSelectedDate(ds);
                      }}
                  />
                );
              })
            )}
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-bold text-gray-800 mb-2">📌 功能说明</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✅ 包含公历和农历</li>
              <li>🌞 显示24个节气</li>
              <li>🎉 标记重大节假日</li>
              <li>⚡ 周末背景置灰</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-bold text-gray-800 mb-2">📝 待办管理</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>右键日期添加待办</li>
              <li>✓ 点击复选框完成待办</li>
              <li>🗑️ 删除不需要的待办</li>
              <li>📊 支持优先级设置</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-bold text-gray-800 mb-2">🎨 设计特点</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>🎯 现代简洁风格</li>
              <li>🏠 一键返回今天</li>
              <li>💾 本地数据持久化</li>
              <li>📱 响应式设计</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 模态框 */}
      <TodoModal
        date={selectedDate || ''}
        isOpen={showModal}
        mode={modalPosition ? 'popover' : 'modal'}
        position={modalPosition}
        onClose={() => {
          setShowModal(false);
          setSelectedDate(null);
          setModalPosition(null);
        }}
        onSubmit={handleSubmitTodo}
        existingTodos={selectedTodos}
      />
    </div>
  );
};
