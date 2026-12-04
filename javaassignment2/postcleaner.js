const post = "  Learning JavaScript is FUN!!! Loving the #WebDev journey #JavaScript #Coding  ";
console.log("++++++SOCIAL MEDIA POST CLEANER+++++++")
console.log("=".repeat(30));
console.log(post.trim().toLowerCase().replaceAll("!!!","!").replace("fun","awesome"))
console.log("=".repeat(30));
console.log("Preview:",post.trim().slice(0,19).toLowerCase()+"...")
console.log("First # :",post.indexOf("#"))
console.log("Last # :",post.lastIndexOf("#"))
console.log("Last Hashtag :",post.slice(post.lastIndexOf("#")).toLowerCase())
console.log("Word Count:",post.trim().split(/\s+/).length)
console.log("Hashtag Count:",post.trim().split("#").length-1)
console.log("Starts with learning:",post.trim().toLowerCase().startsWith("learning"))
console.log("Ends with #coding:",post.trim().toLowerCase().endsWith("#coding"))
console.log("Includes #javascript:",post.trim().toLowerCase().includes("#javascript"))




