(()=>{

    enum Status{
        Active = "active",
        Frozen = "frozen"
    }

class Account {
    accountNumber:string;
    balance:number;
    history:string[];
    status:Status;

    constructor(accountNumber:string,balance:number){
        this.accountNumber=accountNumber;
        this.balance=balance;
        this.history=[];
        this.status=Status.Active;
    }

    deposit(input:number):void{
        if(input<=0){
            console.log(`So tien nap vao phai lon hon 0`);
            return;
        }
        this.balance+=input;
        this.history.push(`Da nap ${input} | So du hien tai: ${this.balance}`);
    }

    withdraw(input:number):void{
        if(input<=0){
            console.log(`So tien rut phai lon hon 0`);
            return;
        }
        if(this.balance<input){
            console.log(`So du khong du de thuc hien giao dich nay`);
            return;
        }
        this.balance-=input;
        this.history.push(`Da rut ${input} | So du hien tai: ${this.balance}`);
    }

    showHistory():void{
        console.log(`Lich su giao dich: `);
        this.history.forEach(h=>{
            console.log(h);
        })
    }
}

class SavingAccount extends Account{
    interestRate:number;

    constructor(accountNumber:string,balance:number,interestRate:number){
        super(accountNumber,balance);
        this.interestRate=interestRate;
    }

    withdraw(input:number):void{
        if(input<=0){
            console.log(`So tien rut phai lon hon 0`);
            return;
        }
        if(this.balance<input){
            console.log(`So du khong du de thuc hien giao dich nay`);
            return;
        }
        this.balance-=input;
        if(this.balance<0){
            this.balance=0;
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