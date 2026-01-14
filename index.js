import prompt from "prompt-sync";
import dotenv from "dotenv";



dotenv.config();
const input = prompt();

// ENV VARIABLES
const apiAccount = process.env.API_ClOUDFARE_Account_id;
const apiToken = process.env.API_CLOUDFARE_TOKEN;
const apiModel = process.env.API_ClOUDFARE_API_Model;
console.log (apiAccount);
console.log(apiModel);
console.log(apiToken);
// AI SYSTEM MESSAGE
let messages = [
  {
    role: "system",
    content: `You are an AI super agent that answers questions about:
    1) The Matrix (1999)
    2) The Matrix Reloaded
    3) All Matrix movies from 1999`
  }
];

// MAIN APP needs to be fixed no return

  console.log("program started")
  let info = "";

  while (info!=="exit") {
    info = input("Ask me anything about the Matrix Movies since 1999: ");

    
    console.log("user typed:", info);
    

    const msg = {
      role: "user",
      content: info
    };

    messages.push(msg);

    const result = await run(apiModel, messages);
    console.log(result.result.response);
  }




// API FUNCTION
async function run(model, msg) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${apiAccount}/ai/run/${model}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({messages: msg})
    }
  );

  const result = await response.json();
  return result;
  
  

}


