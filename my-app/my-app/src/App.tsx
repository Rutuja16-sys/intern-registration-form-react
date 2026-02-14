import React from "react";
 import "./App.css";

 function App() {
   return (
     <div className="wrapper">
       <div className="card">
         <h1>Internship Application</h1>

         <form>
           <input type="text" placeholder="Full Name" />
           <input type="email" placeholder="Email Address" />
           <input type="tel" placeholder="Phone Number" />
           <input type="text" placeholder="College Name" />
           <input type="text" placeholder="Branch" />

           <select>
             <option>Select Year</option>
             <option>1st Year</option>
             <option>2nd Year</option>
             <option>3rd Year</option>
             <option>4th Year</option>
           </select>

           <select>
             <option>Select Position</option>
             <option>Frontend Intern</option>
             <option>Backend Intern</option>
             <option>Full Stack Intern</option>
           </select>

           <button type="submit">APPLY NOW</button>
         </form>
       </div>
     </div>
   );
 }

 export default App;