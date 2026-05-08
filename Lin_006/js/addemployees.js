$("addBut").addEventListener("click",()=>{
    //读取本地缓存
    let employeesList=JSON.parse(localStorage.getItem("employeesList")) || [];
    //读取输入值
    let name=$("ename").value;
    let age=$("eage").value;
    let gender=getSelectedRadio("gender");
    let height=$("eheight").value;
    let connection=$("econnect").value;
    let date=$("edate").value;
    let department=$("edepartment").value;
    let post=$("epost").value;
    //创建id
    let id=0;
    if(employeesList.length==0){
        id=1;
    }else{
        id=employeesList[employeesList.length-1].id+1;
    }
    let obj={
        id,
        name,
        age,
        gender,
        height,
        connection,
        date,
        department,
        post
    }
    //添加对象到列表
    employeesList.push(obj);
    //存储到本地缓存
    localStorage.setItem("employeesList",JSON.stringify(employeesList));
    //提示添加成功
    window.alert("员工信息添加成功！");
    //页面转向
    window.location.href="../employees/list.html";
})