const LinkedList = require('./LinkedList');

class BankAccount {
    constructor(accountNumber, name, balance) {
        this.accountNumber = accountNumber;
        this.name = name;
        this.balance = balance;
    }
}

class Bank {
    constructor() {
        this.accounts = new LinkedList();
    }

    createAccount(accountNumber, name, initialBalance) {
        const existingAccount = this.accounts.find(acc => acc.accountNumber === accountNumber);
        if (existingAccount !== null) {
            throw new Error('Account already exists');
        }
        const account = new BankAccount(accountNumber, name, initialBalance);
        this.accounts.add(account);
        console.log("Account created successfully for:", name);
        return account;
    }

    getBalance(accountNumber) {
        const account = this.accounts.find(acc => acc.accountNumber === accountNumber);
        return account ? account.balance : null;
    }

    deposit(accountNumber, amount) {
        const account = this.accounts.find(acc => acc.accountNumber === accountNumber);
        if (account) {
            account.balance += amount;
            return account.balance;
        }
        return null;
    }

    withdraw(accountNumber, amount) {
        const account = this.accounts.find(acc => acc.accountNumber === accountNumber);
        if (account && account.balance >= amount) {
            account.balance -= amount;
            return account.balance;
        }
        return null;
    }

    transfer(fromAccountNumber, toAccountNumber, amount) {
        const fromAccount = this.accounts.find(acc => acc.accountNumber === fromAccountNumber);
        const toAccount = this.accounts.find(acc => acc.accountNumber === toAccountNumber);
        if (fromAccount && toAccount && fromAccount.balance >= amount) {
            fromAccount.balance -= amount;
            toAccount.balance += amount;
            return true;
        }
        return false;
    }

    getAccounts() {
        return this.accounts.toArray();
    }
}

module.exports = Bank;
