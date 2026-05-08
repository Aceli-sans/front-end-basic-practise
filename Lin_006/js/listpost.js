let listPostList = ()=>{
    let postList=JSON.parse(localStorage.getItem("postList")) || [];
    if(postList.length>0){
        let msg="";
        for(let post of postList){
            let {
                id,
                positionName,
                date,
                information
            } = post;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${positionName}</td>
                    <td>${date}</td>
                    <td>${information}</td>
                    <td>
                        <a class="edit" onclick="editPost(${id})">编辑</a>
                        <a class="del" onclick="delPost(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("postpane").innerHTML=msg;
    }else{
        $("postpane").innerHTML="<tr><td colspane='7'>无职务信息</td></tr>";
    }
}
//调用
listPostList();
//编辑
let editPost=(id)=>{
    let item={id};
    localStorage.setItem("edit_id",JSON.stringify(item));
    window.location.href="../post/edit.html";
}
//删除
let delPost=(id)=>{
    let postList_remove=[];
    let postList=JSON.parse(localStorage.getItem("postList")) || [];
    for(let post of postList){
        if(post.id == id){
            continue;
        }else{
            postList_remove.push(post);
        }
    }
    localStorage.setItem("postList",JSON.stringify(postList_remove));
    window.alert("删除成功！");
    window.location.reload();
}
//查询
$("querybut").addEventListener("click",()=>{
    let name=$("postname").value;
    let postList = JSON.parse(localStorage.getItem("postList")) || [];
    let queryPost = null;
    if(name!=""){
        queryPost =postList.filter(item=>item.positionName == name);
    }
    let msg="";
        for(let post of queryPost){
            let {
                id,
                positionName,
                date,
                information
            } = post;
            msg+=`
                <tr>
                    <td>${id}</td>
                    <td>${positionName}</td>
                    <td>${date}</td>
                    <td>${information}</td>
                    <td>
                        <a class="edit" onclick="editPost(${id})">编辑</a>
                        <a class="del" onclick="delPost(${id})">删除</a>
                    </td>
                </tr>
            `;
        }
        $("postpane").innerHTML=msg;
})

queryallbut.addEventListener("click",()=>{
    $("postname").value="";
    listPostList();
})