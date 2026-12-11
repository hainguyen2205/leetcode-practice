# Luật luyện tập: ưu tiên viết chay

Mục tiêu của repo này là **luyện tư duy thuật toán**, không phải luyện gọi hàm có sẵn.
Nguyên tắc chung: **phần lõi của bài phải do mình tự viết.**

Ngôn ngữ: **TypeScript** (strict mode). Không dùng thư viện ngoài (lodash, v.v.).

---

## 1. Phân loại method / hàm có sẵn

### ✅ Được dùng tự do
Những thứ không giải hộ phần tư duy của bài:

- Truy cập và độ dài: `arr[i]`, `arr.length`, `str[i]`, `str.length`
- Thêm/bớt ở cuối mảng: `push`, `pop`
- Toán cơ bản: `Math.min`, `Math.max`, `Math.floor`, `Math.abs`, `Math.pow`
- Cấu trúc băm có sẵn: `Map`, `Set`, object làm bảng đếm
- Mã ký tự: `charCodeAt`, `String.fromCharCode`
- Vòng lặp: `for`, `while`, `for...of`
- Tạo mảng khởi tạo: `new Array(n).fill(0)`, `Array.from({ length: n }, ...)`

### ⚠️ Hạn chế: chỉ dùng khi KHÔNG phải lõi của bài
Trước khi dùng, hãy tự hỏi: *"Nếu bỏ hàm này đi thì bài còn lại gì để giải?"*
Nếu câu trả lời là "không còn gì" thì **không được dùng**.

| Method | Ghi chú |
|---|---|
| `sort(comparator)` | Chỉ dùng khi sắp xếp là bước phụ (ví dụ sort rồi two pointers). Bài về sort, merge, kth largest, quickselect thì tự viết. Luôn truyền comparator. |
| `slice`, `concat`, spread `[...a]` | Dùng để copy khi cần. Không dùng trong vòng lặp nóng vì tốn O(n). Ghi rõ độ phức tạp. |
| `includes`, `indexOf`, `find` | Tốn O(n). Nếu bài là tìm kiếm thì tự viết, còn không thì ưu tiên `Set` / `Map`. |
| `map`, `filter`, `reduce`, `forEach` | Được dùng cho biến đổi đơn giản. Không dùng để giấu logic chính. |
| `join`, `split` | Chỉ dùng để dựng/chia chuỗi đầu ra, không dùng để giải bài string. |
| `Number()`, `parseInt` | Không dùng cho bài parse số (ví dụ String to Integer). |

### 🚫 Cấm
- **Hàm làm hết lõi bài**: `reverse()` cho bài đảo ngược, `split('').reverse().join('')` cho palindrome, `sort()` cho bài sắp xếp, v.v.
- **`shift()` / `unshift()` làm queue**: O(n). Dùng con trỏ index hoặc tự viết `Queue`.
- **Regex để giải bài xử lý chuỗi** (valid number, parse, match pattern).
- **`eval`**, `new Function`.
- **`JSON.stringify` để so sánh cấu trúc** (cây, mảng lồng nhau).
- **Thư viện ngoài** của mọi loại.
- **`MinPriorityQueue` / `MaxPriorityQueue` do LeetCode cung cấp**: tự viết heap.

---

## 2. Cấu trúc dữ liệu phải tự viết
JS/TS không có sẵn, hoặc có nhưng không nên dựa vào. Viết **một lần**, đặt vào `utils/`, sau đó dùng lại:

- [ ] `MinHeap` / `MaxHeap` (hoặc heap có comparator)
- [ ] `Queue` (dùng con trỏ đầu, không dùng `shift`)
- [ ] `Trie`
- [ ] `UnionFind` (nếu cần)
- [ ] `LRUCache` (là chính bài 82, tự viết bằng Map + doubly linked list)

`ListNode` và `TreeNode` là định nghĩa mà LeetCode cung cấp sẵn nên được copy vào `utils/` để dùng.

---

## 3. Quy trình mỗi bài

1. **Đọc đề, tự nghĩ trước.** Đặt timer theo thời gian ước tính của site (15–45 phút). Không xem lời giải khi chưa hết giờ.
2. **Viết bản chay** theo đúng luật ở mục 1.
3. **Tự chạy test** bằng vài case của đề, cộng thêm case biên (rỗng, 1 phần tử, trùng lặp, số âm).
4. **Ghi header** đầu file (mẫu ở dưới).
5. Nếu phải xem lời giải thì ghi rõ vào header, đánh dấu để **làm lại sau 3 ngày**, rồi viết lại từ trí nhớ, không nhìn.

---

## 4. Mẫu header cho mỗi file

```ts
/**
 * #001 Two Sum
 * https://leetcode.com/problems/two-sum
 * Độ khó: Dễ | Tuần 1
 * Tag: Array, Hash Table
 *
 * Ngày làm: 2026-12-11
 * Thời gian: 12 phút
 * Tự giải: ✅ / ❌ (xem lời giải)
 *
 * Ý tưởng: ...
 * Độ phức tạp: Time O(n) | Space O(n)
 * Ghi chú / lỗi hay gặp: ...
 */
```

---

## 5. Ôn tập
- Bài **không tự giải được** hoặc **mất quá thời gian** thì ôn lại sau 3 ngày, rồi sau 7 ngày.
- Cuối mỗi tuần: làm lại ít nhất 3 bài khó nhất của tuần đó, không nhìn code cũ.

---

## 6. Ngoại lệ
Luật này là để luyện tập. Nếu bí hẳn, bạn được phép nới ra, nhưng **phải ghi lý do vào header** để lần ôn sau biết chỗ yếu.
