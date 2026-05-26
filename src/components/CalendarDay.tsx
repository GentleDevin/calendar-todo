import React from 'react';
import { FiPlus, FiTrash2, FiCheck } from 'react-icons/fi';
import { DateInfo, TodoItem } from '../types';
import { formatDateToString } from '../utils/dateUtils';

interface CalendarDayProps {
  date: Date;
  dateInfo: DateInfo;
  todos: TodoItem[];
  isCurrentMonth: boolean;
  isToday: boolean;
  onAddTodo: (date: string, x?: number, y?: number) => void;
  onRemoveTodo: (id: string) => void;
  onToggleTodo: (id: string) => void;
  onSelectDate: (date: string) => void;
}

export const CalendarDay: React.FC<CalendarDayProps> = ({
  date,
  dateInfo,
  todos,
  isCurrentMonth,
  isToday,
  onAddTodo,
  onRemoveTodo,
  onToggleTodo,
  onSelectDate,
}) => {
  const dateString = formatDateToString(date);
  const dayNum = date.getDate();

  // 背景样式：周末灰色、今天高亮、其他白色
  let bgClass = 'bg-white';
  if (isToday) {
    bgClass = 'bg-blue-50 border-2 border-blue-400';
  } else if (dateInfo.isWeekend && isCurrentMonth) {
    bgClass = 'bg-gray-100';
  }

  if (!isCurrentMonth) {
    bgClass = 'bg-gray-50 text-gray-400';
  }

  return (
    <div
      className={`
        p-3 min-h-[140px] border border-gray-200 cursor-pointer
        transition-all duration-200 hover:shadow-md
        ${bgClass}
      `}
      onClick={() => onSelectDate(dateString)}
      onContextMenu={(e) => {
        e.preventDefault();
        onAddTodo(dateString, e.clientX, e.clientY);
      }}
    >
      {/* 日期和节气/假期信息 */}
      <div className="mb-2">
        <div className="flex items-center gap-2">
          <div className="text-lg font-bold text-gray-800">{dayNum}</div>
          {isToday && (
            <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-semibold">
              今天
            </span>
          )}
        </div>
        <div className="text-xs text-purple-600 mt-1">{dateInfo.lunar}</div>

        {dateInfo.holiday && (
          <div className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded mt-1 font-semibold">
            {dateInfo.holiday}
          </div>
        )}

        {dateInfo.solarTerm && !dateInfo.holiday && (
          <div className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded mt-1">
            {dateInfo.solarTerm}
          </div>
        )}
      </div>

      {/* 待办事项 */}
      <div className="space-y-1 mb-2">
        {todos.slice(0, 2).map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-1 text-xs p-1 bg-blue-50 rounded group"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleTodo(todo.id);
              }}
              className={`flex-shrink-0 w-4 h-4 border rounded ${
                todo.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-blue-400'
              }`}
            >
              {todo.completed && (
                <FiCheck className="w-3 h-3 text-white" />
              )}
            </button>
            <span
              className={`flex-1 truncate ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
              }`}
            >
              {todo.title}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveTodo(todo.id);
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <FiTrash2 className="w-3 h-3 text-red-500" />
            </button>
          </div>
        ))}
        {todos.length > 2 && (
          <div className="text-xs text-gray-500">
            +{todos.length - 2} 更多
          </div>
        )}
      </div>

      {/* 添加按钮 */}
      <button
        onClick={(e) => {
          e.stopPropagation();
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          onAddTodo(dateString, e.clientX, e.clientY);
        }}
        title="右键新建日程"
        className="w-full flex items-center justify-center gap-1 text-xs py-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
      >
        <FiPlus className="w-3 h-3" />
      </button>
    </div>
  );
};
