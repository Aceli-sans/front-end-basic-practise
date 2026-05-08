$("addBut").addEventListener("click",()=>{

    let departmentList = JSON.parse(localStorage.getItem("departmentList"));
    let Selected=JSON.parse(localStorage.getItem("edit_id"));
    //获取用户注册信息
    let name = $("dname").value;
    let position = $("position").value;
    let leader = $("leader").value
    //更改
    for(department of departmentList){
        if(department.id==Selected.id){
            department.dname=name;
            department.position=position;
            department.leader=leader;
            break;
        }
    }
    localStorage.setItem("departmentList",JSON.stringify(departmentList));
    //提示注册成功
    window.alert("更改成功");
    //页面转向
    window.location.href='../department/list.html';
})