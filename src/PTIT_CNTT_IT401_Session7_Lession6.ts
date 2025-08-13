class account {
    public id: number;
    public userName: string;
    public password: string;
    public role: string;
    public isLogin: boolean = false;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
    }
    public login(): void {
    }
    public logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}

class userAcc1 extends account {
    public status: string; 

    constructor(id: number, userName: string, password: string, role: string, status: string) {
        super(id, userName, password, role);
        this.status = status;
    }

    public override login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

class adminAcc extends account {
    constructor(id: number, userName: string, password: string, role: string) {
        super(id, userName, password, role);
    }

    public banUser(user: userAcc1, id: number): void {
        if (user.id === id) {
            user.status = "banned";
            console.log(`User ${user.userName} đã bị khóa.`);
        }
    }
}

const user = new userAcc1(1, "nguyenvana", "123456", "user", "active");
user.login(); 
const admin = new adminAcc(99, "admin", "adminpass", "admin");
admin.banUser(user, 1);

user.login(); 