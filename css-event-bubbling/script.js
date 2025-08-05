const outer = document.querySelector(".outer");
const middle = document.querySelector(".middle");
const inner = document.querySelector(".inner");
// event bubbling
//e.stopPropagation();
// outer.addEventListener("click", (e) => {
//   console.log("outer div is clicked....");
// });
// middle.addEventListener("click", (e) => {
//   console.log("middle div is clicked....");
// });
// inner.addEventListener("click", (e) => {

//   console.log("inner div is clicked....");
// });
// event capturing
// outer.addEventListener(
//   "click",
//   (e) => {
//     console.log("outer div is clicked....");
//   },
//   true
// );
// middle.addEventListener(
//   "click",
//   (e) => {
//     console.log("middle div is clicked....");
//   },
//   true
// );
// inner.addEventListener(
//   "click",
//   (e) => {
//     console.log("inner div is clicked....");
//   },
//   true
// );
// // Event Delegation - listener on .outer handles clicks for its children
// outer.addEventListener("click", (e) => {
//   if (e.target.classList.contains("inner")) {
//     console.log("Delegated: inner div clicked");
//   } else if (e.target.classList.contains("middle")) {
//     console.log("Delegated: middle div clicked");
//   } else if (e.target.classList.contains("outer")) {
//     console.log("Delegated: outer div clicked");
//   }
// });
