const getRandomArbitrary = (min, max) =>
  Math.floor(Math.random() * (max - min) + min);

const first = () => {
  return new Promise((resolve) => {
      setTimeout(() => console.log("1"), getRandomArbitrary(0, 3) * 1000);
  });
};

const second = () => {
  return new Promise((resolve) => {
      setTimeout(() => console.log("2"), getRandomArbitrary(0, 3) * 1000);
  });
};

const third = () => {
  new Promise((resolve) => {
      setTimeout(() => console.log("3"), getRandomArbitrary(0, 3) * 1000);
  });
};

first()
setTimeout(second, 3000)
setTimeout(third, 6000)