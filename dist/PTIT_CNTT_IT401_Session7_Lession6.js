"use strict";
class account {
    constructor(id, userName, password, role) {
        this.isLogin = false;
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
    }
    login() {
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}
class userAcc1 extends account {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}
class adminAcc extends account {
    constructor(id, userName, password, role) {
        super(id, userName, password, role);
    }
    banUser(user, id) {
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
