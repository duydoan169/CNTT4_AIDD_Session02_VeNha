const { todayLocal } = require('./filters');

function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    if (typeof t.due !== 'string' || t.due === '' || !(t.due < today)) continue;
    const name = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const key = name === '' ? 'Chưa giao' : name;
    result[key] = (result[key] || 0) + 1;
  }
  return result;
}

module.exports = { countOverdueByAssignee };