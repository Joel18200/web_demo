const rawName = "   rAVi kuMAR nAIr  "; 
const rawEmail = "  Ravi.Nair@Company.COM "; 
const phone = "9876543210"; 
const empNo = "7";
console.log("Name Length:",rawName.length) 
console.log("Name Length:",rawName.toLowerCase())
console.log("First Name:", rawName.trim().slice(0, rawName.trim().indexOf(" ")));
console.log("Last Name:", rawName.trim().slice(rawName.trim().lastIndexOf(" ")));
console.log("Initials:",(rawName.trim().split(" ")[0].charAt(0)+rawName.trim().split(" ")[1].charAt(0)+rawName.trim().split(" ")[2].charAt(0)).toUpperCase())
console.log("Email:",rawEmail.trim().toLowerCase())
console.log("UserName:",(rawEmail.trim().slice(0,9)).toLowerCase())
console.log("domain:",(rawEmail.trim().slice(10,21)).toLowerCase())
console.log("Masked Phone:",phone.slice(6).padStart(phone.length,"*"))
console.log("Employee ID:",empNo.padStart(6,"EMP00"))
console.log("Email includes company:",rawEmail.includes("Company") || rawEmail.startsWith("Ravi") || rawEmail.endsWith(".COM"));
alert("hello")