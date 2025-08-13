"use strict";
(() => {
    let Status;
    (function (Status) {
        Status["Active"] = "active";
        Status["Frozen"] = "frozen";
    })(Status || (Status = {}));
    class Account {
        constructor(accountNumber, balance) {
            this.accountNumber = accountNumber;
            this.balance = balance;
            this.history = [];
            this.status = Status.Active;
        }
        deposit(input) {
            if (input <= 0) {
                console.log(`So tien nap vao phai lon hon 0`);
                return;
            }
            this.balance += input;
            this.history.push(`Da nap ${input} | So du hien tai: ${this.balance}`);
        }
        withdraw(input) {
            if (input <= 0) {
                console.log(`So tien rut phai lon hon 0`);
                return;
            }
            if (this.balance < input) {
                console.log(`So du khong du de thuc hien giao dich nay`);
                return;
            }
            this.balance -= input;
            this.history.push(`Da rut ${input} | So du hien tai: ${this.balance}`);
        }
        showHistory() {
            console.log(`Lich su giao dich: `);
            this.history.forEach(h => {
                console.log(h);
            });
        }
    }
    class SavingAccount extends Account {
        constructor(accountNumber, balance, interestRate) {
            super(accountNumber, balance);
            this.interestRate = interestRate;
        }
        withdraw(input) {
            if (input <= 0) {
                console.log(`So tien rut phai lon hon 0`);
                return;
            }
            if (this.balance < input) {
                console.log(`So du khong du de thuc hien giao dich nay`);
                return;
            }
            this.balance -= input;
            if (this.balance < 0) {
                this.balance = 0;
            }
            this.history.push(`Da rut ${input} | So du hien tai: ${this.balance}`);
        }
    }
    const savingAcc = new SavingAccount("123456789", 1000, 0.05);
    savingAcc.deposit(500);
    savingAcc.withdraw(300);
    savingAcc.withdraw(1500);
    savingAcc.showHistory();
})();
