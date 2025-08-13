(() => {

    enum Status {
        Active = "active",
        Frozen = "frozen"
    }

    class Account {
        public accountNumber: string;
        public balance: number;
        public history: string[];
        public status: Status;

        constructor(accountNumber: string, balance: number) {
            this.accountNumber = accountNumber;
            this.balance = balance;
            this.history = [];
            this.status = Status.Active;
        }

        public deposit(amount: number): void {
            if (amount <= 0) {
                console.log("Số tiền nạp vào phải lớn hơn 0");
                return;
            }
            this.balance += amount;
            this.history.push(`Đã nạp ${amount} | Số dư hiện tại: ${this.balance}`);
        }

        public withdraw(amount: number): void {
            if (amount <= 0) {
                console.log("Số tiền rút phải lớn hơn 0");
                return;
            }
            if (this.balance < amount) {
                console.log("Số dư không đủ để thực hiện giao dịch này");
                return;
            }
            this.balance -= amount;
            this.history.push(`Đã rút ${amount} | Số dư hiện tại: ${this.balance}`);
        }

        public showHistory(): void {
            console.log("Lịch sử giao dịch:");
            this.history.forEach(item => {
                console.log(item);
            });
        }
    }

    class SavingAccount extends Account {
        public interestRate: number;

        constructor(accountNumber: string, balance: number, interestRate: number) {
            super(accountNumber, balance);
            this.interestRate = interestRate;
        }

        public override withdraw(amount: number): void {
            if (amount <= 0) {
                console.log("Số tiền rút phải lớn hơn 0");
                return;
            }
            if (this.balance < amount) {
                console.log("Số dư không đủ để thực hiện giao dịch này");
                return;
            }
            this.balance -= amount;
            if (this.balance < 0) {
                this.balance = 0;
            }
            this.history.push(`Đã rút ${amount} | Số dư hiện tại: ${this.balance}`);
        }
    }

    class CheckingAccount extends Account {
        private overdraftLimit: number;

        constructor(accountNumber: string, balance: number, overdraftLimit: number) {
            super(accountNumber, balance);
            this.overdraftLimit = overdraftLimit;
        }

        public override withdraw(amount: number): void {
            if (amount <= 0) {
                console.log("Số tiền rút phải lớn hơn 0");
                return;
            }
            if (amount > this.balance + this.overdraftLimit) {
                console.log("Vượt quá hạn mức cho phép");
                return;
            }
            this.balance -= amount;
            this.history.push(`Đã rút: ${amount} | Số dư: ${this.balance}`);
        }
    }

    // Test các chức năng
    const savingAcc = new SavingAccount("123456789", 1000, 0.05);
    savingAcc.deposit(500);
    savingAcc.withdraw(300);
    savingAcc.withdraw(1500);
    savingAcc.showHistory();

    const checkingAcc = new CheckingAccount("987654321", 1000, 500);
    checkingAcc.deposit(200);
    checkingAcc.withdraw(1100);
    checkingAcc.withdraw(700);
    checkingAcc.withdraw(500);
    checkingAcc.showHistory();

})();