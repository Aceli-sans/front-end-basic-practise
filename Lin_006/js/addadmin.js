$("addBut").addEventListener("click",()=>{
    //本地缓存 对象数组
    //JSON.parse:字符串-->对象数组
    //判断有没有本地缓存，如果有：获取用户对象数组列表 没有：[]设置空数组
    let adminlist = JSON.parse(localStorage.getItem("adminlist")) || [];
    //获取用户注册信息
    let lname = $("uname").value;
    let lpass = $("upass").value;
    let cpass = $("confirmPass").value;
    let rname = $("realname").value;
    let lage = $("uage").value;
    if(lpass!=cpass){
        alert("密码与确认密码不一致！");
        return ;
    }
    
    //id
    let id=0;
    if(adminlist.length == 0){
        id=1;
    }else{
        id=adminlist[adminlist.length-1].id+1;
    }
    //创建对象
    
    let obj={
        id,
        uname:lname,
        pass:lpass,
        realname:rname,
        age:lage,
        state:Math.floor(Math.random()*2+1),
        update:"2025-7-4",
        icon:`../imgs/icon${Math.floor(Math.random()*2+1)}.jpg`
    }
    //添加到对象数组中 push
    adminlist.push(obj);
    //存储到本地缓存中
    localStorage.setItem("adminlist",JSON.stringify(adminlist));
    //提示注册成功
    window.alert("添加成功");
    //页面转向
    window.location.href='../admin/list.html';
})