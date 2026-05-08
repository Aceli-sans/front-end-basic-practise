let listDepartList = ()=>{
    let departmentList=JSON.parse(localStorage.getItem("departmentList")) || [];
    if(departmentList.length>0){
        let msg="";
        for(let department of departmentList){
            let {
                id,
                dname,
                position,
                leader,
            } = department;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${dname}</td>
                    <td>${position}</td>
                    <td>${leader}</td>
                    <td>
                        <a class="edit" onclick="editDepart(${id})">编辑</a>
                        <a class="del" onclick="delDepart(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("departpane").innerHTML=msg;
    }else{
        $("departpane").innerHTML="<tr><td colspane='7'>无部门信息</td></tr>";
    }
}
listDepartList();
let editDepart=(id)=>{
    let item={id};
    localStorage.setItem("edit_id",JSON.stringify(item));
    window.location.href="../department/edit.html";
}
let delDepart=(id)=>{
    let departmentList_remove=[];
    let departmentList=JSON.parse(localStorage.getItem("departmentList")) || [];
    for(let department of departmentList){
        if(department.id == id){
            continue;
        }else{
            departmentList_remove.push(department);
        }
    }
    localStorage.setItem("departmentList",JSON.stringify(departmentList_remove));
    window.alert("删除成功！");
    window.location.reload();
}


$("querybut").addEventListener("click",()=>{
    let department = $("department").value;
    let location=$("location").value;
    let departmentList = JSON.parse(localStorage.getItem("departmentList")) || [];
    let queryDepart = null;
    if(department!=""){
        queryDepart =departmentList.filter(item=>item.dname == department);
    }else if(location!=""){
        queryDepart =departmentList.filter(item=>item.position == location);
    }
    let msg="";
        for(let depart of queryDepart){
            let {
                id,
                dname,
                position,
                leader,
            } = depart;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${dname}</td>
                    <td>${position}</td>
                    <td>${leader}</td>
                    <td>
                        <a class="edit" onclick="editDepart(${id})">编辑</a>
                        <a class="del" onclick="delDepart(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("departpane").innerHTML=msg;
})

queryallbut.addEventListener("click",()=>{
    $("department").value="";
    $("location").value="";
    listDepartList();
})