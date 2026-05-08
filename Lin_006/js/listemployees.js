let listEmployList = ()=>{
    let employeesList=JSON.parse(localStorage.getItem("employeesList")) || [];
    if(employeesList.length>0){
        let msg="";
        for(let employees of employeesList){
            let {
                id,
                name,
                age,
                gender,
                height,
                connection,
                date,
                department,
                post
            } = employees;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${name}</td>
                    <td>${age}</td>
                    <td>${gender}</td>
                    <td>${height}</td>
                    <td>${connection}</td>
                    <td>${date}</td>
                    <td>${department}</td>
                    <td>${post}</td>
                    <td>
                        <a class="edit" onclick="editEmploy(${id})">编辑</a>
                        <a class="del" onclick="delEmploy(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("employeespane").innerHTML=msg;
    }else{
        $("employeespane").innerHTML="<tr><td colspane='7'>无员工信息</td></tr>";
    }
}
//调用
listEmployList();
//编辑
let editEmploy=(id)=>{
    let item={id};
    localStorage.setItem("edit_id",JSON.stringify(item));
    window.location.href="../employees/edit.html";
}
//删除
let delEmploy=(id)=>{
    let employeesList_remove=[];
    let employeesList=JSON.parse(localStorage.getItem("employeesList")) || [];
    for(let employees of employeesList){
        if(employees.id == id){
            continue;
        }else{
            employeesList_remove.push(employees);
        }
    }
    localStorage.setItem("employeesList",JSON.stringify(employeesList_remove));
    window.alert("删除成功！");
    window.location.reload();
}
//查询
$("querybut").addEventListener("click",()=>{
    let sname = $("sname").value;
    let sgender=$("sgender").value;
    let depart=$("depart-select").value;
    let post=$("post-select").value;
    let employeesList = JSON.parse(localStorage.getItem("employeesList")) || [];
    let queryEmploy = null;
    if(sname!=""){
        queryEmploy =employeesList.filter(item=>item.name == sname);
    }else if(sgender!=""){
        queryEmploy =employeesList.filter(item=>item.gender == sgender);
    }else if(depart!=""){
        queryEmploy =employeesList.filter(item=>item.department == depart);
    }else if(post!=""){
        queryEmploy =employeesList.filter(item=>item.post==post);
    }
    let msg="";
        for(let Employ of queryEmploy){
            let {
                id,
                name,
                age,
                gender,
                height,
                connection,
                date,
                department,
                post
            } = Employ;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${name}</td>
                    <td>${age}</td>
                    <td>${gender}</td>
                    <td>${height}</td>
                    <td>${connection}</td>
                    <td>${date}</td>
                    <td>${department}</td>
                    <td>${post}</td>
                    <td>
                        <a class="edit" onclick="editEmploy(${id})">编辑</a>
                        <a class="del" onclick="delEmploy(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("employeespane").innerHTML=msg;
})

queryallbut.addEventListener("click",()=>{
    $("sname").value="";
    $("sgender").value="";
    $("depart-select").value="";
    $("post-select").value=="";
    listEmployList();
})