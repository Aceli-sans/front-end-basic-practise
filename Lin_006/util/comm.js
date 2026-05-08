function $(id){
    return document.getElementById(id);
}
function getSelectedRadio(name){
    let radios=document.getElementsByName(name);
    for(const radio of radios){
        if(radio.checked){
            return radio.value;
        }
    }
    return null;
}