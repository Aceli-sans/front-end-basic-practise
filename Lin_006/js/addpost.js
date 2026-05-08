$("addBut").addEventListener("click",()=>{
    //本地缓存读取
    let postList=JSON.parse(localStorage.getItem("postList")) ||[];
    let positionName=$("PositionName").value;
    let pinformation=$("information").value;
    //设置职务id
    let id=0;
    if(postList.length==0){
        id=1;
    }else{
        id=postList[postList.length-1].id+1;
    }
    //创建对象
    let obj={
        id,
        positionName,
        date:"2025-7-9",
        information:pinformation
    }
    //添加对象
    postList.push(obj);
    //存储到本地缓存
    localStorage.setItem("postList",JSON.stringify(postList));
    //提示添加成功
    window.alert("职务添加成功！");
    //页面转跳
    window.location.href="../post/list.html";
})
