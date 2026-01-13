 export default function Dashboard() {
  return (
    <div className="dashboard">
       
       <section className="loginform" >
          
        <h1 >Login page</h1>    
        <div className="box">                                                                                
          <label className="label">Username</label><input type  ="text"  placeholder="YourName" ></input>
          </div> 
          <div  className="box">
          <label className="label">Password</label><input type ="password" placeholder="Password" ></input>
           </div>
           <div  className="box">
           <button type="submit" className="btn">Submit</button>
           </div>
           <p id="acc">Don't have an account? Sign up</p>
       </section>
       
    </div>
  );
}


