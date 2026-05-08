$("addBut").addEventListener("click",()=>{
    //本地缓存=>对象数组
    let departmentList=JSON.parse(localStorage.getItem("departmentList")) || [];
    //获取部门添加信息
    let lname=$("dname").value;
    let lposition=$("position").value;
    let lleader=$("leader").value;
    //设置部门id
    let id=0;
    if(departmentList.length==0){
        id=1;
    }else{
        id=departmentList[departmentList.length-1].id+1;
    }
    //创建对象
    let obj={
        id,
        dname:lname,
        position:lposition,
        leader:lleader
    }
    //添加到对象数组中
    departmentList.push(obj);
    //存储到本地缓存中
    localStorage.setItem("departmentList",JSON.stringify(departmentList));
    //提示添加成功
    window.alert("部门添加成功！");

    //页面转向（？
    window.location.href="../department/list.html";
})