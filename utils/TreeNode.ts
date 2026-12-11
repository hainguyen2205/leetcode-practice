// Định nghĩa do LeetCode cung cấp sẵn, copy để dùng khi test local.
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(
    val: number = 0,
    left: TreeNode | null = null,
    right: TreeNode | null = null,
  ) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Helper cho test: mảng level-order (null = không có nút) -> cây
// Ví dụ: [3, 9, 20, null, null, 15, 7]
export function fromLevelOrder(arr: (number | null)[]): TreeNode | null {
  if (arr.length === 0 || arr[0] === null || arr[0] === undefined) return null;
  const root = new TreeNode(arr[0]);
  const queue: TreeNode[] = [root];
  let head = 0;
  let i = 1;
  while (head < queue.length && i < arr.length) {
    const node = queue[head++]!;
    const l = arr[i++];
    if (l !== null && l !== undefined) {
      node.left = new TreeNode(l);
      queue.push(node.left);
    }
    if (i >= arr.length) break;
    const r = arr[i++];
    if (r !== null && r !== undefined) {
      node.right = new TreeNode(r);
      queue.push(node.right);
    }
  }
  return root;
}
