import {
   makeAutoObservable
} from "mobx";

export default class Card {
   _id;
   _name;
   _value;


   constructor({
      id,
      name,
      value,
      image
   }) {
      this._id = id;
      this._name = name;
      this._value = value;
      this._image = image;
      makeAutoObservable(this);
   }


   get id() {
      return this._id;
   }

   set id(value) {
      this._id = value;
   }

   get name() {
      return this._name;
   }

   set name(value) {
      this._name = value;
   }


   get value() {
      return this._value;
   }

   set value(value) {
      this._value = value;
   }

   get image() {
      return this._image;
   }
   set image(value) {
      this._image = value;
   }
}