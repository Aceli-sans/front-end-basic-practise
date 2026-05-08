$("addBut").addEventListener("click",()=>{
    let employeesList=JSON.parse(localStorage.getItem("employeesList"))||[];
    let name=$("ename").value;
    let age=$("eage").value;
    let gender=getSelectedRadio("gender");
    let height=$("eheight").value;
    let connection=$("econnect").value;
    let date=$("edate").value;
    let department=$("edepartment").value;
    let post=$("epost").value;

    let Selected=JSON.parse(localStorage.getItem("edit_id"));
    for(employees of employeesList){
        if(employees.id==Selected.id){
            employees.name=name;
            employees.gender=gender;
            employees.age=age;
            employees.height=height;
            employees.connection=connection;
            employees.date=date;
            employees.department=department;
            employees.post=post;
            break;
        }
    }
    localStorage.setItem("employeesList",JSON.stringify(employeesList));
    window.alert("更改成功");
    window.location.href="../employees/list.html";
})