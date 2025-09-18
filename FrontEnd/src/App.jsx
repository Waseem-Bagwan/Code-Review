import { useState , useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import prism from "prismjs"
import Editor from "react-simple-code-editor"
import './App.css'
import axios from 'axios'
import Markdown from 'react-markdown'



function App() {


  const [ code , setCode ] = useState(`function sum(){return a + b  }`)
  
  useEffect(() => {
    prism.highlightAll();
  },[])

  const [ review , setReview ] = useState(``)

  async function reviewCode(){
    const  response = await axios.post('http://localhost:3000/ai/get-response',{code})
    setReview(response.data)
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code-section">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code , prism.languages.javascript,"javascript")}
              padding={10}
              style={{
                fontFamily : '"Fira code","Fira mono",monospace',
                fontSize : 13.5,
                borderRadius : '5px',
                height : "100%",
                width : "100%",
                backgroundColor : 'rgb(8, 8, 9)'
              }}
            />
          </div>
          <button
            onClick={reviewCode}
          >review</button>
        </div>
        <div className="right"
        style={{
          padding : '10px'
        }}>
            <Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  )
}

export default App
