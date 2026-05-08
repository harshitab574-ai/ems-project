import React, { createContext, useState } from "react" ;

export const myContext = createContext();

export default function Mycontext({children}) {
  const [user, setUser] = useState(null);
  const initialialState = { user, setUser };
  return (
    <div>
      <myContext.Provider value={initialialState}>
        {children}
      </myContext.Provider>
    </div> 
  );
}
