"use client";

import {
 createContext,
 useContext,
 ReactNode,
 useState
} from "react";


type CursorState =
 "default"
 | "hover"
 | "view"
 | "drag";


interface CursorContextType {

 cursorState: CursorState;

 setCursorState:
 (state:CursorState)=>void;

}


const CursorContext =
createContext<CursorContextType | null>(null);



export default function CursorProvider({
 children
}:{
 children:ReactNode;
}){

 const [cursorState,setCursorState]
 =
 useState<CursorState>("default");


 return (
  <CursorContext.Provider
   value={{
    cursorState,
    setCursorState
   }}
  >
   {children}
  </CursorContext.Provider>
 );

}



export function useCursor(){

 const context =
 useContext(CursorContext);

 if(!context){
  throw new Error(
   "useCursor must be used inside CursorProvider"
  );
 }

 return context;

}