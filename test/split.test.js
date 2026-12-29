const test = require('node:test');
const assert = require('node:assert');
const { splitBill } = require('../src/split');

// Test cốt lõi của Task 1, Nam viết tay. Kết quả mong đợi tính tay theo mục Quy tắc tính tiền của spec.

test('split: mỗi người trả món của mình cộng phần ship chia đều', () => {
  const orders = [
    { name: 'Linh', dish: 'Cơm gà xối mỡ', price: 35000 },
    { name: 'Nam', dish: 'Cơm sườn', price: 40000 },
    { name: 'Hà', dish: 'Cơm chay', price: 30000 },
  ];
  assert.deepStrictEqual(splitBill(orders, 15000), [
    { name: 'Linh', amount: 40000 },
    { name: 'Nam', amount: 45000 },
    { name: 'Hà', amount: 35000 },
  ]);
});

test('split: người đặt hai món chỉ chịu một phần ship', () => {
  const orders = [
    { name: 'Bình', dish: 'Bún chả', price: 35000 },
    { name: 'Hà', dish: 'Cơm chay', price: 30000 },
    { name: 'Bình', dish: 'Trà chanh', price: 10000 },
  ];
  assert.deepStrictEqual(splitBill(orders, 20000), [
    { name: 'Bình', amount: 55000 },
    { name: 'Hà', amount: 40000 },
  ]);
});

test('split: làm tròn lên đến bội 1.000 đ', () => {
  const orders = [
    { name: 'Linh', dish: 'Cơm gà xối mỡ', price: 35000 },
    { name: 'Nam', dish: 'Cơm sườn', price: 40000 },
    { name: 'Bình', dish: 'Bún chả', price: 35000 },
    { name: 'Hà', dish: 'Cơm chay', price: 30000 },
  ];
  assert.deepStrictEqual(splitBill(orders, 25000), [
    { name: 'Linh', amount: 42000 },
    { name: 'Nam', amount: 47000 },
    { name: 'Bình', amount: 42000 },
    { name: 'Hà', amount: 37000 },
  ]);
});

test('split: tên ghi tay "bình " vẫn là Bình', () => {
  const orders = [
    { name: 'Bình', dish: 'Bún chả', price: 35000 },
    { name: 'bình ', dish: 'Trà chanh', price: 10000 },
    { name: 'Hà', dish: 'Cơm chay', price: 30000 },
  ];
  assert.deepStrictEqual(splitBill(orders, 10000), [
    { name: 'Bình', amount: 50000 },
    { name: 'Hà', amount: 35000 },
  ]);
});

test('split: ngày không có món nào thì trả mảng rỗng', () => {
  assert.deepStrictEqual(splitBill([], 0), []);
});

test('split: ngày miễn ship thì mỗi người chỉ trả tiền món', () => {
  const orders = [
    { name: 'Linh', dish: 'Cơm gà xối mỡ', price: 35000 },
    { name: 'Bình', dish: 'Cơm rang dưa bò', price: 40000 },
  ];
  assert.deepStrictEqual(splitBill(orders, 0), [
    { name: 'Linh', amount: 35000 },
    { name: 'Bình', amount: 40000 },
  ]);
});
