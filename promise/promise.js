// function result() {
//   return new Promise((resolve, reject) => {
//     let studentresult = true;
//     if (studentresult) resolve();
//     else reject();
//   });
// }

// result()
//   .then(() => console.log(`pass`))
//   .catch(() => console.log("Fail"));

// async function test() {
//   return "hello";
// }
// console.log(test());

// test().then((msg) => console.log(msg));

let reachA = new Promise((resolve, reject) => {
  const reached = true;
  if (reached) {
    setTimeout(resolve, 3000, "Vidya reached");
  } else {
    reject("Vidya not reached");

  }
});

async function asyncstatus() {
  try {
    console.log("hi..");
    res = await reachA;
    console.log(res);
    console.log("bye");
  } catch (err) {
    console.log(err);
  }
}

asyncstatus();
