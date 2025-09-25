const Node = require('./Node');

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    add(data) {
        const newNode = new Node(data);
        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    find(predicate) {
        let current = this.head;
        while (current !== null) {
            if (predicate(current.data)) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }

    remove(predicate) {
        if (!this.head) return;
        if (predicate(this.head.data)) {
            this.head = this.head.next;
            this.size--;
            return;
        }
        let current = this.head;
        while (current.next !== null) {
            if (predicate(current.next.data)) {
                current.next = current.next.next;
                this.size--;
                return;
            }
            current = current.next;
        }
    }

    toArray() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }
}

module.exports = LinkedList;