$("addBut").addEventListener('click',()=>{
    let attendList=JSON.parse(localStorage.getItem("attendList")) || [];
    let employees=$("employees").value;
    let state=getSelectedRadio("state");
    let remark=$("remark").value;
    //设置考勤id
    let id=0;
    if(attendList.length==0){
        id=1;
    }else{
        id=attendList[attendList.length-1].id+1;
    }
    let obj={
        id,
        employees,
        state,
        time:"2025-07-09T09:50:34",
        remark
    }
    attendList.push(obj);
    localStorage.setItem("attendList",JSON.stringify(attendList));
    window.alert("考勤添加成功！");
    window.location.href="../attend/list.html";
})