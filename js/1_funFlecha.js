const formulario=document.getElementById("formulario");
const nombre=document.querySelector(".inputForm");

const errorNombre=document.querySelector("#errorNombre");

const validarNombre=()=>{
    const nombreValue=nombre.value.trim();
    if(nombreValue===""){
        errorNombre.textContent="el nombre no puede estar vacio";
        return false;
    }else if(nombreValue.length<2){
        errorNombre.textContent="el nombre debe tener al menos 2 caracteres";
        return false;
    }else{
        errorNombre.textContent="";
        return true;
    }
};

nombre.addEventListener("input",validarNombre);
formulario.addEventListener("submit",(evento)=>{
    evento.preventDefault();
    if(validarNombre()){
        alert(`Hola ${nombre.value}, gracias por tu mensaje;te responderemos a la brevedad`);
    }
});