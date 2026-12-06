import { createContext, useContext, useEffect, useState } from "react";

const EffectsContext = createContext(
   localStorage.getItem("EffectsEnabled") || true,
);


export function EffectContextProvider({ children }) {
   const [effectsEnabled, setEffectsEnabled] = useState(EffectsContext);

   useEffect(() => {
      const verifyEffectsEnabled = () => {
         if(effectsEnabled === undefined || effectsEnabled === null) setEffectsEnabled(true);
      }

      verifyEffectsEnabled();
   }, []);

   return (
      <EffectsContext.Provider value={{ effectsEnabled, setEffectsEnabled }}>
         {children}
      </EffectsContext.Provider>
   );
}

export const UseEffectsContext = () => useContext(EffectsContext);
