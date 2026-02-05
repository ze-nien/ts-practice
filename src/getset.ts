//class getter/setter-----------------------------
// class myclass {
//   private _myProp: number = 0;
//   //處理要回傳的資料
//   get myProp(): string {
//     if (this._myProp > 50) {
//       return "充足";
//     } else {
//       return "緊張";
//     }
//   }
//   //處理.過濾輸入的資料
//   set myProp(value: number) {
//     if (value > 10) {
//       this._myProp = value;
//     } else {
//       this.myProp = value * 10;
//     }
//   }
// }
// const myInstance = new myclass();
// console.log(`cuttent value: ${myInstance.myProp}`); // get 緊張(初始值_myProp=0)
// myInstance.myProp = 7; // set 70
// console.log(`cuttent value: ${myInstance.myProp}`); // get 充足(_myProp=70)
