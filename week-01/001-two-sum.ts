/**
 * #001 Two Sum
 * https://leetcode.com/problems/two-sum/description/
 * Độ khó: Dễ | Tuần 1
 * Tag: Array, Hash Table
 *
 * Đề bài:
 * Cho mảng số nguyên nums và số nguyên target. Tìm hai phần tử khác vị trí
 * trong nums có tổng bằng target, trả về chỉ số (index) của chúng.
 * Mỗi input chỉ có đúng một cặp đáp án, và không được dùng cùng một phần tử hai lần.
 * Thứ tự trả về không quan trọng.
 *
 * Ví dụ:
 *   nums = [2, 7, 11, 15], target = 9  →  [0, 1]   (nums[0] + nums[1] = 9)
 *   nums = [3, 2, 4],      target = 6  →  [1, 2]
 *   nums = [3, 3],         target = 6  →  [0, 1]
 *
 * Ràng buộc:
 *   2 <= nums.length <= 10^4
 *   -10^9 <= nums[i], target <= 10^9
 *
 * Ngày làm:
 * Thời gian:
 * Tự giải: ✅ / ❌ (xem lời giải)
 *
 * Ý tưởng:
 * Độ phức tạp: Time O(?) | Space O(?)
 * Ghi chú / lỗi hay gặp:
 */

const ARR = [2,7,11,15];
const TARGET = 9;

const twoSum = (arr: number[] = ARR, target: number = TARGET): number[] => {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i]! + arr[j]! === target) return [i, j];
        }
    }
    return [];
}

console.log(twoSum());