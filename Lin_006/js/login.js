const login = () => {
    //本地存储
    let adminlist=JSON.parse(localStorage.getItem("adminlist")) || [];
    //没有用户注册，提示结束
    if(adminlist.length == 0){
        alert("请先注册");
        return;
    }
    //判断用户在不在对象数组中，若存在，则转向main页面；若不存在，则提示用户名或密码出错
    let flag = false;
    for(let admin of adminlist){
        if(admin.uname == $("uname").value && admin.pass == $("upass").value){
            //存储到本地内存
            localStorage.setItem("cuser",JSON.stringify(admin));
            //flag
            flag=true;
            //登录成功提示
            window.alert("登陆成功！");
            //转向页面main
            window.location.href="./main/main.html";
            break;
        }
    }
    if(!flag){
        alert("用户名或密码出错！");
    }
}