const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("Data not found: something went wrong"));
  }, 2000);
});

promise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error.message);
  });