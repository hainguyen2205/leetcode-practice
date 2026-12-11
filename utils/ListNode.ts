// Định nghĩa do LeetCode cung cấp sẵn, copy để dùng khi test local.
export class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

// Helper cho test: mảng -> linked list
export function fromArray(arr: number[]): ListNode | null {
  const dummy = new ListNode();
  let cur = dummy;
  for (let i = 0; i < arr.length; i++) {
    cur.next = new ListNode(arr[i]!);
    cur = cur.next;
  }
  return dummy.next;
}

// Helper cho test: linked list -> mảng
export function toArray(head: ListNode | null): number[] {
  const out: number[] = [];
  while (head !== null) {
    out.push(head.val);
    head = head.next;
  }
  return out;
}
