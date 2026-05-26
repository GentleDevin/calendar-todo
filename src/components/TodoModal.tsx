import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { TodoItem } from '../types';

interface TodoModalProps {
  date: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (todo: Partial<TodoItem>) => void;
  existingTodos: TodoItem[];
  // 当 mode 为 'popover' 时，position 用于在屏幕坐标定位弹出窗口
  mode?: 'modal' | 'popover';
  position?: { x: number; y: number } | null;
}

export const TodoModal: React.FC<TodoModalProps> = ({
  date,
  isOpen,
  onClose,
  onSubmit,
  existingTodos,
  mode = 'modal',
  position = null,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title,
      description,
      priority,
      date,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');
    onClose();
  };

  if (!isOpen) return null;

  // Popover 模式：小型无遮罩的浮动窗口，定位在 position 附近
  if (mode === 'popover' && position) {
    const style: React.CSSProperties = {
      position: 'fixed',
      left: position.x + 8,
      top: position.y + 8,
      zIndex: 60,
      minWidth: 260,
      maxWidth: 360,
    };

    return (
      <div style={style} className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-3 border-b border-gray-200">
          <h3 className="text-sm font-semibold">新建日程</h3>
          <div className="text-xs text-gray-500">{new Date(date).toLocaleDateString('zh-CN')}</div>
        </div>
        <div className="p-3">
          {/* 现有待办 简化显示 */}
          {existingTodos.length > 0 && (
            <div className="mb-2 text-xs text-gray-600">
              已有 {existingTodos.length} 项日程
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="新增日程..."
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm text-gray-700"
              >
                取消
              </button>
              <button
                type="submit"
                className="flex-1 px-2 py-1 bg-blue-500 text-white rounded text-sm"
              >
                添加
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // 默认 modal 模式（居中大窗口）
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            {new Date(date).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* 现有待办 */}
        {existingTodos.length > 0 && (
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold text-sm text-gray-700 mb-2">
              该日期的待办事项
            </h3>
            <div className="space-y-2">
              {existingTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="text-sm p-2 bg-white rounded border border-gray-200"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        todo.priority === 'high'
                          ? 'bg-red-500'
                          : todo.priority === 'medium'
                          ? 'bg-yellow-500'
                          : 'bg-blue-500'
                      }`}
                    />
                    <span
                      className={
                        todo.completed ? 'line-through text-gray-400' : ''
                      }
                    >
                      {todo.title}
                    </span>
                  </div>
                  {todo.description && (
                    <div className="text-xs text-gray-500 mt-1 ml-3">
                      {todo.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 表单 */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              待办事项 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入待办事项..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              描述
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="输入待办事项描述（可选）..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              优先级
            </label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    priority === p
                      ? p === 'high'
                        ? 'bg-red-500 text-white'
                        : p === 'medium'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {p === 'high' ? '高' : p === 'medium' ? '中' : '低'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              添加待办
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
