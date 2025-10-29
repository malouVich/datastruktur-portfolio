import StaticArray from "../staticarray/StaticArray.js";

export default class DynamicArray {
  constructor(capacity = 4) {
    if (capacity <= 0) throw new RangeError("Capacity must be positive");

    // “skjulte” egenskaber
    this._array = new StaticArray(capacity);
    this._size = 0;
  }

  // --- Grundlæggende metoder ---

  add(item) {
    if (this._size === this.capacity()) grow(this);
    this._array.set(this._size, item);
    this._size++;
  }

  get(index) {
    checkIndex(this, index);
    return this._array.get(index);
  }

    set(index, item) {
    checkIndex(this, index);
    this._array.set(index, item);
  }

  size() {
    return this._size;
  }

  capacity() {
  return this._array.length; // eller hvad dit interne StaticArray-objekt hedder
  }

  grow() {
    grow(this);
  }

  // --- Dynamiske liste-metoder ---

  insert(index, item) {
    if (index < 0 || index > this._size)
      throw new RangeError("Index out of range in insert()");

    if (this._size === this.capacity()) grow(this);

    // flyt elementer en plads frem
    for (let i = this._size; i > index; i--) {
      this._array.set(i, this._array.get(i - 1));
    }

    this._array.set(index, item);
    this._size++;
  }

  remove(index) {
    checkIndex(this, index);

    // flyt elementer en plads tilbage
    for (let i = index; i < this._size - 1; i++) {
      this._array.set(i, this._array.get(i + 1));
    }

    this._size--;
    this._array.set(this._size, undefined); // ryd sidste felt
  }

  clear() {
    const cap = this.capacity();
    this._array = new StaticArray(cap);
    this._size = 0;
  }
}

function grow(obj) {
  const oldCap = obj.capacity();
  const newCap = oldCap * 2;
  const newArr = new StaticArray(newCap);

  for (let i = 0; i < obj._size; i++) {
    newArr.set(i, obj._array.get(i));
  }

  obj._array = newArr;
}

function checkIndex(obj, index) {
  if (index < 0 || index >= obj._size) {
    throw new RangeError("Index out of range");
  }
}