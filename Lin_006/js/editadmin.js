$("addBut").addEventListener("click",()=>{

    let adminlist = JSON.parse(localStorage.getItem("adminlist"));
    let Selected=JSON.parse(localStorage.getItem("edit_id"));
    //获取用户注册信息
    let lname = $("uname").value;
    let lpass = $("upass").value;
    let rname = $("realname").value;
    let lage = $("uage").value;
    let state = $("state").value;
    //更改
    for(admin of adminlist){
        if(admin.id==Selected.id){
            admin.uname=lname;
            admin.pass=lpass;
            admin.realname=rname;
            admin.age=lage;
            admin.state=state;
            break;
        }
    }
    localStorage.setItem("adminlist",JSON.stringify(adminlist));
    //提示注册成功
    window.alert("更改成功");
    //页面转向
    window.location.href='../admin/list.html';
})