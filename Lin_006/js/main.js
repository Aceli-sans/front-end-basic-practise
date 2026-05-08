//用户登录信息
let loadAdmin = () =>{
    //从缓存中获取当前的登陆的用户信息
    let admin = JSON.parse(localStorage.getItem("cuser")) || {};
    //判断对象中是否有值
    if(Object.keys(admin).length == 0){
        window.alert("请先登录");
        window.location.href="../login.html";
        return;
    }else{
        // let {
        //     icon,
        //     realname
        // }={
        //     ...admin
        // }
        $("myicon").src = admin.icon;
        $("myuser").innerHTML = admin.realname;
    }
}
loadAdmin();
//退出系统
$("logoutBut").addEventListener("click",()=>{
    //清除当前用户信息
    if(window.confirm("是否退出当前系统？")){
        localStorage.removeItem("cuser");
        window.location.href="../login.html";
    }
})
//左侧菜单
//定义对象数组
const menuObj=[
    
    //首页
    {
        id:1,
        menuname:"首页",
        icon:"",
        list:[{
            sid:21,
            sname:"欢迎页面",
            sicon:"",
            location:"welcome.html"
        }]
    },

    //管理员信息
    {
        id:2,
        menuname:"管理员信息管理",
        icon:"",
        list:[{
                sid:21,
                sname:"新增管理员",
                sicon:"",
                location:"../admin/add.html"
            },
            {
                sid:22,
                sname:"管理员列表",
                sicon:"",
                location:"../admin/list.html"
            }
        ]
    },
    //部门信息
    {
        id:3,
        menuname:"部门信息管理",
        icon:"",
        list:[{
                sid:31,
                sname:"新建部门",
                sicon:"",
                location:"../department/add.html"
            },
            {
                sid:32,
                sname:"部门列表",
                sicon:"",
                location:"../department/list.html"
            }
        ]
    },
    //职务信息
    {
        id:4,
        menuname:"职务信息管理",
        icon:"",
        list:[{
                sid:41,
                sname:"新建职务",
                sicon:"",
                location:"../post/add.html"
            },
            {
                sid:42,
                sname:"职务列表",
                sicon:"",
                location:"../post/list.html"
            }
        ]
    },
    //员工信息
    {
        id:5,
        menuname:"员工信息管理",
        icon:"",
        list:[{
                sid:51,
                sname:"新建员工",
                sicon:"",
                location:"../employees/add.html"
            },
            {
                sid:52,
                sname:"员工列表",
                sicon:"",
                location:"../employees/list.html"
            }
        ]
    },
    //考勤信息
    {
        id:6,
        menuname:"考勤信息管理",
        icon:"",
        list:[{
                sid:61,
                sname:"新建管理",
                sicon:"",
                location:"../attend/add.html"
            },
            {
                sid:62,
                sname:"管理列表",
                sicon:"",
                location:"../attend/list.html"
            }
        ]
    }
]

const loadMenu = ()=>{
    let msg="";
    for(let i=0;i<menuObj.length;i++){
        msg+=`
        <li>
            <span>${menuObj[i].menuname}</span>
                <ul>`;
        for(let j=0;j<menuObj[i].list.length;j++){
            msg+=`
                <li>
                    <a href=${menuObj[i].list[j].location} target="win">${menuObj[i].list[j].sname}</a>
                </li>
            `;
        }
        msg+=`
                </ul>
        </li>
        `;  
    }
    $("menupane").innerHTML = msg;
}
loadMenu();