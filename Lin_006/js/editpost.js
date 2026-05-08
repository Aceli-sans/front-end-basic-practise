$("addBut").addEventListener("click",()=>{

    let postList = JSON.parse(localStorage.getItem("postList"));
    let Selected=JSON.parse(localStorage.getItem("edit_id"));
    //获取用户注册信息
    let pname = $("PositionName").value;
    let info = $("information").value;

    //更改
    for(post of postList){
        if(post.id==Selected.id){
            post.positionName=pname;
            post.information=info;
            break;
        }
    }
    localStorage.setItem("postList",JSON.stringify(postList));
    //提示注册成功
    window.alert("更改成功");
    //页面转向
    window.location.href='../post/list.html';
})