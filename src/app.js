const Bank = require('./Bank');

const bank = new Bank();

console.log("Creating bank account for Sonia with initial balance of 5000...");
bank.createAccount('1001', 'Sonia', 5000);

console.log("Creating bank account for Vijay with initial balance of 3000...");
bank.createAccount('1002', 'Vijay', 3000);

console.log("Depositing 2000 into Sonia's account...");
bank.deposit('1001', 2000);

console.log("Withdrawing 1000 from Vijay's account...");
bank.withdraw('1002', 1000);

console.log("Transferring 1500 from Sonia's account to Vijay's account...");
bank.transfer('1001', '1002', 1500);

console.log("Checking balance for Sonia's account:");
console.log('Sonia balance:', bank.getBalance('1001'));

console.log("Checking balance for Vijay's account:");
console.log('Vijay balance:', bank.getBalance('1002'));

console.log("Displaying all bank accounts:");
console.log('Accounts:', bank.getAccounts());
