// En Node i den linked list–baserede stack
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next; // Peger på næste node (den underliggende i stacken)
  }
}

export class Stack {
  constructor() {
    this.head = null; // Øverste element i stacken
    this._size = 0; // Holder styr på antal elementer
  }

  // Tilføjer et element oven på stacken
  push(data) {
    const newNode = new Node(data, this.head);
    this.head = newNode;
    this._size++;
  }

  // Fjerner øverste element og returnerer dets data
  pop() {
    if (this.head === null) return null;

    const poppedData = this.head.data;
    this.head = this.head.next;
    this._size--;
    return poppedData;
  }

  // Returnerer data fra øverste element uden at fjerne det
  peek() {
    return this.head ? this.head.data : null;
  }

  // Returnerer antallet af elementer
  size() {
    return this._size;
  }

  // Finder element ved index (0 = toppen)
  get(index) {
    if (index < 0 || index >= this._size) return null;

    let current = this.head;
    let i = 0;

    while (i < index) {
      current = current.next;
      i++;
    }

    return current.data;
  }
}
