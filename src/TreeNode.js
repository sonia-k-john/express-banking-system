class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }

    insert(data) {
        if (data < this.data) {
            if (this.left === null) {
                this.left = new TreeNode(data);
            } else {
                this.left.insert(data);
            }
        } else {
            if (this.right === null) {
                this.right = new TreeNode(data);
            } else {
                this.right.insert(data);
            }
        }
    }

    contains(data) {
        if (data === this.data) {
            return true;
        } else if (data < this.data && this.left !== null) {
            return this.left.contains(data);
        } else if (data > this.data && this.right !== null) {
            return this.right.contains(data);
        }
        return false;
    }
}

module.exports = TreeNode;
