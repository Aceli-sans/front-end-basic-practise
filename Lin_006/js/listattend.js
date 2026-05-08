
let listAttendList = ()=>{
    let attendList=JSON.parse(localStorage.getItem("attendList")) || [];
    if(attendList.length>0){
        let msg="";
        for(let attend of attendList){
            let {
                id,
                employees,
                state,
                time,
                remark
            } = attend;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${employees}</td>
                    <td>${state}</td>
                    <td>${time}</td>
                    <td>${remark}</td>
                    <td>
                        <a class="del" onclick="delAttend(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("attendpane").innerHTML=msg;
    }else{
        $("attendpane").innerHTML="<tr><td colspane='7'>无考勤信息</td></tr>";
    }
}
//调用
listAttendList();
//删除
let delAttend=(id)=>{
    let attendList_remove=[];
    let attendList=JSON.parse(localStorage.getItem("attendList")) || [];
    for(let attend of attendList){
        if(attend.id == id){
            continue;
        }else{
            attendList_remove.push(attend);
        }
    }
    localStorage.setItem("attendList",JSON.stringify(attendList_remove));
    window.alert("删除成功！");
    window.location.reload();
}
//查询
$("querybut").addEventListener("click",()=>{
    let name = loginname.value;
    let state=$("state").value;
    // let start=$("start").value;
    // let end=$("end").value;
    let attendList = JSON.parse(localStorage.getItem("attendList")) || [];
    let queryAttend = null;
    if(name!=""){
        queryAttend =attendList.filter(item=>item.employees == name);
    }else if(state!=""){
        queryAttend =attendList.filter(item=>item.state == state);
    }
    //else if(end!="" && start!=""){
    //     queryAttend =attendList.filter(item=>{return start<item.time.slice(0,10)});
    // }
    let msg="";
    for(let attend of queryAttend){
        let {
            id,
            employees,
            state,
            time,
            remark
        } = attend;
        msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${employees}</td>
                    <td>${state}</td>
                    <td>${time}</td>
                    <td>${remark}</td> 
                    <td>
                        <a class="del" onclick="delAttend(${id})">删除</a>
                    </td>
                 </tr>
            `;
        }
        $("attendpane").innerHTML=msg;

})

queryallbut.addEventListener("click",()=>{
    loginname.value="";
    state.value="";
    start.value="";
    end.value="";
    listAttendList();
})