function validar(){
    let nameCard = document.getElementById("id_name").innerText
    if(nameCard===""){
        document.getElementById("error_nombreTarjeta").style.display="block";
        document.getElementById("id_msg_error").style.display="block";
        setTimeout(()=>{
            document.getElementById("error_nombreTarjeta").style.display="none";
             document.getElementById("id_msg_error").style.display="none";
        },1500)
    }
}