// for(var i=0;i<3;i++){
//     var row = "";

//     for (var j=0;j<4;j++){
//         row+=Math.abs(i - j) + " ";
//     }
//     document.write("<h1>"+ row + "<br>" + "</h1>")
// }




// var arr = []
// for(i = 1; i<=10;i++){
//     document.write("<h3>"+i+"</br>" + "</h3>")
// }




// var arr = ["apple","banana","mango","orange","strawberry"];
// for(var i = 0 ; i < arr.length ; i++){
//     document.write("<h1>" + arr[i]+ "<br/>" + "</h1>")
// }

// for(var j = 0 ; j < arr.length ; j++){
//     document.write( "<h1>" + "Element at index" +j +" is : " +arr[j]+"<br/>" + "</h1>");
// }

// document.write("<h1>" + "Counting" + "<br>" + "</h1>")
// for(var i = 1 ; i <= 15;i++ ){
//    document.write(i+" , ")
// }

// document.write("<h1>" + "Reverse counting" + "<br>" + " </h1>")
// for(var i = 15 ; i >= 1;i--){
//    document.write(i+" , ")
// }

// document.write( "<h1>" + "Odd Numbers" + "<br>" + "</h1>")
// for(var i = 1 ; i <=20 ; i=i+2){
//     document.write(i+" , ")
// }


// document.write("<h1>" + "Series" + "<br>" + "</h1>")
// for(var i = 1 ; i <=20 ; i=i+2){
//     document.write(i+" k, ")
// }







// var sweets = ["Cake","Apple pie","Cookie","Chips","Patties"]
// var userinput = prompt("Enter value of Search")
// var founditem = false
// var foundindex =0

// for(var i=0;i<sweets.length;i++){
//     if(userinput==sweets[i]){
//         founditem=true
//         foundindex= i
//         break
//     }
// }    
// if(founditem=true){
//     document.write("Find Element in Array Index Number : "+foundindex+"<br/>")
// }
// else{
//     document.write("item not found"+"<br/>")
// }




// //find largest Number

// var arr = ["24","53","78","91","12"]
// var largestnumber = arr[0]

// for(var i=0;i<arr.length;i++){
//     if(largestnumber<arr[i]){
//         largestnumber=arr[i]
//     }
// }
// document.write("Largest Number is : "+largestnumber+"<br/>")





// find small Number

// var arr = ["24","53","78","91","12"]
// var largestnumber = arr[0]

// for(var i=0;i<arr.length;i++){
//     if(largestnumber > arr[i]){
//         largestnumber=arr[i]
//     }
// }
// document.write("Small Number is : "+largestnumber)





// for(var i = 5 ; i < 100 ; i=i+5){
//     document.write(i+",")
// }




// table 
// var tablenumber = +prompt("Enter table number")
// var time = +prompt("Enter number : ")

// for(var i=1;i<=time;i++){
//     document.write(tablenumber+" x "+ i + " = "+tablenumber*i+"<br/>")
// }