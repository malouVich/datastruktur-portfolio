export default class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  // --- BASIC ---
  clear() {
    this.head = null;
  }

  size() {
    let count = 0;
    let current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  printList() {
    let current = this.head;
    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }

  // --- ADD ---
  add(data) {
    const newNode = { data, next: null };
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
  }

  // --- GETTERS ---
  getFirstNode() {
    return this.head;
  }

  getLastNode() {
    if (!this.head) return null;
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    return current;
  }

  getNode(index) {
    let current = this.head;
    let count = 0;
    while (current) {
      if (count === index) return current;
      count++;
      current = current.next;
    }
    return null;
  }

  get(index) {
    const node = this.getNode(index);
    return node ? node.data : null;
  }

  getFirst() {
    return this.head ? this.head.data : null;
  }

  getLast() {
    const node = this.getLastNode();
    return node ? node.data : null;
  }

  getNextNode(node) {
    return node ? node.next : null;
  }

  getPreviousNode(node) {
    if (!this.head || this.head === node) return null;
    let current = this.head;
    while (current && current.next !== node) {
      current = current.next;
    }
    return current;
  }

  // --- INSERT ---
  insert(index, data) {
    const newNode = { data, next: null };

    // Insert at start
    if (index === 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    const prev = this.getNode(index - 1);
    if (!prev) {
      // if index is out of range, just add at end
      this.add(data);
      return;
    }

    newNode.next = prev.next;
    prev.next = newNode;
  }

  insertBefore(node, data) {
    if (node === this.head) {
      this.insert(0, data);
      return;
    }

    const prev = this.getPreviousNode(node);
    if (prev) {
      const newNode = { data, next: node };
      prev.next = newNode;
    }
  }

  insertAfter(node, data) {
    if (!node) return;
    const newNode = { data, next: node.next };
    node.next = newNode;
  }

  // --- REMOVE ---
  removeFirst() {
    if (this.head) {
      this.head = this.head.next;
    }
  }

  removeLast() {
    if (!this.head) return;
    if (!this.head.next) {
      this.head = null;
      return;
    }
    let current = this.head;
    while (current.next && current.next.next) {
      current = current.next;
    }
    current.next = null;
  }

  remove(index) {
    if (index === 0) {
      this.removeFirst();
      return;
    }

    const prev = this.getNode(index - 1);
    if (prev && prev.next) {
      prev.next = prev.next.next;
    }
  }

  removeNode(node) {
    if (!this.head || !node) return;

    if (this.head === node) {
      this.head = this.head.next;
      return;
    }

    const prev = this.getPreviousNode(node);
    if (prev && prev.next === node) {
      prev.next = node.next;
    }
  }

  // --- SET ---
  set(index, data) {
    const node = this.getNode(index);
    if (node) {
      node.data = data;
    }
  }
}
