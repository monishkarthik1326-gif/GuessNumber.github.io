// Popup Elements
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

// Show popup
addpopupbutton.addEventListener("click",function(){
popupoverlay.style.display="block"
popupbox.style.display="block"
})

// Cancel popup
var cancelpopup = document.getElementById("cancel-popup")

cancelpopup.addEventListener("click",function(event){
event.preventDefault()
popupoverlay.style.display="none"
popupbox.style.display="none"
})

// Inputs
var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var booktitleinput = document.getElementById("book-title-input")
var bookauthorinput = document.getElementById("book-author-input")
var bookdescriptioninput = document.getElementById("book-description-input")

// Load books from localStorage
window.onload=function(){

var books = JSON.parse(localStorage.getItem("books")) || []

books.forEach(function(book){

createBook(book.title,book.author,book.description)

})

}

// Create book element
function createBook(title,author,description){

var div=document.createElement("div")
div.setAttribute("class","book-container")

div.innerHTML=`<h2>${title}</h2>
<h5>${author}</h5>
<p>${description}</p>
<button onclick="deletebook(event)">Delete</button>`

container.append(div)

}

// Add book
addbook.addEventListener("click",function(event){

event.preventDefault()

var title=booktitleinput.value
var author=bookauthorinput.value
var description=bookdescriptioninput.value

createBook(title,author,description)

// Save to localStorage
var books = JSON.parse(localStorage.getItem("books")) || []

books.push({
title:title,
author:author,
description:description
})

localStorage.setItem("books",JSON.stringify(books))

// Clear inputs
booktitleinput.value=""
bookauthorinput.value=""
bookdescriptioninput.value=""

// Close popup
popupoverlay.style.display="none"
popupbox.style.display="none"

})

// Delete book
function deletebook(event){

var bookContainer=event.target.parentElement
var title=bookContainer.querySelector("h2").textContent

var books = JSON.parse(localStorage.getItem("books")) || []

books = books.filter(function(book){
return book.title !== title
})

localStorage.setItem("books",JSON.stringify(books))

bookContainer.remove()

}