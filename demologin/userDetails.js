
 // user records
let userInfo_1={
    usermame:"ram",
    userage:25,
    usercity:"hydrabad",
    userpassword:12345,
}
let userInfo_2={
    usernmame:"shyam",
    userage:22,
    usercity:"goa",
    userpassword:123456,
}
let userInfo_3={
    usernmame:"madhav",
    userage:26,
    usercity:"pune",
    userpassword:1234567,
}
//validation and output

 function validation(username,password){
    if (username=="ram" && password=="12345") {
    document.getElementById("username").innerHTML=`username: ${userInfo_1.usermame}`;
    document.getElementById("age").innerHTML=`age: ${userInfo_1.userage}`;
    document.getElementById("city").innerHTML=`city: ${userInfo_1.usercity}`;
    document.getElementById("password").innerHTML=`password: ******`;
    }
    else if (username=="shyam" && password=="123456") {
       document.getElementById("username").innerHTML=`username: ${userInfo_2.usernmame}`;
       document.getElementById("age").innerHTML=`age: ${userInfo_2.userage}`;
       document.getElementById("city").innerHTML=`city: ${userInfo_2.usercity}`;
       document.getElementById("password").innerHTML=`password: ******`;
    }
    else if (username=="madhav" && password=="1234567") {
       document.getElementById("username").innerHTML=`username: ${userInfo_3.usernmame}`;
       document.getElementById("age").innerHTML=`age: ${userInfo_3.userage}`;
       document.getElementById("city").innerHTML=`city: ${userInfo_3.usercity}`;
       document.getElementById("password").innerHTML=`password: ******`;
    }
    else{
        alert("invalid user");
    } 
}
//user input
let username,password;

  document.getElementById("loginbtn").onclick=function input()
  {
  
    username=document.getElementById("inputusername").value;
    password=document.getElementById("inputpassword").value;
      document.getElementById("loginBox").remove();
    validation(username,password);
    
}


