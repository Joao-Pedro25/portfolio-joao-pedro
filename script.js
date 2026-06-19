function enviarFormulario() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;
    
    if (nome === "" || email === "" || mensagem === "") {
        alert("Existem campos vazios!");
        return;
    }

    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ .test(email);
    if (!emailValido) {
        alert("Insira um email válido!!");
        return;
    }


    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";

    document.getElementById("mensagem-sucesso").style.display = "block"

}

function alternarTema(){
        document.body.classList.toggle("dark");
     
        let botao =  document.getElementById("btn-tema");
        if (document.body.classList.contains("dark")){
            botao.textContent = "Tema Claro"
        } else {
            botao.textContent = "Tema Escuro"
        }
        
    }