$(document).ready(function(){
$('#btn1').submit(function(e){
    e.preventDefault();



let name=$('#name').val().trim();
 let email= $('#email').val().trim();
  let pass=$('#pass').val().trim();

if(name ===""||email ==="" ||pass ===""){
    alert("please fill all fields");
}
 let users = json.parse(localstorage.getitems("users")) || []
users.push({ 

name,
email,
pass

});
localstorage.setitems('users',json.stringify(users));
windows.location.href = 'login.html';


})

})