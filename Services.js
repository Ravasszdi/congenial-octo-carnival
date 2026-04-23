export default class Services {
  constructor() {}

  getData(vegPont,callBack) {
    fetch(vegPont)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        callBack(data);
      })
      .catch((err) => console.log(err));
  }
}
