
function cadastro() {
    var email = document.getElementById("inemail").value.trim();
    var senha = document.getElementById("insenha").value.trim();
    var nome = document.getElementById("inname").value.trim();
    var confirme = document.getElementById("inconfirm").value.trim();

    if (email === "" || senha === "" || nome === "") {
        alert("Dados inseridos inválidos.");
        return;
        
    }
    if (senha.length <8 ){
        alert("Sua senha deve conter no minímo 8 caracteres.");
        return;
    }
    if (confirme !== senha){
        alert("As senhas não coincidem.");
        return;
    }
    if(confirme = ""){
        alert("Confirme sua senha.");
        return
    }

    let listaUsers = JSON.parse(localStorage.getItem("dadosUser")) || [];

    let user = {
        nome: nome,
        email: email,
        senha: senha
    }

    listaUsers.push(user);

    localStorage.setItem("dadosUser", JSON.stringify(listaUsers));

    alert("Dados enviados com sucesso!");

    document.getElementById("inemail").value = "";
    document.getElementById("insenha").value = "";
    document.getElementById("inname").value = "";
    document.getElementById("inconfirm").value = "";
}