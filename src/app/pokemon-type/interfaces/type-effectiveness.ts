import {Type} from "../constants/type";

export interface TypeEffectiveness {
  type: Type,
  vulnerableTo: Type[],
  resistantTo: Type[]
}
