let listAdminList = ()=>{
    let adminlist=JSON.parse(localStorage.getItem("adminlist")) || [];
    if(adminlist.length>0){
        let msg="";
        for(let admin of adminlist){
            let {
                id,
                uname,
                pass,
                realname,
                age,
                state,
                update,
            } = admin;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${uname}</td>
                    <td>${realname}</td>
                    <td>${age}</td>
                    <td>${state==1?"启用":"禁用"}</td>
                    <td>${update}</td>
                    <td>
                        <a class="edit" onclick="editAdmin(${id})">编辑</a>
                        <a class="del" onclick="delAdmin(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("adminpane").innerHTML=msg;
    }else{
        $("adminpane").innerHTML="<tr><td colspane='7'>无管理员信息</td></tr>";
    }
}
//调用
listAdminList();
//编辑
let editAdmin=(id)=>{
    let item={id};
    localStorage.setItem("edit_id",JSON.stringify(item));
    window.location.href="../admin/edit.html";
}
//删除
let delAdmin=(id)=>{
    let adminlist_remove=[];
    let adminlist=JSON.parse(localStorage.getItem("adminlist")) || [];
    for(let admin of adminlist){
        if(admin.id == id){
            continue;
        }else{
            adminlist_remove.push(admin);
        }
    }
    localStorage.setItem("adminlist",JSON.stringify(adminlist_remove));
    window.alert("删除成功！");
    window.location.reload();
}
//查询
$("querybut").addEventListener("click",()=>{
    let name1 = loginname.value;
    let re1=relname.value;
    let s1=mystate.value;
    let adminlist = JSON.parse(localStorage.getItem("adminlist")) || [];
    let queryAdmin = null;
    if(name1!=""){
        queryAdmin =adminlist.filter(item=>item.uname == name1);
    }else if(re1!=""){
        queryAdmin =adminlist.filter(item=>item.realname == re1);
    }else if(s1!=0){
        queryAdmin =adminlist.filter(item=>item.state == s1);
    }
    let msg="";
        for(let admin of queryAdmin){
            let {
                id,
                uname,
                pass,
                realname,
                age,
                state,
                update,
            } = admin;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${uname}</td>
                    <td>${realname}</td>
                    <td>${age}</td>
                    <td>${state==1?"启用":"禁用"}</td>
                    <td>${update}</td>
                    <td>
                        <a class="edit" onclick="editAdmin(${id})">编辑</a>
                        <a class="del" onclick="delAdmin(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("adminpane").innerHTML=msg;
})

queryallbut.addEventListener("click",()=>{
    loginname.value="";
    relname.value="";
    mystate.value=0;
    listAdminList();
})